# Gasolineras Baratas

Comparador de precios de gasolineras en España, construido con Next.js 14
(App Router), TypeScript, Tailwind CSS y Leaflet. Los precios provienen en
tiempo real de la API pública del **Ministerio para la Transición Ecológica
y el Reto Demográfico** — no hay ningún dato inventado ni mock en producción.

## Puesta en marcha

```bash
npm install
npm run dev
```

Abre http://localhost:3000

No necesitas configurar ninguna variable de entorno para que la aplicación
funcione: tanto la fuente de precios (Ministerio) como el mapa (Leaflet +
OpenStreetMap) son gratuitos y no requieren API key. Revisa `.env.example`
si más adelante quieres añadir mejoras opcionales (geocodificación de mayor
precisión, URL pública del sitio para SEO, etc).

## Scripts

- `npm run dev` — servidor de desarrollo
- `npm run build` — build de producción (comprobado sin errores de TypeScript)
- `npm run start` — sirve el build de producción
- `npm run lint` — ESLint

## Estructura

```
app/
  page.tsx              Landing page
  buscar/page.tsx        Página de resultados (SSR, lee ?cp=&fuel=&radio=)
  api/gasolineras/route.ts   Endpoint que expone la búsqueda
components/              UI (SearchWidget, ResultsExplorer, MapView, StationCard...)
lib/
  ministerioClient.ts     Cliente + caché de la API oficial del Ministerio
  search.ts               Lógica de filtrado por CP/ubicación, distancia y precio
  fuelTypes.ts             Mapeo de combustibles a los campos de la API
  schedule.ts              Parser de horarios para "abierta ahora"
  distance.ts              Fórmula de Haversine
  postalCode.ts             Validación de códigos postales españoles
```

## Fuente de datos

- **API**: https://energia.serviciosmin.gob.es/ServiciosRestCarburantes/PreciosCarburantes/
  (dominio de fallback automático: `sedeaplicaciones.minetur.gob.es`, misma estructura de rutas)
- **Endpoint usado**: `EstacionesTerrestres/FiltroProvinciaProducto/{IDProvincia}/{IDProducto}`
- **Titular**: Ministerio para la Transición Ecológica y el Reto Demográfico
- **Coste**: gratuita, pública, sin autenticación
- **Actualización**: varias veces al día por las propias estaciones

La app **ya no descarga el listado completo de España** en cada búsqueda.
Por cada búsqueda:

1. Valida el código postal (o usa lat/lon de geolocalización).
2. Calcula el `IDProvincia` oficial: coincide exactamente con los 2 primeros
   dígitos del CP (confirmado contra `Listados/Provincias/`); para
   geolocalización, se usa la provincia cuya capital está más cerca de las
   coordenadas (`lib/nearestProvince.ts`), sin llamadas de red adicionales.
3. Llama a `FiltroProvinciaProducto/{IDProvincia}/{IDProducto}` — solo esa
   provincia y ese combustible, usando el `IDProducto` oficial obtenido de
   `Listados/ProductosPetroliferos/` (ver `lib/fuelTypes.ts` para los IDs
   exactos: Gasolina 95 E5 = 1, Gasolina 98 E5 = 3, Gasóleo A = 4, GLP = 17,
   GNC = 18).
4. Calcula el centro de búsqueda promediando las coordenadas de las
   estaciones de esa provincia con el C.P. exacto (fallback a prefijo de 3
   dígitos y, en último caso, a la capital de provincia).
5. Calcula la distancia real (Haversine), filtra por el radio elegido
   (1/5/10/20 km) y ordena por precio.

### Caché apta para Vercel/serverless

La caché **no depende de una variable en memoria** (`let cache = null`),
que no es fiable en funciones serverless porque cada invocación puede
aterrizar en una instancia distinta. En su lugar, cada llamada usa
`fetch(url, { next: { revalidate: 600 } })`, que aprovecha la **Next.js
Data Cache**, persistida por Vercel entre invocaciones (10 minutos por
combinación provincia+combustible). Además hay una caché en memoria del
proceso como optimización adicional del "hot path". Ver
`lib/ministerioClient.ts`.

### Robustez

- Timeout de 8 s por petición.
- 2 reintentos por dominio antes de pasar al dominio de fallback.
- Si ambos dominios fallan, se devuelve un error claro y específico
  (`UPSTREAM_UNAVAILABLE`) en lugar de colgar la petición.
- Logs de servidor en cada intento fallido, con provincia y producto
  implicados, para depurar en los logs de Vercel.

### Nota sobre pruebas locales en este entorno

Si pruebas la API en un entorno con restricciones de red de salida (como el
sandbox usado para construir este proyecto), es posible que
`energia.serviciosmin.gob.es` no sea alcanzable y el servidor devuelva
"Fuente de datos no disponible" aunque el código sea correcto. El endpoint,
los `IDProvincia` y los `IDProducto` se han verificado de forma
independiente contra la documentación oficial y la API en vivo
(`Listados/Provincias/` y `Listados/ProductosPetroliferos/` devolvieron
datos reales durante el desarrollo). En Vercel, con salida a internet sin
restringir, debería funcionar sin este problema — pero conviene probarlo
tras el despliegue con un par de códigos postales reales.

## Despliegue

Funciona en cualquier proveedor compatible con Next.js (Vercel, Netlify,
un VPS con Node). No requiere base de datos ni servicios externos de pago.

## Estrategia SEO

### Arquitectura de páginas

- **`/`** — landing page, ataca "gasolineras baratas", "gasolinera más barata", "gasolina barata", "gasolineras cerca de mí", "precio gasolina". Incluye JSON-LD `WebApplication`, `WebSite` (con `SearchAction` para sitelinks search box) y `FAQPage`.
- **`/gasolineras-baratas`** — índice de ciudades, agrupado por provincia.
- **`/gasolineras-baratas/{slug}`** — página SEO por ciudad/municipio (20 ubicaciones curadas en `lib/locations.ts`, pre-renderizadas en build). Ataca "gasolineras baratas en {ciudad}", "gasolinera más barata en {ciudad}". Incluye: gasolinera más barata, tabla comparativa de los 5 combustibles, listado, mapa, fecha de actualización, municipios cercanos enlazados. Si no hay datos reales para esa ciudad en el momento del build/petición, devuelve **404 real** (no una página vacía).
- **`/gasolineras/{cp}`** — página SEO por código postal. Un puñado de CPs se pre-renderizan en build (`PRERENDERED_POSTAL_CODES` en el propio archivo); cualquier otro CP válido se renderiza bajo demanda la primera vez que se solicita y se sirve como página normal después. Un CP sin gasolineras reales también devuelve 404.
- **`/guias`** y **`/guias/{slug}`** — 6 guías originales (`lib/articles.ts`): cómo ahorrar al repostar, cuándo es más barata la gasolina, 95 vs 98, cómo encontrar la más barata, evolución histórica del precio, y distribución de precios por zonas. Cada una con JSON-LD `Article` y enlaces internos a ciudades y al buscador.
- **`/buscar`** — la herramienta interactiva (con parámetros de radio/combustible/filtros) se mantiene **`noindex, follow`** a propósito: no compite en el índice con las páginas canónicas de arriba, pero sigue rastreable para que Google siga sus enlaces internos.

### Por qué NO hay miles de páginas

En vez de generar una página por cada uno de los ~8.100 municipios o ~11.000 códigos postales de España (contenido fino/duplicado, penalizado por los sistemas de calidad de Google), se mantiene una lista curada en `lib/locations.ts` que se puede ampliar manualmente cuando tenga sentido editorial. Las páginas de código postal fuera de la lista pre-renderizada se generan bajo demanda (ISR-like, `dynamicParams: true` por defecto) en lugar de en build, así que no hay explosión de páginas al compilar.

### Señales técnicas implementadas

- `title` y `description` únicos y dinámicos por página (ciudad, CP, combustible, guía).
- `canonical` explícito en cada página (incluidas las variantes `?fuel=` de ciudad/CP, que canonicalizan a la versión sin parámetro).
- Open Graph + Twitter Cards heredados del layout raíz, sobrescritos por página.
- `robots.ts` y `sitemap.ts` dinámicos — el sitemap solo incluye URLs canónicas e indexables (nunca `/buscar` con parámetros).
- JSON-LD: `WebApplication`, `WebSite`+`SearchAction`, `FAQPage` (home), `WebPage` (ciudad/CP), `Article` (guías), `BreadcrumbList` (`components/Breadcrumbs.tsx`, en todas las páginas de ciudad/CP/guía).
- Breadcrumbs visuales + Schema.org en ciudad, CP y guías.
- Enlazado interno: home → ciudades destacadas y guías; ciudad → municipios cercanos; guía → ciudades relacionadas y buscador.

### Verificación

`npx tsc --noEmit`, `npx next build` y `npx next lint` pasan sin errores. `robots.txt`, `sitemap.xml` y las guías se han probado sirviendo la build de producción localmente. Las páginas de ciudad/CP dependen de la API en vivo del Ministerio: en un entorno con la red restringida (como el sandbox de desarrollo) devuelven 404 correctamente en lugar de una página vacía; en Vercel, con salida a internet sin restringir, deberían generarse con contenido real — conviene comprobarlo tras el despliegue.
