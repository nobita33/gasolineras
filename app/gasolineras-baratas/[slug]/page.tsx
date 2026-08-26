import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Clock, TrendingDown, Navigation2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import SearchWidget from "@/components/SearchWidget";
import StationCard from "@/components/StationCard";
import FuelSummaryTable from "@/components/FuelSummaryTable";
import LocationMapClient from "@/components/LocationMapClient";
import { CITY_LOCATIONS, getCityBySlug } from "@/lib/locations";
import { searchByCity, getCityFuelSummary, SearchError } from "@/lib/search";
import { DEFAULT_FUEL, FUEL_TYPES, isValidFuelId } from "@/lib/fuelTypes";
import { FuelId } from "@/lib/types";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

interface CityPageProps {
  params: { slug: string };
  searchParams: { fuel?: string };
}

// Pre-renderizamos en build time las ciudades curadas (ver lib/locations.ts).
// Cualquier slug fuera de esta lista devuelve 404 en lugar de generar una
// página vacía o vaga sobre una ciudad sin datos reales.
export function generateStaticParams() {
  return CITY_LOCATIONS.map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params, searchParams }: CityPageProps): Metadata {
  const city = getCityBySlug(params.slug);
  if (!city) return {};

  const fuel: FuelId =
    searchParams.fuel && isValidFuelId(searchParams.fuel) ? searchParams.fuel : DEFAULT_FUEL;
  const fuelLabel = FUEL_TYPES[fuel].label.toLowerCase();

  const title =
    fuel === DEFAULT_FUEL
      ? `Gasolineras baratas en ${city.displayName} | Precios actualizados hoy`
      : `${FUEL_TYPES[fuel].label} barata en ${city.displayName} | Precios de hoy`;

  const description = `¿Cuál es la gasolinera más barata en ${city.displayName}? Compara los precios reales de ${fuelLabel} actualizados hoy, con mapa y distancia. Datos oficiales del Ministerio.`;

  // Las variantes por combustible (?fuel=) son útiles para el usuario pero
  // no deben competir en el índice con la versión por defecto: todas
  // canonicalizan a la URL sin parámetros.
  return {
    title,
    description,
    alternates: { canonical: `/gasolineras-baratas/${city.slug}` },
    openGraph: { title, description, url: `${SITE_URL}/gasolineras-baratas/${city.slug}` },
  };
}

export default async function CityPage({ params, searchParams }: CityPageProps) {
  const city = getCityBySlug(params.slug);
  if (!city) notFound();

  const fuel: FuelId =
    searchParams.fuel && isValidFuelId(searchParams.fuel) ? searchParams.fuel : DEFAULT_FUEL;

  let data;
  let fuelSummary;
  try {
    [data, fuelSummary] = await Promise.all([
      searchByCity(city, fuel),
      getCityFuelSummary(city),
    ]);
  } catch (err) {
    // Sin datos reales para esta ciudad ahora mismo: en vez de indexar una
    // página vacía, devolvemos 404 (no indexable) tal y como pide la
    // estrategia SEO ("solo indexar si hay contenido útil").
    if (err instanceof SearchError) {
      notFound();
    }
    throw err;
  }

  const cheapest = data.stations[0];
  const top10 = data.stations.slice(0, 10);
  const nearby = city.nearbySlugs
    .map((slug) => getCityBySlug(slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Gasolineras baratas en ${city.displayName}`,
    description: `Comparativa de precios de combustible en ${city.displayName}, con datos oficiales del Ministerio para la Transición Ecológica.`,
    url: `${SITE_URL}/gasolineras-baratas/${city.slug}`,
    about: {
      "@type": "Place",
      name: city.displayName,
      containedInPlace: { "@type": "AdministrativeArea", name: city.provinceName },
    },
    dateModified: data.meta.sourceUpdatedAt
      ? parseMinisterioDate(data.meta.sourceUpdatedAt)
      : new Date().toISOString(),
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <Breadcrumbs
          items={[
            { label: "Inicio", href: "/" },
            { label: "Gasolineras baratas", href: "/gasolineras-baratas" },
            { label: city.displayName },
          ]}
        />

        <h1 className="text-2xl font-black tracking-tight text-carbon-900 sm:text-3xl">
          Gasolineras baratas en {city.displayName}
        </h1>
        <p className="mt-2 max-w-3xl text-carbon-500">{city.intro}</p>

        <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-semibold text-carbon-400">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            Precios actualizados: {data.meta.sourceUpdatedAt}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" />
            {city.provinceName}
          </span>
        </div>

        <div className="mt-6 max-w-2xl">
          <SearchWidget initialPostalCode={city.representativePostalCode} initialFuel={fuel} />
        </div>

        {/* Resumen: gasolinera más barata + comparación por combustible */}
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="rounded-xl2 bg-white p-6 shadow-soft ring-1 ring-carbon-900/5">
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-brand-700">
              <TrendingDown className="h-4 w-4" strokeWidth={2.5} />
              Gasolinera más barata en {city.displayName} ahora mismo
            </p>
            <h2 className="mt-2 text-xl font-extrabold text-carbon-900">{cheapest.brand}</h2>
            <p className="text-sm text-carbon-500">{cheapest.address}</p>
            <p className="mt-3 flex items-baseline gap-1">
              <span className="text-4xl font-black text-fuel-600">
                {cheapest.price?.toFixed(3).replace(".", ",")}
              </span>
              <span className="text-sm font-bold text-carbon-400">
                €/L · {FUEL_TYPES[fuel].label}
              </span>
            </p>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${cheapest.latitude},${cheapest.longitude}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-brand-800 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-900"
            >
              <Navigation2 className="h-4 w-4" strokeWidth={2.5} />
              Cómo llegar
            </a>
          </div>

          <FuelSummaryTable
            summary={fuelSummary}
            activeFuel={fuel}
            linkBuilder={(f) => `/gasolineras-baratas/${city.slug}?fuel=${f}`}
          />
        </div>

        {/* Listado + mapa */}
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_440px]">
          <div className="space-y-4">
            <h2 className="text-lg font-extrabold text-carbon-900">
              Todas las gasolineras de {city.displayName} ({FUEL_TYPES[fuel].label})
            </h2>
            {top10.map((station, idx) => (
              <StationCard
                key={station.id}
                station={station}
                rank={idx + 1}
                isCheapest={idx === 0}
              />
            ))}
            {data.stations.length > top10.length && (
              <a
                href={`/buscar?cp=${city.representativePostalCode}&fuel=${fuel}&radio=20`}
                className="block rounded-xl2 bg-white p-4 text-center text-sm font-bold text-brand-700 shadow-soft ring-1 ring-carbon-900/5 transition hover:bg-brand-50"
              >
                Ver las {data.stations.length} gasolineras de {city.displayName} en el buscador
                interactivo →
              </a>
            )}
          </div>

          <div className="h-[420px] overflow-hidden rounded-xl2 shadow-soft ring-1 ring-carbon-900/5 lg:sticky lg:top-24 lg:h-[560px]">
            <LocationMapClient
              stations={top10}
              centerLat={data.meta.centerLat as number}
              centerLon={data.meta.centerLon as number}
              cheapestPrice={data.meta.cheapest}
            />
          </div>
        </div>

        {/* Enlaces internos a municipios cercanos */}
        {nearby.length > 0 && (
          <div className="mt-10">
            <h2 className="text-lg font-extrabold text-carbon-900">
              Gasolineras baratas cerca de {city.displayName}
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {nearby.map((n) => (
                <Link
                  key={n.slug}
                  href={`/gasolineras-baratas/${n.slug}`}
                  className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-700 shadow-soft ring-1 ring-carbon-900/5 transition hover:bg-brand-50"
                >
                  {n.displayName}
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-10 rounded-xl2 bg-carbon-50 p-6 text-sm text-carbon-500 ring-1 ring-carbon-900/5">
          <p>
            Los precios de combustible en {city.displayName} proceden de la API pública
            del Ministerio para la Transición Ecológica y el Reto Demográfico y se
            actualizan varias veces al día. Consulta siempre el precio en la propia
            estación antes de repostar, ya que puede variar respecto al mostrado aquí.
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}

function parseMinisterioDate(raw: string): string {
  const match = raw.match(/(\d{2})\/(\d{2})\/(\d{4}) (\d{2}):(\d{2}):(\d{2})/);
  if (!match) return new Date().toISOString();
  const [, d, m, y, h, min, s] = match;
  return new Date(`${y}-${m}-${d}T${h}:${min}:${s}`).toISOString();
}
