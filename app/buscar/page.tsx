import type { Metadata } from "next";
import { Fuel } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SearchWidget from "@/components/SearchWidget";
import ResultsExplorer from "@/components/ResultsExplorer";
import { searchStations, SearchError } from "@/lib/search";
import { isValidSpanishPostalCode, sanitizePostalCode } from "@/lib/postalCode";
import { DEFAULT_FUEL, isValidFuelId } from "@/lib/fuelTypes";
import { FuelId } from "@/lib/types";

interface BuscarPageProps {
  searchParams: {
    cp?: string;
    lat?: string;
    lon?: string;
    fuel?: string;
    radio?: string;
  };
}

const ALLOWED_RADII = [1, 5, 10, 20];

export function generateMetadata({ searchParams }: BuscarPageProps): Metadata {
  const cp = searchParams.cp ? sanitizePostalCode(searchParams.cp) : null;
  const title = cp
    ? `Gasolineras baratas en ${cp} | Precios actualizados`
    : "Resultados de búsqueda | Gasolineras Baratas";
  const description = cp
    ? `Compara los precios reales de todas las gasolineras cerca del código postal ${cp}. Encuentra la más barata y ahorra en cada repostaje.`
    : "Compara precios reales de gasolineras cerca de tu ubicación.";

  return {
    title,
    description,
    openGraph: { title, description },
    // /buscar es la herramienta interactiva (con parámetros de radio,
    // combustible y filtros que generan combinaciones casi ilimitadas de
    // la misma información). No debe competir en el índice de Google con
    // las páginas canónicas de ciudad y código postal, que sí están
    // pensadas para indexarse. `follow` mantiene el flujo del enlace hacia
    // esas páginas y hacia el resto del sitio.
    robots: { index: false, follow: true },
  };
}

function ErrorState({ title, message }: { title: string; message: string }) {
  return (
    <div className="mx-auto max-w-lg rounded-xl2 bg-white p-8 text-center shadow-soft ring-1 ring-carbon-900/5">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl2 bg-brand-50 text-brand-700">
        <Fuel className="h-7 w-7" strokeWidth={2.25} />
      </span>
      <h2 className="mt-4 text-xl font-extrabold text-carbon-900">{title}</h2>
      <p className="mt-2 text-carbon-500">{message}</p>
    </div>
  );
}

export default async function BuscarPage({ searchParams }: BuscarPageProps) {
  const fuelParam = searchParams.fuel;
  const fuel: FuelId =
    fuelParam && isValidFuelId(fuelParam) ? fuelParam : DEFAULT_FUEL;

  let radiusKm = 10;
  if (searchParams.radio) {
    const parsed = parseInt(searchParams.radio, 10);
    if (ALLOWED_RADII.includes(parsed)) radiusKm = parsed;
  }

  const hasCoords = searchParams.lat && searchParams.lon;
  const lat = hasCoords ? parseFloat(searchParams.lat as string) : null;
  const lon = hasCoords ? parseFloat(searchParams.lon as string) : null;

  let postalCode: string | null = null;
  let invalidCp = false;

  if (!hasCoords) {
    if (!searchParams.cp) {
      return (
        <>
          <Header />
          <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
            <ErrorState
              title="Falta un código postal"
              message="Vuelve al inicio e introduce un código postal o usa tu ubicación para buscar gasolineras."
            />
            <div className="mt-8">
              <SearchWidget />
            </div>
          </main>
          <Footer />
        </>
      );
    }

    postalCode = sanitizePostalCode(searchParams.cp);
    if (!isValidSpanishPostalCode(postalCode)) {
      invalidCp = true;
    }
  }

  if (invalidCp) {
    return (
      <>
        <Header />
        <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <ErrorState
            title="Código postal incorrecto"
            message={`"${searchParams.cp}" no es un código postal español válido. Debe tener 5 dígitos, por ejemplo 11300.`}
          />
          <div className="mt-8">
            <SearchWidget />
          </div>
        </main>
        <Footer />
      </>
    );
  }

  try {
    const data = await searchStations({
      postalCode,
      lat,
      lon,
      fuel,
      radiusKm,
    });

    return (
      <>
        <Header />
        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <SearchWidget
            initialPostalCode={postalCode ?? ""}
            initialFuel={fuel}
          />
          <div className="mt-8">
            <ResultsExplorer data={data} />
          </div>
        </main>
        <Footer />
      </>
    );
  } catch (err) {
    const isSearchError = err instanceof SearchError;
    const title =
      isSearchError && err.code === "UPSTREAM_UNAVAILABLE"
        ? "Fuente de datos no disponible"
        : "Sin resultados";
    const message = isSearchError
      ? err.message
      : "Ha ocurrido un error inesperado. Inténtalo de nuevo en unos minutos.";

    return (
      <>
        <Header />
        <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <ErrorState title={title} message={message} />
          <div className="mt-8">
            <SearchWidget initialPostalCode={postalCode ?? ""} initialFuel={fuel} />
          </div>
        </main>
        <Footer />
      </>
    );
  }
}
