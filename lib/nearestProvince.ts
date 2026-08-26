import { PROVINCES, Province } from "./provinces";
import { haversineDistanceKm } from "./distance";

/**
 * Determina la provincia más cercana a unas coordenadas, comparando contra
 * las capitales de provincia. Es una aproximación intencionadamente ligera
 * (sin geocodificación externa ni descarga de datos) para poder elegir el
 * endpoint FiltroProvinciaProducto correcto sin depender de servicios de
 * terceros ni de una API key.
 *
 * Nota: cerca de fronteras entre provincias esta aproximación puede no ser
 * perfecta (el usuario podría estar geográficamente ya en la provincia
 * vecina aunque la capital más cercana sea la actual). Es un compromiso
 * consciente para evitar descargar el listado completo de España.
 */
export function nearestProvince(lat: number, lon: number): Province {
  let closest: Province = PROVINCES[0];
  let closestDist = Infinity;

  for (const province of PROVINCES) {
    const dist = haversineDistanceKm(lat, lon, province.capitalLat, province.capitalLon);
    if (dist < closestDist) {
      closestDist = dist;
      closest = province;
    }
  }

  return closest;
}
