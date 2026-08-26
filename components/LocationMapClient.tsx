"use client";

import dynamic from "next/dynamic";
import { Station } from "@/lib/types";

const MapView = dynamic(() => import("./MapView"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center rounded-xl2 bg-carbon-100 text-sm font-medium text-carbon-400">
      Cargando mapa…
    </div>
  ),
});

interface LocationMapClientProps {
  stations: Station[];
  centerLat: number;
  centerLon: number;
  cheapestPrice: number | null;
}

// Pequeño wrapper "use client" que permite montar el mapa (dinámico, sin
// SSR) desde páginas que son Server Components -en Next.js App Router,
// `next/dynamic` con `ssr: false` solo se puede usar dentro de un Client
// Component, de ahí este wrapper.
export default function LocationMapClient(props: LocationMapClientProps) {
  return <MapView {...props} />;
}
