"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Fuel, Navigation, Search, Loader2 } from "lucide-react";
import { FUEL_LIST } from "@/lib/fuelTypes";
import { isValidSpanishPostalCode, sanitizePostalCode } from "@/lib/postalCode";
import { FuelId } from "@/lib/types";

interface SearchWidgetProps {
  initialPostalCode?: string;
  initialFuel?: FuelId;
  size?: "large" | "compact";
  anchorId?: string;
}

export default function SearchWidget({
  initialPostalCode = "",
  initialFuel = "gasolina95",
  size = "large",
  anchorId,
}: SearchWidgetProps) {
  const router = useRouter();
  const [postalCode, setPostalCode] = useState(initialPostalCode);
  const [fuel, setFuel] = useState<FuelId>(initialFuel);
  const [error, setError] = useState<string | null>(null);
  const [locating, setLocating] = useState(false);

  function submitWithPostalCode(e: React.FormEvent) {
    e.preventDefault();
    const clean = sanitizePostalCode(postalCode);

    if (!isValidSpanishPostalCode(clean)) {
      setError("Introduce un código postal español válido (5 dígitos, ej. 11300).");
      return;
    }

    setError(null);
    const params = new URLSearchParams({ cp: clean, fuel });
    router.push(`/buscar?${params.toString()}`);
  }

  function useMyLocation() {
    setError(null);
    if (!("geolocation" in navigator)) {
      setError("Tu navegador no permite compartir la ubicación.");
      return;
    }

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocating(false);
        const params = new URLSearchParams({
          lat: position.coords.latitude.toString(),
          lon: position.coords.longitude.toString(),
          fuel,
        });
        router.push(`/buscar?${params.toString()}`);
      },
      () => {
        setLocating(false);
        setError(
          "No hemos podido acceder a tu ubicación. Comprueba los permisos del navegador o busca por código postal."
        );
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  const isLarge = size === "large";

  return (
    <div id={anchorId} className="w-full scroll-mt-24">
      <form
        onSubmit={submitWithPostalCode}
        className={`flex flex-col gap-3 rounded-xl2 border border-carbon-900/5 bg-white/95 p-3 shadow-softer backdrop-blur sm:flex-row sm:items-stretch ${
          isLarge ? "sm:p-3" : "sm:p-2"
        }`}
      >
        <div className="flex flex-1 items-center gap-3 rounded-xl bg-carbon-50 px-4 py-3.5 ring-1 ring-inset ring-carbon-900/5 focus-within:ring-2 focus-within:ring-brand-500">
          <MapPin className="h-5 w-5 shrink-0 text-brand-600" strokeWidth={2.25} />
          <input
            type="text"
            inputMode="numeric"
            placeholder="Introduce tu código postal — Ej. 11300"
            value={postalCode}
            onChange={(e) => setPostalCode(e.target.value)}
            maxLength={5}
            aria-label="Código postal"
            className="w-full bg-transparent text-base text-carbon-900 placeholder:text-carbon-400 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-carbon-900/10 bg-white px-3 py-1 sm:w-52">
          <Fuel className="h-4 w-4 shrink-0 text-fuel-500" strokeWidth={2.5} />
          <select
            value={fuel}
            onChange={(e) => setFuel(e.target.value as FuelId)}
            aria-label="Tipo de combustible"
            className="w-full bg-transparent py-2.5 text-sm font-semibold text-carbon-700 focus:outline-none"
          >
            {FUEL_LIST.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-800 px-6 py-3.5 text-base font-bold text-white shadow-glow transition hover:bg-brand-900 active:scale-[0.98] sm:w-auto"
        >
          <Search className="h-4.5 w-4.5" strokeWidth={2.5} />
          Buscar
        </button>
      </form>

      <div className="mt-3 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
        {error ? (
          <p className="text-sm font-semibold text-red-600">{error}</p>
        ) : (
          <span className="text-sm text-carbon-400">
            Válido solo para códigos postales de España.
          </span>
        )}

        <button
          type="button"
          onClick={useMyLocation}
          disabled={locating}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 transition hover:text-brand-800 disabled:opacity-60"
        >
          {locating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Obteniendo tu ubicación…
            </>
          ) : (
            <>
              <Navigation className="h-4 w-4" strokeWidth={2.5} />
              Usar mi ubicación
            </>
          )}
        </button>
      </div>
    </div>
  );
}
