"use client";

import { useEffect, useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Station } from "@/lib/types";

// En móvil, el mapa vive dentro de una pestaña "Mapa" que puede empezar
// oculta (display:none) mientras se muestra la pestaña "Lista". Leaflet
// calcula el tamaño de los tiles en el momento en que se monta, así que si
// en ese momento el contenedor mide 0x0 el mapa se ve roto al mostrarlo
// después. Este observer detecta cualquier cambio de tamaño del contenedor
// (cambio de pestaña, rotación del móvil, redimensionado de ventana) y le
// pide a Leaflet que recalcule su tamaño.
function AutoInvalidateSize() {
  const map = useMap();

  useEffect(() => {
    const container = map.getContainer();
    const observer = new ResizeObserver(() => {
      map.invalidateSize();
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [map]);

  return null;
}

// Ajusta el encuadre del mapa cada vez que cambian los resultados.
function FitBounds({ points }: { points: [number, number][] }) {
  const map = useMap();
  useMemo(() => {
    if (points.length === 0) return;
    if (points.length === 1) {
      map.setView(points[0], 14);
      return;
    }
    map.fitBounds(L.latLngBounds(points), { padding: [30, 30] });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [points.map((p) => p.join(",")).join("|")]);
  return null;
}

function priceIcon(price: number, isCheapest: boolean) {
  return L.divIcon({
    className: "",
    html: `<div class="price-marker ${isCheapest ? "cheapest" : ""}">
      <div class="price-pill">${price.toFixed(3).replace(".", ",")} €</div>
      <div class="price-pin"></div>
    </div>`,
    iconSize: [0, 0],
    iconAnchor: [0, 0],
  });
}

function centerIcon() {
  return L.divIcon({
    className: "",
    html: `<div style="width:18px;height:18px;border-radius:50%;background:#106846;border:3px solid white;box-shadow:0 0 0 3px rgba(16,104,70,0.35), 0 2px 6px rgba(0,0,0,0.3);"></div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  });
}

interface MapViewProps {
  stations: Station[];
  centerLat: number;
  centerLon: number;
  cheapestPrice: number | null;
}

export default function MapView({
  stations,
  centerLat,
  centerLon,
  cheapestPrice,
}: MapViewProps) {
  const points: [number, number][] = stations.map((s) => [s.latitude, s.longitude]);

  return (
    <MapContainer
      center={[centerLat, centerLon]}
      zoom={13}
      scrollWheelZoom
      className="h-full w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Marker position={[centerLat, centerLon]} icon={centerIcon()}>
        <Popup>Tu zona de búsqueda</Popup>
      </Marker>

      {stations.map((station) => (
        <Marker
          key={station.id}
          position={[station.latitude, station.longitude]}
          icon={priceIcon(station.price as number, station.price === cheapestPrice)}
        >
          <Popup>
            <div className="text-sm">
              <p className="font-bold">{station.brand}</p>
              <p className="text-gray-600">{station.address}</p>
              <p className="mt-1 text-lg font-extrabold text-brand-700">
                {station.price?.toFixed(3).replace(".", ",")} €/L
              </p>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${station.latitude},${station.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block font-semibold text-brand-700 underline"
              >
                Cómo llegar
              </a>
            </div>
          </Popup>
        </Marker>
      ))}

      <FitBounds points={points.length > 0 ? points : [[centerLat, centerLon]]} />
      <AutoInvalidateSize />
    </MapContainer>
  );
}
