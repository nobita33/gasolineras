"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";

// Igual que en components/MapView.tsx: si el mapa se monta dentro de un
// contenedor que todavía no tiene su tamaño final (por ejemplo mientras el
// layout de la sección termina de calcularse), Leaflet puede dibujar los
// tiles a medias. Este observer le pide que recalcule el tamaño en cuanto
// el contenedor cambia.
function AutoInvalidateSize() {
  const map = useMap();
  useEffect(() => {
    const container = map.getContainer();
    const observer = new ResizeObserver(() => map.invalidateSize());
    observer.observe(container);
    return () => observer.disconnect();
  }, [map]);
  return null;
}

// Mapa de España real e interactivo (se puede mover y hacer zoom) usado como
// demostración en la portada. A propósito NO incluye marcadores de precios
// ficticios: esos solo se muestran con datos reales tras una búsqueda en
// /buscar.
export default function MapPreviewSpain() {
  return (
    <MapContainer
      center={[40.2, -3.7]}
      zoom={5}
      scrollWheelZoom={false}
      dragging
      className="h-full w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <AutoInvalidateSize />
    </MapContainer>
  );
}
