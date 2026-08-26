import "server-only";

// -----------------------------------------------------------------------------
// Cliente de la fuente de datos OFICIAL de precios de carburantes del
// Ministerio para la Transición Ecológica y el Reto Demográfico (MITECO).
//
// Endpoint principal (documentado en
// https://energia.serviciosmin.gob.es/ServiciosRestCarburantes/PreciosCarburantes/help):
//
//   EstacionesTerrestres/FiltroProvinciaProducto/{IDProvincia}/{IDProducto}
//
// A diferencia de la versión anterior, esta implementación NO descarga el
// listado completo de gasolineras de España en cada búsqueda: solo pide las
// estaciones de la provincia relevante para el combustible solicitado, lo
// cual reduce drásticamente el tamaño de la respuesta y la carga sobre el
// servicio del Ministerio.
//
// Dominio de fallback: el propio Ministerio mantiene el mismo servicio
// accesible también bajo el dominio histórico "sedeaplicaciones.minetur.gob.es"
// (con la misma estructura de rutas). Si el dominio principal no responde,
// se reintenta automáticamente contra ese dominio antes de dar el servicio
// por caído.
// -----------------------------------------------------------------------------

const PRIMARY_BASE_URL =
  "https://energia.serviciosmin.gob.es/ServiciosRestCarburantes/PreciosCarburantes";
const FALLBACK_BASE_URL =
  "https://sedeaplicaciones.minetur.gob.es/ServiciosRESTCarburantes/PreciosCarburantes";

// Duración de la caché HTTP (Next.js Data Cache / Vercel). A diferencia de
// una variable `let cache = null` en memoria del proceso -que NO es fiable
// en funciones serverless porque cada invocación puede aterrizar en una
// instancia distinta-, `fetch` con `next.revalidate` persiste en la caché
// compartida de Next.js/Vercel entre invocaciones.
const REVALIDATE_SECONDS = 600; // 10 minutos

const FETCH_TIMEOUT_MS = 8000;
const MAX_ATTEMPTS_PER_DOMAIN = 2;

export interface RawStationRecord {
  "C.P.": string;
  "Dirección": string;
  "Horario": string;
  "Latitud": string;
  "Localidad": string;
  "Municipio": string;
  "Provincia": string;
  "Rótulo": string;
  "IDEESS": string;
  "PrecioProducto": string;
  [key: string]: string | undefined; // Longitud/otros campos con nombres variables
}

interface RawFiltroProvinciaProductoResponse {
  Fecha: string;
  ListaEESSPrecio: RawStationRecord[];
  Nota?: string;
  ResultadoConsulta?: string;
}

export interface ProvinciaProductoResult {
  fetchedAt: number;
  sourceUpdatedAt: string;
  data: RawStationRecord[];
}

// Caché en memoria del proceso como optimización de "hot path" (además de
// la caché de Next.js/Vercel, que es la que realmente garantiza
// persistencia entre invocaciones serverless).
const memoryCache = new Map<string, ProvinciaProductoResult>();

function cacheKey(idProvincia: string, idProducto: string): string {
  return `${idProvincia}:${idProducto}`;
}

async function fetchWithTimeout(url: string): Promise<Response> {
  return fetch(url, {
    headers: {
      Accept: "application/json, text/plain, */*",
      "User-Agent": "GasolinerasBaratas/1.0 (+contacto en /contacto)",
    },
    // Caché de datos de Next.js: persiste en Vercel entre invocaciones de
    // funciones serverless, a diferencia de una variable en memoria.
    next: { revalidate: REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
}

async function fetchFromDomain(
  baseUrl: string,
  idProvincia: string,
  idProducto: string
): Promise<RawFiltroProvinciaProductoResponse> {
  const url = `${baseUrl}/EstacionesTerrestres/FiltroProvinciaProducto/${idProvincia}/${idProducto}`;

  let lastError: unknown;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS_PER_DOMAIN; attempt++) {
    try {
      const response = await fetchWithTimeout(url);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status} al consultar ${url}`);
      }

      const json = (await response.json()) as RawFiltroProvinciaProductoResponse;

      if (!json || !Array.isArray(json.ListaEESSPrecio)) {
        throw new Error(`Respuesta con formato inesperado desde ${url}`);
      }

      return json;
    } catch (err) {
      lastError = err;
      console.error(
        `[ministerioClient] Intento ${attempt}/${MAX_ATTEMPTS_PER_DOMAIN} fallido para provincia=${idProvincia} producto=${idProducto} (${baseUrl}):`,
        err instanceof Error ? err.message : err
      );
      // Pequeño backoff antes del siguiente intento
      if (attempt < MAX_ATTEMPTS_PER_DOMAIN) {
        await new Promise((resolve) => setTimeout(resolve, 300 * attempt));
      }
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error(`Fallo desconocido al consultar ${url}`);
}

/**
 * Obtiene las estaciones de una provincia para un combustible concreto,
 * usando el endpoint oficial FiltroProvinciaProducto. Prueba primero el
 * dominio principal y, si falla, recurre al dominio histórico de fallback.
 */
export async function getStationsByProvinciaProducto(
  idProvincia: string,
  idProducto: string
): Promise<ProvinciaProductoResult> {
  const key = cacheKey(idProvincia, idProducto);

  const cached = memoryCache.get(key);
  if (cached && Date.now() - cached.fetchedAt < REVALIDATE_SECONDS * 1000) {
    return cached;
  }

  let json: RawFiltroProvinciaProductoResponse;

  try {
    json = await fetchFromDomain(PRIMARY_BASE_URL, idProvincia, idProducto);
  } catch (primaryError) {
    console.error(
      `[ministerioClient] Dominio principal agotado para provincia=${idProvincia} producto=${idProducto}, probando dominio de fallback...`
    );
    try {
      json = await fetchFromDomain(FALLBACK_BASE_URL, idProvincia, idProducto);
    } catch (fallbackError) {
      console.error(
        `[ministerioClient] Dominio de fallback también falló para provincia=${idProvincia} producto=${idProducto}:`,
        fallbackError instanceof Error ? fallbackError.message : fallbackError
      );
      throw new Error(
        "No se ha podido consultar la fuente oficial de precios (Ministerio para la Transición Ecológica) en ninguno de los dominios disponibles."
      );
    }
  }

  const result: ProvinciaProductoResult = {
    fetchedAt: Date.now(),
    sourceUpdatedAt: json.Fecha,
    data: json.ListaEESSPrecio,
  };

  memoryCache.set(key, result);
  return result;
}

/** Convierte un número con coma decimal ("1,459") a number (1.459). */
export function parseSpanishNumber(value: string | undefined | null): number | null {
  if (!value || value.trim() === "") return null;
  const normalized = value.replace(",", ".").trim();
  const num = parseFloat(normalized);
  return Number.isFinite(num) ? num : null;
}

/**
 * El campo de longitud viene con un nombre de clave distinto según el
 * endpoint/formato ("Longitud (WGS84)" es lo habitual, pero se comprueban
 * variantes por robustez frente a cambios menores de la API).
 */
export function extractLongitude(raw: RawStationRecord): string | undefined {
  return (
    raw["Longitud (WGS84)"] ??
    raw["Longitud_x0020__x0028_WGS84_x0029_"] ??
    raw["Longitud"]
  );
}
