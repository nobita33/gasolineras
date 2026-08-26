// -----------------------------------------------------------------------------
// Listado OFICIAL de provincias españolas tal y como lo devuelve el propio
// Ministerio en:
//   https://energia.serviciosmin.gob.es/ServiciosRestCarburantes/PreciosCarburantes/Listados/Provincias/
//
// Se ha hardcodeado aquí (en lugar de consultarlo en cada petición) porque:
//   1. Es una lista prácticamente inmutable (los códigos INE de provincia
//      llevan décadas sin cambiar).
//   2. Evita una llamada de red adicional en cada búsqueda.
//   3. El propio Ministerio confirma que el "IDPovincia" que usa su API
//      coincide exactamente con los dos primeros dígitos del código postal
//      español (código INE de provincia), lo cual simplifica muchísimo el
//      mapeo CP -> IDProvincia: NO hace falta ninguna tabla de traducción,
//      basta con tomar los dos primeros dígitos del CP.
//
// Se mantiene igualmente esta lista como fuente de verdad para:
//   - validar que una provincia existe,
//   - mostrar el nombre de la provincia en la UI si hiciera falta,
//   - calcular la provincia más cercana a unas coordenadas (geolocalización).
// -----------------------------------------------------------------------------

export interface Province {
  idProvincia: string; // "01".."52", coincide con el prefijo de 2 dígitos del CP
  name: string;
  idCCAA: string;
  // Coordenadas aproximadas de la capital de provincia, usadas SOLO para
  // resolver la provincia más cercana cuando el usuario busca por
  // geolocalización (lat/lon) sin código postal.
  capitalLat: number;
  capitalLon: number;
}

export const PROVINCES: Province[] = [
  { idProvincia: "01", name: "Araba/Álava", idCCAA: "16", capitalLat: 42.8467, capitalLon: -2.6716 },
  { idProvincia: "02", name: "Albacete", idCCAA: "07", capitalLat: 38.9943, capitalLon: -1.8585 },
  { idProvincia: "03", name: "Alicante", idCCAA: "10", capitalLat: 38.3452, capitalLon: -0.4810 },
  { idProvincia: "04", name: "Almería", idCCAA: "01", capitalLat: 36.8340, capitalLon: -2.4637 },
  { idProvincia: "05", name: "Ávila", idCCAA: "08", capitalLat: 40.6566, capitalLon: -4.6818 },
  { idProvincia: "06", name: "Badajoz", idCCAA: "11", capitalLat: 38.8794, capitalLon: -6.9707 },
  { idProvincia: "07", name: "Balears (Illes)", idCCAA: "04", capitalLat: 39.5696, capitalLon: 2.6502 },
  { idProvincia: "08", name: "Barcelona", idCCAA: "09", capitalLat: 41.3851, capitalLon: 2.1734 },
  { idProvincia: "09", name: "Burgos", idCCAA: "08", capitalLat: 42.3439, capitalLon: -3.6969 },
  { idProvincia: "10", name: "Cáceres", idCCAA: "11", capitalLat: 39.4753, capitalLon: -6.3724 },
  { idProvincia: "11", name: "Cádiz", idCCAA: "01", capitalLat: 36.5271, capitalLon: -6.2886 },
  { idProvincia: "12", name: "Castellón/Castelló", idCCAA: "10", capitalLat: 39.9864, capitalLon: -0.0513 },
  { idProvincia: "13", name: "Ciudad Real", idCCAA: "07", capitalLat: 38.9848, capitalLon: -3.9274 },
  { idProvincia: "14", name: "Córdoba", idCCAA: "01", capitalLat: 37.8882, capitalLon: -4.7794 },
  { idProvincia: "15", name: "Coruña (A)", idCCAA: "12", capitalLat: 43.3623, capitalLon: -8.4115 },
  { idProvincia: "16", name: "Cuenca", idCCAA: "07", capitalLat: 40.0704, capitalLon: -2.1374 },
  { idProvincia: "17", name: "Girona", idCCAA: "09", capitalLat: 41.9794, capitalLon: 2.8214 },
  { idProvincia: "18", name: "Granada", idCCAA: "01", capitalLat: 37.1773, capitalLon: -3.5986 },
  { idProvincia: "19", name: "Guadalajara", idCCAA: "07", capitalLat: 40.6333, capitalLon: -3.1669 },
  { idProvincia: "20", name: "Gipuzkoa", idCCAA: "16", capitalLat: 43.3183, capitalLon: -1.9812 },
  { idProvincia: "21", name: "Huelva", idCCAA: "01", capitalLat: 37.2614, capitalLon: -6.9447 },
  { idProvincia: "22", name: "Huesca", idCCAA: "02", capitalLat: 42.1401, capitalLon: -0.4089 },
  { idProvincia: "23", name: "Jaén", idCCAA: "01", capitalLat: 37.7796, capitalLon: -3.7849 },
  { idProvincia: "24", name: "León", idCCAA: "08", capitalLat: 42.5987, capitalLon: -5.5671 },
  { idProvincia: "25", name: "Lleida", idCCAA: "09", capitalLat: 41.6176, capitalLon: 0.6200 },
  { idProvincia: "26", name: "Rioja (La)", idCCAA: "17", capitalLat: 42.4627, capitalLon: -2.4449 },
  { idProvincia: "27", name: "Lugo", idCCAA: "12", capitalLat: 43.0121, capitalLon: -7.5559 },
  { idProvincia: "28", name: "Madrid", idCCAA: "13", capitalLat: 40.4168, capitalLon: -3.7038 },
  { idProvincia: "29", name: "Málaga", idCCAA: "01", capitalLat: 36.7213, capitalLon: -4.4213 },
  { idProvincia: "30", name: "Murcia", idCCAA: "14", capitalLat: 37.9922, capitalLon: -1.1307 },
  { idProvincia: "31", name: "Navarra", idCCAA: "15", capitalLat: 42.8125, capitalLon: -1.6458 },
  { idProvincia: "32", name: "Ourense", idCCAA: "12", capitalLat: 42.3358, capitalLon: -7.8639 },
  { idProvincia: "33", name: "Asturias", idCCAA: "03", capitalLat: 43.3619, capitalLon: -5.8494 },
  { idProvincia: "34", name: "Palencia", idCCAA: "08", capitalLat: 42.0096, capitalLon: -4.5288 },
  { idProvincia: "35", name: "Palmas (Las)", idCCAA: "05", capitalLat: 28.1235, capitalLon: -15.4363 },
  { idProvincia: "36", name: "Pontevedra", idCCAA: "12", capitalLat: 42.4310, capitalLon: -8.6444 },
  { idProvincia: "37", name: "Salamanca", idCCAA: "08", capitalLat: 40.9701, capitalLon: -5.6635 },
  { idProvincia: "38", name: "Santa Cruz de Tenerife", idCCAA: "05", capitalLat: 28.4636, capitalLon: -16.2518 },
  { idProvincia: "39", name: "Cantabria", idCCAA: "06", capitalLat: 43.4623, capitalLon: -3.8099 },
  { idProvincia: "40", name: "Segovia", idCCAA: "08", capitalLat: 40.9429, capitalLon: -4.1088 },
  { idProvincia: "41", name: "Sevilla", idCCAA: "01", capitalLat: 37.3891, capitalLon: -5.9845 },
  { idProvincia: "42", name: "Soria", idCCAA: "08", capitalLat: 41.7636, capitalLon: -2.4649 },
  { idProvincia: "43", name: "Tarragona", idCCAA: "09", capitalLat: 41.1189, capitalLon: 1.2445 },
  { idProvincia: "44", name: "Teruel", idCCAA: "02", capitalLat: 40.3456, capitalLon: -1.1065 },
  { idProvincia: "45", name: "Toledo", idCCAA: "07", capitalLat: 39.8628, capitalLon: -4.0273 },
  { idProvincia: "46", name: "Valencia/València", idCCAA: "10", capitalLat: 39.4699, capitalLon: -0.3763 },
  { idProvincia: "47", name: "Valladolid", idCCAA: "08", capitalLat: 41.6523, capitalLon: -4.7245 },
  { idProvincia: "48", name: "Bizkaia", idCCAA: "16", capitalLat: 43.2630, capitalLon: -2.9350 },
  { idProvincia: "49", name: "Zamora", idCCAA: "08", capitalLat: 41.5033, capitalLon: -5.7446 },
  { idProvincia: "50", name: "Zaragoza", idCCAA: "02", capitalLat: 41.6488, capitalLon: -0.8891 },
  { idProvincia: "51", name: "Ceuta", idCCAA: "18", capitalLat: 35.8894, capitalLon: -5.3213 },
  { idProvincia: "52", name: "Melilla", idCCAA: "19", capitalLat: 35.2923, capitalLon: -2.9381 },
];

const PROVINCE_BY_ID = new Map(PROVINCES.map((p) => [p.idProvincia, p]));

export function getProvinceById(idProvincia: string): Province | undefined {
  return PROVINCE_BY_ID.get(idProvincia);
}

/** Deriva el IDProvincia oficial directamente de los 2 primeros dígitos del CP. */
export function provinceIdFromPostalCode(postalCode: string): string {
  return postalCode.slice(0, 2);
}
