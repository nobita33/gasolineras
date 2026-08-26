import "server-only";
import {
  getStationsByProvinciaProducto,
  parseSpanishNumber,
  extractLongitude,
  RawStationRecord,
} from "./ministerioClient";
import { haversineDistanceKm } from "./distance";
import { isOpenAt } from "./schedule";
import { FUEL_PRODUCT_IDS, FUEL_LIST } from "./fuelTypes";
import { provinceIdFromPostalCode, getProvinceById } from "./provinces";
import { nearestProvince } from "./nearestProvince";
import { CityLocation, municipioMatches } from "./locations";
import { FuelId, SearchResponse, Station } from "./types";

export interface SearchParams {
  postalCode?: string | null;
  lat?: number | null;
  lon?: number | null;
  fuel: FuelId;
  radiusKm: number;
}

export class SearchError extends Error {
  code: "NO_RESULTS" | "UPSTREAM_UNAVAILABLE";
  constructor(message: string, code: "NO_RESULTS" | "UPSTREAM_UNAVAILABLE") {
    super(message);
    this.code = code;
  }
}

function toStation(
  raw: RawStationRecord,
  centerLat: number,
  centerLon: number,
  sourceUpdatedAt: string
): Station | null {
  const lat = parseSpanishNumber(raw["Latitud"]);
  const lon = parseSpanishNumber(extractLongitude(raw));
  if (lat === null || lon === null) return null;

  const price = parseSpanishNumber(raw["PrecioProducto"]);
  const schedule = raw["Horario"] || "";
  const open = isOpenAt(schedule, new Date());

  return {
    id: raw["IDEESS"],
    brand: (raw["Rótulo"] || "").trim() || "Estación de servicio",
    address: (raw["Dirección"] || "").trim(),
    locality: (raw["Localidad"] || "").trim(),
    municipality: (raw["Municipio"] || "").trim(),
    province: (raw["Provincia"] || "").trim(),
    postalCode: (raw["C.P."] || "").trim(),
    schedule,
    latitude: lat,
    longitude: lon,
    price,
    distanceKm: haversineDistanceKm(centerLat, centerLon, lat, lon),
    isOpenNow: open,
    updatedAt: sourceUpdatedAt,
  };
}

function averageCoords(records: RawStationRecord[]): { lat: number; lon: number } | null {
  let sumLat = 0;
  let sumLon = 0;
  let count = 0;
  for (const r of records) {
    const lat = parseSpanishNumber(r["Latitud"]);
    const lon = parseSpanishNumber(extractLongitude(r));
    if (lat === null || lon === null) continue;
    sumLat += lat;
    sumLon += lon;
    count++;
  }
  if (count === 0) return null;
  return { lat: sumLat / count, lon: sumLon / count };
}

/**
 * Resuelve el centro de búsqueda dentro de la provincia ya descargada:
 * promedia las coordenadas de las estaciones cuyo C.P. coincide
 * exactamente; si ninguna coincide (CP residencial sin gasolineras),
 * amplía al prefijo de 3 dígitos y, en último caso, usa la capital de la
 * provincia como centro aproximado.
 */
function resolveCenterFromPostalCode(
  stations: RawStationRecord[],
  postalCode: string,
  idProvincia: string
): { lat: number; lon: number } {
  const exact = stations.filter((s) => (s["C.P."] || "").trim() === postalCode);
  const exactCenter = averageCoords(exact);
  if (exactCenter) return exactCenter;

  const prefix3 = postalCode.slice(0, 3);
  const byPrefix3 = stations.filter((s) => (s["C.P."] || "").trim().startsWith(prefix3));
  const prefix3Center = averageCoords(byPrefix3);
  if (prefix3Center) return prefix3Center;

  const provinceCenter = averageCoords(stations);
  if (provinceCenter) return provinceCenter;

  const province = getProvinceById(idProvincia);
  return province
    ? { lat: province.capitalLat, lon: province.capitalLon }
    : { lat: 40.4168, lon: -3.7038 }; // Madrid como último recurso
}

export async function searchStations(
  params: SearchParams
): Promise<SearchResponse> {
  const idProducto = FUEL_PRODUCT_IDS[params.fuel];

  let idProvincia: string;

  if (params.lat != null && params.lon != null) {
    idProvincia = nearestProvince(params.lat, params.lon).idProvincia;
  } else if (params.postalCode) {
    idProvincia = provinceIdFromPostalCode(params.postalCode);
  } else {
    throw new SearchError(
      "Debes indicar un código postal o compartir tu ubicación.",
      "NO_RESULTS"
    );
  }

  let provinciaData;
  try {
    provinciaData = await getStationsByProvinciaProducto(idProvincia, idProducto);
  } catch (err) {
    console.error(
      `[search] No se pudo obtener la provincia ${idProvincia} / producto ${idProducto}:`,
      err instanceof Error ? err.message : err
    );
    throw new SearchError(
      "No se ha podido consultar la fuente oficial de precios (Ministerio para la Transición Ecológica). Inténtalo de nuevo en unos minutos.",
      "UPSTREAM_UNAVAILABLE"
    );
  }

  const rawStations = provinciaData.data;

  let centerLat: number;
  let centerLon: number;

  if (params.lat != null && params.lon != null) {
    centerLat = params.lat;
    centerLon = params.lon;
  } else {
    const center = resolveCenterFromPostalCode(
      rawStations,
      params.postalCode as string,
      idProvincia
    );
    centerLat = center.lat;
    centerLon = center.lon;
  }

  const stations = rawStations
    .map((raw) => toStation(raw, centerLat, centerLon, provinciaData.sourceUpdatedAt))
    .filter((s): s is Station => s !== null)
    .filter((s) => s.price !== null)
    .filter((s) => (s.distanceKm ?? Infinity) <= params.radiusKm)
    .sort((a, b) => (a.price as number) - (b.price as number));

  if (stations.length === 0) {
    throw new SearchError(
      "No hay gasolineras con ese combustible dentro del radio seleccionado. Prueba a ampliar la distancia de búsqueda.",
      "NO_RESULTS"
    );
  }

  const prices = stations.map((s) => s.price as number);

  return {
    meta: {
      query: {
        postalCode: params.postalCode ?? null,
        lat: params.lat ?? null,
        lon: params.lon ?? null,
        fuel: params.fuel,
        radiusKm: params.radiusKm,
      },
      centerLat,
      centerLon,
      totalFound: stations.length,
      cheapest: Math.min(...prices),
      mostExpensive: Math.max(...prices),
      sourceUpdatedAt: provinciaData.sourceUpdatedAt,
      fetchedAt: new Date().toISOString(),
    },
    stations,
  };
}

// -----------------------------------------------------------------------------
// Búsqueda por MUNICIPIO, usada por las páginas SEO de ciudad
// (/gasolineras-baratas/{slug}). En lugar de un IDMunicipio inventado,
// filtramos el campo real "Municipio" que devuelve la API del Ministerio
// dentro de la provincia correspondiente (ver lib/locations.ts).
// -----------------------------------------------------------------------------

export async function searchByCity(
  city: CityLocation,
  fuel: FuelId
): Promise<SearchResponse> {
  const idProducto = FUEL_PRODUCT_IDS[fuel];

  let provinciaData;
  try {
    provinciaData = await getStationsByProvinciaProducto(city.provinceId, idProducto);
  } catch (err) {
    console.error(
      `[search] No se pudo obtener la provincia ${city.provinceId} / producto ${idProducto} para la ciudad ${city.slug}:`,
      err instanceof Error ? err.message : err
    );
    throw new SearchError(
      "No se ha podido consultar la fuente oficial de precios (Ministerio para la Transición Ecológica). Inténtalo de nuevo en unos minutos.",
      "UPSTREAM_UNAVAILABLE"
    );
  }

  const rawStations = provinciaData.data.filter((raw) =>
    municipioMatches(raw["Municipio"] || "", city.municipioAliases)
  );

  if (rawStations.length === 0) {
    throw new SearchError(
      `No hemos encontrado gasolineras con ese combustible en ${city.displayName} en este momento.`,
      "NO_RESULTS"
    );
  }

  const center =
    averageCoords(rawStations) ??
    (() => {
      const province = getProvinceById(city.provinceId);
      return province
        ? { lat: province.capitalLat, lon: province.capitalLon }
        : { lat: 40.4168, lon: -3.7038 };
    })();

  const stations = rawStations
    .map((raw) => toStation(raw, center.lat, center.lon, provinciaData.sourceUpdatedAt))
    .filter((s): s is Station => s !== null)
    .filter((s) => s.price !== null)
    .sort((a, b) => (a.price as number) - (b.price as number));

  if (stations.length === 0) {
    throw new SearchError(
      `No hemos encontrado gasolineras con ese combustible en ${city.displayName} en este momento.`,
      "NO_RESULTS"
    );
  }

  const prices = stations.map((s) => s.price as number);

  return {
    meta: {
      query: {
        postalCode: city.representativePostalCode,
        lat: null,
        lon: null,
        fuel,
        radiusKm: 9999,
      },
      centerLat: center.lat,
      centerLon: center.lon,
      totalFound: stations.length,
      cheapest: Math.min(...prices),
      mostExpensive: Math.max(...prices),
      sourceUpdatedAt: provinciaData.sourceUpdatedAt,
      fetchedAt: new Date().toISOString(),
    },
    stations,
  };
}

export interface CityFuelSummaryItem {
  fuel: FuelId;
  cheapest: number | null;
  stationCount: number;
}

/**
 * Calcula, para una ciudad, cuál es el combustible con el precio más bajo
 * ahora mismo entre los 5 soportados. Reutiliza la misma caché por
 * provincia+producto que el resto de la app (lib/ministerioClient.ts), así
 * que consultar los 5 combustibles de una ciudad es barato en la práctica:
 * ciudades de la misma provincia comparten caché.
 */
export async function getCityFuelSummary(
  city: CityLocation
): Promise<CityFuelSummaryItem[]> {
  const results = await Promise.all(
    FUEL_LIST.map(async (fuelDef): Promise<CityFuelSummaryItem> => {
      try {
        const idProducto = FUEL_PRODUCT_IDS[fuelDef.id];
        const provinciaData = await getStationsByProvinciaProducto(
          city.provinceId,
          idProducto
        );
        const prices = provinciaData.data
          .filter((raw) => municipioMatches(raw["Municipio"] || "", city.municipioAliases))
          .map((raw) => parseSpanishNumber(raw["PrecioProducto"]))
          .filter((p): p is number => p !== null);

        return {
          fuel: fuelDef.id,
          cheapest: prices.length > 0 ? Math.min(...prices) : null,
          stationCount: prices.length,
        };
      } catch {
        return { fuel: fuelDef.id, cheapest: null, stationCount: 0 };
      }
    })
  );

  return results;
}
