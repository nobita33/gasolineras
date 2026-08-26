import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Clock, MapPin, TrendingDown, Navigation2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import SearchWidget from "@/components/SearchWidget";
import StationCard from "@/components/StationCard";
import FuelSummaryTable from "@/components/FuelSummaryTable";
import LocationMapClient from "@/components/LocationMapClient";
import { searchStations, SearchError, CityFuelSummaryItem } from "@/lib/search";
import { isValidSpanishPostalCode, sanitizePostalCode } from "@/lib/postalCode";
import { DEFAULT_FUEL, FUEL_TYPES, FUEL_LIST, isValidFuelId } from "@/lib/fuelTypes";
import { getProvinceById, provinceIdFromPostalCode } from "@/lib/provinces";
import { FuelId } from "@/lib/types";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

// Solo unos pocos códigos postales de ejemplo se pre-generan en build time
// (buen rendimiento + indexación inmediata). El resto de códigos postales
// válidos se renderizan bajo demanda la primera vez que se solicitan
// (dynamicParams=true, valor por defecto) y quedan cacheados después.
// Un código postal sin ninguna gasolinera real devuelve 404, nunca una
// página vacía.
const PRERENDERED_POSTAL_CODES = ["11300", "11201", "28001", "08001", "41001", "29001"];

export function generateStaticParams() {
  return PRERENDERED_POSTAL_CODES.map((cp) => ({ cp }));
}

interface PostalCodePageProps {
  params: { cp: string };
  searchParams: { fuel?: string };
}

export async function generateMetadata({
  params,
  searchParams,
}: PostalCodePageProps): Promise<Metadata> {
  const cp = sanitizePostalCode(params.cp);
  if (!isValidSpanishPostalCode(cp)) return {};

  const fuel: FuelId =
    searchParams.fuel && isValidFuelId(searchParams.fuel) ? searchParams.fuel : DEFAULT_FUEL;
  const province = getProvinceById(provinceIdFromPostalCode(cp));
  const provinceLabel = province ? ` (${province.name})` : "";

  const title = `Gasolineras baratas en el código postal ${cp}${provinceLabel}`;
  const description = `Precios reales y actualizados de ${FUEL_TYPES[fuel].label.toLowerCase()} en las gasolineras cercanas al código postal ${cp}. Datos oficiales del Ministerio para la Transición Ecológica.`;

  return {
    title,
    description,
    alternates: { canonical: `/gasolineras/${cp}` },
    openGraph: { title, description, url: `${SITE_URL}/gasolineras/${cp}` },
  };
}

export default async function PostalCodePage({ params, searchParams }: PostalCodePageProps) {
  const cp = sanitizePostalCode(params.cp);
  if (!isValidSpanishPostalCode(cp)) notFound();

  const fuel: FuelId =
    searchParams.fuel && isValidFuelId(searchParams.fuel) ? searchParams.fuel : DEFAULT_FUEL;

  let data;
  try {
    data = await searchStations({ postalCode: cp, lat: null, lon: null, fuel, radiusKm: 20 });
  } catch (err) {
    if (err instanceof SearchError) notFound();
    throw err;
  }

  const idProvincia = provinceIdFromPostalCode(cp);
  const province = getProvinceById(idProvincia);

  // Resumen por combustible calculado directamente aquí (mismo patrón que
  // getCityFuelSummary, pero centrado en el radio del código postal en vez
  // de en el municipio completo).
  const fuelSummary: CityFuelSummaryItem[] = await Promise.all(
    FUEL_LIST.map(async (fuelDef): Promise<CityFuelSummaryItem> => {
      try {
        if (fuelDef.id === fuel) {
          const prices = data.stations.map((s) => s.price as number);
          return { fuel: fuelDef.id, cheapest: Math.min(...prices), stationCount: prices.length };
        }
        const result = await searchStations({
          postalCode: cp,
          lat: null,
          lon: null,
          fuel: fuelDef.id,
          radiusKm: 20,
        });
        const prices = result.stations.map((s) => s.price as number);
        return { fuel: fuelDef.id, cheapest: Math.min(...prices), stationCount: prices.length };
      } catch {
        return { fuel: fuelDef.id, cheapest: null, stationCount: 0 };
      }
    })
  );

  const cheapest = data.stations[0];
  const top10 = data.stations.slice(0, 10);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Gasolineras baratas en el código postal ${cp}`,
    description: `Comparativa de precios de combustible cerca del código postal ${cp}.`,
    url: `${SITE_URL}/gasolineras/${cp}`,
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
            { label: "Gasolineras por código postal", href: "/gasolineras-baratas" },
            { label: cp },
          ]}
        />

        <h1 className="text-2xl font-black tracking-tight text-carbon-900 sm:text-3xl">
          Gasolineras baratas en el código postal {cp}
        </h1>
        {province && (
          <p className="mt-2 max-w-3xl text-carbon-500">
            Comparativa de precios de combustible en la zona del código postal {cp},
            en la provincia de {province.name}.
          </p>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-semibold text-carbon-400">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            Precios actualizados: {data.meta.sourceUpdatedAt}
          </span>
          {province && (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              {province.name}
            </span>
          )}
        </div>

        <div className="mt-6 max-w-2xl">
          <SearchWidget initialPostalCode={cp} initialFuel={fuel} />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="rounded-xl2 bg-white p-6 shadow-soft ring-1 ring-carbon-900/5">
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-brand-700">
              <TrendingDown className="h-4 w-4" strokeWidth={2.5} />
              Gasolinera más barata en el {cp} ahora mismo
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
            linkBuilder={(f) => `/gasolineras/${cp}?fuel=${f}`}
          />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_440px]">
          <div className="space-y-4">
            <h2 className="text-lg font-extrabold text-carbon-900">
              Gasolineras cerca del {cp} ({FUEL_TYPES[fuel].label})
            </h2>
            {top10.map((station, idx) => (
              <StationCard key={station.id} station={station} rank={idx + 1} isCheapest={idx === 0} />
            ))}
            {data.stations.length > top10.length && (
              <a
                href={`/buscar?cp=${cp}&fuel=${fuel}&radio=20`}
                className="block rounded-xl2 bg-white p-4 text-center text-sm font-bold text-brand-700 shadow-soft ring-1 ring-carbon-900/5 transition hover:bg-brand-50"
              >
                Ver las {data.stations.length} gasolineras en el buscador interactivo →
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

        <div className="mt-10 rounded-xl2 bg-carbon-50 p-6 text-sm text-carbon-500 ring-1 ring-carbon-900/5">
          <p>
            Los precios cerca del código postal {cp} proceden de la API pública del
            Ministerio para la Transición Ecológica y el Reto Demográfico y se
            actualizan varias veces al día. Comprueba siempre el precio en la propia
            estación antes de repostar.
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}
