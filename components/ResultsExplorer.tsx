"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import {
  TrendingDown,
  TrendingUp,
  PiggyBank,
  ListFilter,
  Map as MapIcon,
  List as ListIcon,
  Fuel,
} from "lucide-react";
import { SearchResponse, FuelId } from "@/lib/types";
import { FUEL_LIST } from "@/lib/fuelTypes";
import StationCard from "./StationCard";

const MapView = dynamic(() => import("./MapView"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center rounded-xl2 bg-carbon-100 text-sm font-medium text-carbon-400">
      Cargando mapa…
    </div>
  ),
});

type SortMode = "price" | "distance" | "brand";

const RADII = [1, 5, 10, 20];

interface ResultsExplorerProps {
  data: SearchResponse;
}

export default function ResultsExplorer({ data }: ResultsExplorerProps) {
  const router = useRouter();
  const { meta, stations } = data;

  const [sortMode, setSortMode] = useState<SortMode>("price");
  const [brandFilter, setBrandFilter] = useState<string>("todas");
  const [openOnly, setOpenOnly] = useState(false);
  // En móvil, lista y mapa se muestran como pestañas (uno a la vez) para
  // no obligar a hacer scroll por un mapa enorme antes de ver los
  // resultados. En pantallas grandes (lg+) ambos se ven siempre a la vez,
  // independientemente de esta pestaña.
  const [mobileTab, setMobileTab] = useState<"lista" | "mapa">("lista");

  const brands = useMemo(() => {
    const set = new Set(stations.map((s) => s.brand));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [stations]);

  const filtered = useMemo(() => {
    let result = [...stations];

    if (brandFilter !== "todas") {
      result = result.filter((s) => s.brand === brandFilter);
    }
    if (openOnly) {
      result = result.filter((s) => s.isOpenNow === true);
    }

    result.sort((a, b) => {
      if (sortMode === "price") return (a.price ?? 0) - (b.price ?? 0);
      if (sortMode === "distance")
        return (a.distanceKm ?? 0) - (b.distanceKm ?? 0);
      return a.brand.localeCompare(b.brand);
    });

    return result;
  }, [stations, brandFilter, openOnly, sortMode]);

  function updateQuery(overrides: Record<string, string>) {
    const params = new URLSearchParams();
    if (meta.query.postalCode) params.set("cp", meta.query.postalCode);
    if (meta.query.lat != null) params.set("lat", meta.query.lat.toString());
    if (meta.query.lon != null) params.set("lon", meta.query.lon.toString());
    params.set("fuel", meta.query.fuel);
    params.set("radio", meta.query.radiusKm.toString());

    Object.entries(overrides).forEach(([k, v]) => params.set(k, v));

    router.push(`/buscar?${params.toString()}`);
  }

  const savingsPer50L = meta.cheapest != null && meta.mostExpensive != null
    ? (meta.mostExpensive - meta.cheapest) * 50
    : 0;

  return (
    <div>
      {/* Resumen y comparación de precios */}
      <div className="grid gap-4 sm:grid-cols-3">
        <SummaryStat
          icon={<TrendingDown className="h-5 w-5" strokeWidth={2.5} />}
          label="Más barata"
          value={meta.cheapest != null ? `${meta.cheapest.toFixed(3).replace(".", ",")} €/L` : "—"}
          tone="fuel"
        />
        <SummaryStat
          icon={<TrendingUp className="h-5 w-5" strokeWidth={2.5} />}
          label="Más cara"
          value={meta.mostExpensive != null ? `${meta.mostExpensive.toFixed(3).replace(".", ",")} €/L` : "—"}
          tone="neutral"
        />
        <SummaryStat
          icon={<PiggyBank className="h-5 w-5" strokeWidth={2.5} />}
          label="Ahorro por litro"
          value={
            meta.cheapest != null && meta.mostExpensive != null
              ? `${(meta.mostExpensive - meta.cheapest).toFixed(3).replace(".", ",")} €/L`
              : "—"
          }
          tone="brand"
          hint={
            savingsPer50L > 0
              ? `Hasta ${savingsPer50L.toFixed(2)} € repostando 50 L`
              : undefined
          }
        />
      </div>

      {/* Filtros */}
      <div className="mt-6 flex flex-col gap-4 rounded-xl2 bg-white p-4 shadow-soft ring-1 ring-carbon-900/5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wide text-carbon-400">
            Buscar en:
          </span>
          {RADII.map((r) => (
            <button
              key={r}
              onClick={() => updateQuery({ radio: r.toString() })}
              className={`rounded-full px-3 py-1.5 text-sm font-bold transition ${
                meta.query.radiusKm === r
                  ? "bg-brand-800 text-white"
                  : "bg-carbon-100 text-carbon-600 hover:bg-carbon-200"
              }`}
            >
              {r} km
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5 rounded-xl border border-carbon-900/10 px-3 py-2">
            <Fuel className="h-4 w-4 text-fuel-500" strokeWidth={2.5} />
            <select
              value={meta.query.fuel}
              onChange={(e) => updateQuery({ fuel: e.target.value as FuelId })}
              className="bg-transparent text-sm font-semibold text-carbon-700 focus:outline-none"
            >
              {FUEL_LIST.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5 rounded-xl border border-carbon-900/10 px-3 py-2">
            <ListFilter className="h-4 w-4 text-carbon-400" />
            <select
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as SortMode)}
              className="bg-transparent text-sm font-semibold text-carbon-700 focus:outline-none"
            >
              <option value="price">Ordenar: precio</option>
              <option value="distance">Ordenar: distancia</option>
              <option value="brand">Ordenar: marca</option>
            </select>
          </div>

          <select
            value={brandFilter}
            onChange={(e) => setBrandFilter(e.target.value)}
            className="rounded-xl border border-carbon-900/10 bg-white px-3 py-2 text-sm font-semibold text-carbon-700 focus:border-brand-500 focus:outline-none"
          >
            <option value="todas">Todas las marcas</option>
            {brands.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>

          <label className="flex items-center gap-2 text-sm font-semibold text-carbon-600">
            <input
              type="checkbox"
              checked={openOnly}
              onChange={(e) => setOpenOnly(e.target.checked)}
              className="h-4 w-4 rounded accent-brand-700"
            />
            Abierta ahora
          </label>
        </div>
      </div>

      <p className="mt-4 text-sm text-carbon-500">
        {filtered.length} gasolinera{filtered.length !== 1 ? "s" : ""} encontrada
        {filtered.length !== 1 ? "s" : ""} · Datos del Ministerio actualizados el{" "}
        {meta.sourceUpdatedAt}
      </p>

      {/* Selector Lista/Mapa: solo visible en móvil y tablet (< lg) */}
      <div id="mapa" className="mt-4 flex scroll-mt-24 gap-2 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileTab("lista")}
          aria-pressed={mobileTab === "lista"}
          className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
            mobileTab === "lista"
              ? "bg-brand-800 text-white shadow-soft"
              : "bg-white text-carbon-600 ring-1 ring-carbon-900/10"
          }`}
        >
          <ListIcon className="h-4 w-4" />
          Lista
        </button>
        <button
          type="button"
          onClick={() => setMobileTab("mapa")}
          aria-pressed={mobileTab === "mapa"}
          className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
            mobileTab === "mapa"
              ? "bg-brand-800 text-white shadow-soft"
              : "bg-white text-carbon-600 ring-1 ring-carbon-900/10"
          }`}
        >
          <MapIcon className="h-4 w-4" />
          Mapa
        </button>
      </div>

      {/* Listado + mapa. En móvil se alternan según la pestaña elegida; en
          pantallas lg+ se muestran siempre lado a lado. */}
      <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_440px]">
        <div
          className={`space-y-4 ${mobileTab === "mapa" ? "hidden" : ""} lg:block`}
        >
          {filtered.map((station, idx) => (
            <StationCard
              key={station.id}
              station={station}
              rank={idx + 1}
              isCheapest={meta.cheapest !== null && station.price === meta.cheapest}
            />
          ))}

          {filtered.length === 0 && (
            <div className="rounded-xl2 bg-white p-8 text-center text-carbon-500 shadow-soft ring-1 ring-carbon-900/5">
              Ninguna gasolinera cumple los filtros seleccionados. Prueba a quitar
              alguno.
            </div>
          )}
        </div>

        <div
          className={`h-[65vh] max-h-[520px] overflow-hidden rounded-xl2 shadow-soft ring-1 ring-carbon-900/5 ${
            mobileTab === "lista" ? "hidden" : ""
          } lg:sticky lg:top-24 lg:block lg:h-[640px] lg:max-h-none`}
        >
          {meta.centerLat != null && meta.centerLon != null && (
            <MapView
              stations={filtered}
              centerLat={meta.centerLat}
              centerLon={meta.centerLon}
              cheapestPrice={meta.cheapest}
            />
          )}
        </div>
      </div>
    </div>
  );
}

function SummaryStat({
  icon,
  label,
  value,
  tone,
  hint,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  tone: "brand" | "fuel" | "neutral";
  hint?: string;
}) {
  const toneClasses = {
    brand: "bg-brand-50 text-brand-700",
    fuel: "bg-fuel-50 text-fuel-600",
    neutral: "bg-carbon-100 text-carbon-600",
  }[tone];

  const valueClasses = {
    brand: "text-brand-800",
    fuel: "text-fuel-600",
    neutral: "text-carbon-900",
  }[tone];

  return (
    <div className="flex items-start gap-3 rounded-xl2 bg-white p-5 shadow-soft ring-1 ring-carbon-900/5">
      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${toneClasses}`}>
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-wide text-carbon-400">
          {label}
        </p>
        <p className={`mt-0.5 text-2xl font-extrabold tracking-tight ${valueClasses}`}>
          {value}
        </p>
        {hint && <p className="mt-0.5 text-xs font-medium text-carbon-400">{hint}</p>}
      </div>
    </div>
  );
}
