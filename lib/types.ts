// Tipos de combustible soportados por la aplicación, mapeados a los campos
// exactos que devuelve la API del Ministerio para la Transición Ecológica.
export type FuelId =
  | "gasolina95"
  | "gasolina98"
  | "diesel"
  | "glp"
  | "gnc";

export interface FuelDefinition {
  id: FuelId;
  label: string;
  shortLabel: string;
  // Nombre del campo en la respuesta cruda del Ministerio
  apiField: string;
}

// Estación de servicio ya normalizada y lista para usar en la UI.
export interface Station {
  id: string; // IDEESS
  brand: string; // Rótulo
  address: string;
  locality: string;
  municipality: string;
  province: string;
  postalCode: string;
  schedule: string;
  latitude: number;
  longitude: number;
  price: number | null; // precio del combustible seleccionado, null si no disponible
  distanceKm: number | null; // distancia al punto de búsqueda
  isOpenNow: boolean | null; // null si no se pudo determinar
  updatedAt: string; // fecha/hora de publicación del conjunto de datos (ISO)
}

export interface SearchResultMeta {
  query: {
    postalCode: string | null;
    lat: number | null;
    lon: number | null;
    fuel: FuelId;
    radiusKm: number;
  };
  centerLat: number | null;
  centerLon: number | null;
  totalFound: number;
  cheapest: number | null;
  mostExpensive: number | null;
  sourceUpdatedAt: string | null; // "Fecha" que devuelve el Ministerio
  fetchedAt: string; // cuándo hizo la consulta nuestro servidor
}

export interface SearchResponse {
  meta: SearchResultMeta;
  stations: Station[];
}

export interface ApiErrorResponse {
  error: string;
  code:
    | "INVALID_POSTAL_CODE"
    | "NO_RESULTS"
    | "UPSTREAM_UNAVAILABLE"
    | "MISSING_PARAMS"
    | "UNKNOWN";
}
