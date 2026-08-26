// -----------------------------------------------------------------------------
// Catálogo curado de páginas SEO por ciudad/municipio.
//
// Decisión deliberada: NO generamos una página por cada uno de los ~8.100
// municipios de España (eso crearía miles de páginas finas o vacías, justo
// lo que un algoritmo de calidad de contenido penaliza). En su lugar,
// mantenemos una lista curada de plazas con demanda de búsqueda real
// ("gasolineras baratas en Cádiz", etc.) y añadimos una nueva solo cuando
// tiene sentido editorial.
//
// Cada entrada se resuelve contra datos REALES de la API del Ministerio
// filtrando por el campo "Municipio" que devuelve el propio servicio
// (no usamos un IDMunicipio inventado). `municipioAliases` cubre las
// variantes de escritura que el INE/Ministerio suele usar (mayúsculas,
// artículo entre paréntesis al final, con/sin tilde) para que el
// emparejamiento sea robusto sin necesidad de adivinar un identificador
// numérico interno del Ministerio.
// -----------------------------------------------------------------------------

export interface CityLocation {
  slug: string; // usado en /gasolineras-baratas/{slug}
  displayName: string;
  provinceId: string; // IDProvincia oficial (ver lib/provinces.ts)
  provinceName: string;
  municipioAliases: string[];
  kind: "capital" | "municipio";
  // Un código postal representativo, útil para enlazar a /gasolineras/{cp}
  // y como fallback de centrado si el filtrado por municipio no devolviera
  // coordenadas.
  representativePostalCode: string;
  // Un par de frases realmente específicas de la zona (no relleno genérico),
  // usadas en la introducción de la página y en la meta description.
  intro: string;
  nearbySlugs: string[];
}

export const CITY_LOCATIONS: CityLocation[] = [
  {
    slug: "madrid",
    displayName: "Madrid",
    provinceId: "28",
    provinceName: "Madrid",
    municipioAliases: ["MADRID"],
    kind: "capital",
    representativePostalCode: "28001",
    intro:
      "Madrid capital concentra una de las mayores densidades de estaciones de servicio de España, con diferencias de precio notables entre el centro (Salamanca, Chamberí) y los distritos periféricos como Vallecas o Carabanchel.",
    nearbySlugs: ["alcala-de-henares", "getafe"],
  },
  {
    slug: "alcala-de-henares",
    displayName: "Alcalá de Henares",
    provinceId: "28",
    provinceName: "Madrid",
    municipioAliases: ["ALCALA DE HENARES", "ALCALÁ DE HENARES"],
    kind: "municipio",
    representativePostalCode: "28801",
    intro:
      "En Alcalá de Henares, al estar en el corredor del Henares, es habitual encontrar diferencias de precio relevantes entre las gasolineras cercanas a la A-2 y las del casco urbano.",
    nearbySlugs: ["madrid", "getafe"],
  },
  {
    slug: "getafe",
    displayName: "Getafe",
    provinceId: "28",
    provinceName: "Madrid",
    municipioAliases: ["GETAFE"],
    kind: "municipio",
    representativePostalCode: "28901",
    intro:
      "Getafe, en el sur de la Comunidad de Madrid, tiene varias gasolineras de bajo coste próximas a la A-42 que suelen competir a la baja frente a las del centro urbano.",
    nearbySlugs: ["madrid", "alcala-de-henares"],
  },
  {
    slug: "barcelona",
    displayName: "Barcelona",
    provinceId: "08",
    provinceName: "Barcelona",
    municipioAliases: ["BARCELONA"],
    kind: "capital",
    representativePostalCode: "08001",
    intro:
      "En Barcelona ciudad los precios varían sensiblemente entre el Eixample o Ciutat Vella y los barrios periféricos como Nou Barris, donde suele ser más fácil encontrar gasolina barata.",
    nearbySlugs: ["hospitalet-de-llobregat", "badalona"],
  },
  {
    slug: "hospitalet-de-llobregat",
    displayName: "L'Hospitalet de Llobregat",
    provinceId: "08",
    provinceName: "Barcelona",
    municipioAliases: ["HOSPITALET DE LLOBREGAT", "HOSPITALET DE LLOBREGAT (L')"],
    kind: "municipio",
    representativePostalCode: "08901",
    intro:
      "L'Hospitalet, pegado a Barcelona capital, es un destino habitual para repostar más barato sin salir del área metropolitana.",
    nearbySlugs: ["barcelona", "badalona"],
  },
  {
    slug: "badalona",
    displayName: "Badalona",
    provinceId: "08",
    provinceName: "Barcelona",
    municipioAliases: ["BADALONA"],
    kind: "municipio",
    representativePostalCode: "08911",
    intro:
      "Badalona combina gasolineras de marca tradicional en el centro con estaciones de bajo coste cerca de la B-20, una buena opción para comparar antes de repostar.",
    nearbySlugs: ["barcelona", "hospitalet-de-llobregat"],
  },
  {
    slug: "sevilla",
    displayName: "Sevilla",
    provinceId: "41",
    provinceName: "Sevilla",
    municipioAliases: ["SEVILLA"],
    kind: "capital",
    representativePostalCode: "41001",
    intro:
      "En Sevilla capital merece la pena comparar entre las gasolineras del centro histórico y las de la SE-30, donde suele haber más competencia y precios más ajustados.",
    nearbySlugs: ["dos-hermanas", "jerez-de-la-frontera"],
  },
  {
    slug: "dos-hermanas",
    displayName: "Dos Hermanas",
    provinceId: "41",
    provinceName: "Sevilla",
    municipioAliases: ["DOS HERMANAS"],
    kind: "municipio",
    representativePostalCode: "41701",
    intro:
      "Dos Hermanas, uno de los municipios más poblados de la provincia de Sevilla, cuenta con varias estaciones de servicio en los polígonos industriales cercanos a la A-4.",
    nearbySlugs: ["sevilla"],
  },
  {
    slug: "malaga",
    displayName: "Málaga",
    provinceId: "29",
    provinceName: "Málaga",
    municipioAliases: ["MALAGA", "MÁLAGA"],
    kind: "capital",
    representativePostalCode: "29001",
    intro:
      "Málaga capital tiene una notable diferencia de precios entre el centro y la zona del puerto frente a las estaciones de la periferia y la Costa del Sol occidental.",
    nearbySlugs: ["marbella", "estepona"],
  },
  {
    slug: "marbella",
    displayName: "Marbella",
    provinceId: "29",
    provinceName: "Málaga",
    municipioAliases: ["MARBELLA"],
    kind: "municipio",
    representativePostalCode: "29601",
    intro:
      "En Marbella los precios pueden dispararse en pleno centro y el Puerto Banús; suele compensar comparar con las estaciones de la carretera de acceso desde San Pedro de Alcántara.",
    nearbySlugs: ["malaga", "estepona"],
  },
  {
    slug: "estepona",
    displayName: "Estepona",
    provinceId: "29",
    provinceName: "Málaga",
    municipioAliases: ["ESTEPONA"],
    kind: "municipio",
    representativePostalCode: "29680",
    intro:
      "Estepona, en la Costa del Sol occidental, tiene gasolineras repartidas a lo largo de la N-340 con precios que conviene comparar antes de un viaje largo.",
    nearbySlugs: ["marbella", "malaga"],
  },
  {
    slug: "cadiz",
    displayName: "Cádiz",
    provinceId: "11",
    provinceName: "Cádiz",
    municipioAliases: ["CADIZ", "CÁDIZ"],
    kind: "capital",
    representativePostalCode: "11001",
    intro:
      "Cádiz capital, al estar en una península con espacio limitado, tiene pocas estaciones de servicio dentro del casco urbano; suele salir más a cuenta repostar en el acceso por la A-4/CA-33.",
    nearbySlugs: ["san-fernando", "jerez-de-la-frontera", "el-puerto-de-santa-maria"],
  },
  {
    slug: "san-fernando",
    displayName: "San Fernando",
    provinceId: "11",
    provinceName: "Cádiz",
    municipioAliases: ["SAN FERNANDO"],
    kind: "municipio",
    representativePostalCode: "11100",
    intro:
      "San Fernando, en la Bahía de Cádiz, tiene varias gasolineras a lo largo de la CA-33 que suelen ser una alternativa más barata que las de Cádiz capital.",
    nearbySlugs: ["cadiz", "jerez-de-la-frontera"],
  },
  {
    slug: "jerez-de-la-frontera",
    displayName: "Jerez de la Frontera",
    provinceId: "11",
    provinceName: "Cádiz",
    municipioAliases: ["JEREZ DE LA FRONTERA"],
    kind: "municipio",
    representativePostalCode: "11401",
    intro:
      "Jerez de la Frontera, el municipio más grande de la provincia de Cádiz, tiene un número elevado de estaciones de servicio y por tanto más margen para comparar precios.",
    nearbySlugs: ["cadiz", "san-fernando", "el-puerto-de-santa-maria"],
  },
  {
    slug: "el-puerto-de-santa-maria",
    displayName: "El Puerto de Santa María",
    provinceId: "11",
    provinceName: "Cádiz",
    municipioAliases: ["PUERTO DE SANTA MARIA (EL)", "EL PUERTO DE SANTA MARIA", "PUERTO DE SANTA MARÍA (EL)"],
    kind: "municipio",
    representativePostalCode: "11500",
    intro:
      "El Puerto de Santa María, en la Bahía de Cádiz, combina gasolineras urbanas con otras junto a la A-4, con diferencias de precio que merece la pena revisar.",
    nearbySlugs: ["cadiz", "jerez-de-la-frontera"],
  },
  {
    slug: "algeciras",
    displayName: "Algeciras",
    provinceId: "11",
    provinceName: "Cádiz",
    municipioAliases: ["ALGECIRAS"],
    kind: "municipio",
    representativePostalCode: "11201",
    intro:
      "Algeciras, puerta de entrada del tráfico hacia el Estrecho y Marruecos, tiene una alta rotación de vehículos y varias gasolineras compitiendo cerca del puerto y la N-340.",
    nearbySlugs: ["la-linea-de-la-concepcion", "san-roque"],
  },
  {
    slug: "la-linea-de-la-concepcion",
    displayName: "La Línea de la Concepción",
    provinceId: "11",
    provinceName: "Cádiz",
    municipioAliases: [
      "LINEA DE LA CONCEPCION (LA)",
      "LA LINEA DE LA CONCEPCION",
      "LINEA DE LA CONCEPCION",
      "LÍNEA DE LA CONCEPCIÓN (LA)",
    ],
    kind: "municipio",
    representativePostalCode: "11300",
    intro:
      "La Línea de la Concepción, frontera con Gibraltar, tiene un mercado de combustible particular por el tráfico transfronterizo diario; comparar antes de repostar aquí puede suponer un ahorro real.",
    nearbySlugs: ["algeciras", "san-roque"],
  },
  {
    slug: "san-roque",
    displayName: "San Roque",
    provinceId: "11",
    provinceName: "Cádiz",
    municipioAliases: ["SAN ROQUE"],
    kind: "municipio",
    representativePostalCode: "11360",
    intro:
      "San Roque, junto a la Bahía de Algeciras y la zona industrial de Guadarranque, tiene estaciones de servicio con precios que conviene comparar frente a los de La Línea y Algeciras.",
    nearbySlugs: ["la-linea-de-la-concepcion", "algeciras"],
  },
  {
    slug: "valencia",
    displayName: "Valencia",
    provinceId: "46",
    provinceName: "Valencia",
    municipioAliases: ["VALENCIA"],
    kind: "capital",
    representativePostalCode: "46001",
    intro:
      "Valencia capital tiene una oferta amplia de estaciones de servicio, con precios habitualmente más competitivos en los polígonos cercanos a la V-30 que en el centro histórico.",
    nearbySlugs: [],
  },
  {
    slug: "zaragoza",
    displayName: "Zaragoza",
    provinceId: "50",
    provinceName: "Zaragoza",
    municipioAliases: ["ZARAGOZA"],
    kind: "capital",
    representativePostalCode: "50001",
    intro:
      "Zaragoza, nudo logístico del valle del Ebro, tiene numerosas gasolineras junto a sus principales autovías con precios que fluctúan más que en el centro de la ciudad.",
    nearbySlugs: [],
  },
];

const BY_SLUG = new Map(CITY_LOCATIONS.map((c) => [c.slug, c]));

export function getCityBySlug(slug: string): CityLocation | undefined {
  return BY_SLUG.get(slug);
}

/**
 * Normaliza un nombre de municipio para comparaciones robustas: mayúsculas,
 * sin tildes, sin espacios sobrantes. El Ministerio/INE a veces escriben el
 * artículo al final entre paréntesis ("PUERTO DE SANTA MARIA (EL)"); esta
 * función también genera la variante con el artículo movido al principio
 * ("EL PUERTO DE SANTA MARIA") para poder comparar contra cualquiera de las
 * dos formas sin tener que adivinar cuál usa la API en cada caso.
 */
export function normalizeMunicipioName(raw: string): string[] {
  const base = raw
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // quita tildes
    .toUpperCase()
    .trim()
    .replace(/\s+/g, " ");

  const variants = new Set<string>([base]);

  const parenMatch = base.match(/^(.*)\s\((EL|LA|LOS|LAS)\)$/);
  if (parenMatch) {
    variants.add(`${parenMatch[2]} ${parenMatch[1]}`.trim());
  }

  return Array.from(variants);
}

export function municipioMatches(rawMunicipio: string, aliases: string[]): boolean {
  const candidates = normalizeMunicipioName(rawMunicipio);
  const normalizedAliases = aliases.flatMap((a) => normalizeMunicipioName(a));
  return candidates.some((c) => normalizedAliases.includes(c));
}
