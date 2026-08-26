import { MapPin, Navigation2, Clock, Trophy, ExternalLink, Fuel } from "lucide-react";
import { Station } from "@/lib/types";

function formatUpdated(iso: string): string {
  try {
    const date = new Date(
      // El Ministerio devuelve "DD/MM/YYYY HH:mm:ss"
      iso.includes("/")
        ? iso.replace(
            /(\d{2})\/(\d{2})\/(\d{4}) (\d{2}):(\d{2}):(\d{2})/,
            "$3-$2-$1T$4:$5:$6"
          )
        : iso
    );
    if (Number.isNaN(date.getTime())) return iso;

    const diffMs = Date.now() - date.getTime();
    const diffMin = Math.round(diffMs / 60000);

    if (diffMin < 1) return "Actualizado justo ahora";
    if (diffMin < 60) return `Actualizado hace ${diffMin} min`;
    const diffH = Math.round(diffMin / 60);
    if (diffH < 24) return `Actualizado hace ${diffH} h`;

    return `Actualizado: ${date.toLocaleDateString("es-ES")} ${date.toLocaleTimeString(
      "es-ES",
      { hour: "2-digit", minute: "2-digit" }
    )}`;
  } catch {
    return `Actualizado: ${iso}`;
  }
}

interface StationCardProps {
  station: Station;
  isCheapest: boolean;
  rank: number;
}

export default function StationCard({ station, isCheapest, rank }: StationCardProps) {
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${station.latitude},${station.longitude}`;
  const mapsViewUrl = `https://www.google.com/maps/search/?api=1&query=${station.latitude},${station.longitude}`;

  return (
    <article
      className={`group relative animate-fade-up rounded-xl2 bg-white p-5 shadow-soft ring-1 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-softer ${
        isCheapest ? "mt-3 ring-2 ring-fuel-400" : "ring-carbon-900/5"
      }`}
    >
      {isCheapest && (
        <div className="absolute inset-x-0 top-0 h-1 rounded-t-xl2 bg-gradient-to-r from-fuel-400 via-fuel-500 to-fuel-400" />
      )}

      {isCheapest && (
        <span className="absolute -top-3 left-4 inline-flex items-center gap-1.5 rounded-full bg-fuel-400 px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-carbon-900 shadow-soft">
          <Trophy className="h-3.5 w-3.5" strokeWidth={2.5} />
          Mejor precio
        </span>
      )}

      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-carbon-400">
            <span>#{rank}</span>
            {station.isOpenNow === true && (
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2 py-0.5 font-bold text-brand-700">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                Abierta ahora
              </span>
            )}
            {station.isOpenNow === false && (
              <span className="rounded-full bg-carbon-100 px-2 py-0.5 font-bold text-carbon-500">
                Cerrada ahora
              </span>
            )}
          </div>

          <h3 className="mt-1.5 flex items-center gap-1.5 truncate text-lg font-extrabold text-carbon-900">
            <Fuel className="h-4 w-4 shrink-0 text-brand-600" strokeWidth={2.5} />
            <span className="truncate">{station.brand}</span>
          </h3>

          <p className="mt-1.5 flex items-start gap-1.5 text-sm text-carbon-500">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-carbon-400" />
            <span className="truncate">{station.address}</span>
          </p>
          <p className="pl-5 text-sm text-carbon-400">
            {station.locality || station.municipality}, {station.province}
          </p>

          <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-carbon-400">
            {station.distanceKm !== null && (
              <span className="inline-flex items-center gap-1">
                <Navigation2 className="h-3.5 w-3.5" />A {station.distanceKm.toFixed(1)} km
              </span>
            )}
            {station.schedule && (
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {station.schedule}
              </span>
            )}
          </div>

          <p className="mt-2 text-xs font-semibold text-carbon-300">
            {formatUpdated(station.updatedAt)}
          </p>
        </div>

        <div className="text-right sm:pl-4">
          <p className="flex items-baseline justify-end gap-1 tabular-nums">
            <span
              className={`text-4xl font-black tracking-tight ${
                isCheapest ? "text-fuel-600" : "text-carbon-900"
              }`}
            >
              {station.price?.toFixed(3).replace(".", ",")}
            </span>
            <span className="text-sm font-bold text-carbon-400">€/L</span>
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-brand-800 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-900 active:scale-[0.98]"
        >
          <Navigation2 className="h-4 w-4" strokeWidth={2.5} />
          Cómo llegar
        </a>
        <a
          href={mapsViewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-carbon-900/10 px-4 py-2.5 text-sm font-bold text-carbon-700 transition hover:border-brand-300 hover:text-brand-700"
        >
          Ver gasolinera
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
}
