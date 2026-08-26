import { FuelDefinition, FuelId } from "./types";

// -----------------------------------------------------------------------------
// IDs OFICIALES obtenidos directamente de:
//   https://energia.serviciosmin.gob.es/ServiciosRestCarburantes/PreciosCarburantes/Listados/ProductosPetroliferos/
//
// Respuesta real de esa consulta (verificada, no inventada):
//   {"IDProducto":"1","NombreProducto":"Gasolina 95 E5", ...}
//   {"IDProducto":"3","NombreProducto":"Gasolina 98 E5", ...}
//   {"IDProducto":"4","NombreProducto":"Gasóleo A habitual", ...}
//   {"IDProducto":"17","NombreProducto":"Gases licuados del petróleo", ...}
//   {"IDProducto":"18","NombreProducto":"Gas natural comprimido", ...}
//
// Se ha elegido la variante "estándar" de cada combustible (E5 para las
// gasolinas, "habitual" para el gasóleo A) por ser la más extendida en las
// estaciones españolas.
// -----------------------------------------------------------------------------
export const FUEL_TYPES: Record<FuelId, FuelDefinition> = {
  gasolina95: {
    id: "gasolina95",
    label: "Gasolina 95",
    shortLabel: "G95",
    apiField: "Gasolina 95 E5",
  },
  gasolina98: {
    id: "gasolina98",
    label: "Gasolina 98",
    shortLabel: "G98",
    apiField: "Gasolina 98 E5",
  },
  diesel: {
    id: "diesel",
    label: "Diésel",
    shortLabel: "Diésel",
    apiField: "Gasóleo A habitual",
  },
  glp: {
    id: "glp",
    label: "GLP (Autogás)",
    shortLabel: "GLP",
    apiField: "Gases licuados del petróleo",
  },
  gnc: {
    id: "gnc",
    label: "GNC",
    shortLabel: "GNC",
    apiField: "Gas natural comprimido",
  },
};

/** IDProducto oficial del Ministerio para cada combustible soportado. */
export const FUEL_PRODUCT_IDS: Record<FuelId, string> = {
  gasolina95: "1",
  gasolina98: "3",
  diesel: "4",
  glp: "17",
  gnc: "18",
};

export const FUEL_LIST = Object.values(FUEL_TYPES);

export function isValidFuelId(value: string): value is FuelId {
  return value in FUEL_TYPES;
}

export const DEFAULT_FUEL: FuelId = "gasolina95";
