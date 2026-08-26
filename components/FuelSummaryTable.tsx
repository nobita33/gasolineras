import { Fuel, Trophy } from "lucide-react";
import { FUEL_TYPES } from "@/lib/fuelTypes";
import { CityFuelSummaryItem } from "@/lib/search";
import { FuelId } from "@/lib/types";

interface FuelSummaryTableProps {
  summary: CityFuelSummaryItem[];
  activeFuel: FuelId;
  linkBuilder: (fuel: FuelId) => string;
}

export default function FuelSummaryTable({
  summary,
  activeFuel,
  linkBuilder,
}: FuelSummaryTableProps) {
  const validPrices = summary.filter((s) => s.cheapest !== null).map((s) => s.cheapest as number);
  const overallCheapest = validPrices.length > 0 ? Math.min(...validPrices) : null;

  return (
    <div className="overflow-hidden rounded-xl2 bg-white shadow-soft ring-1 ring-carbon-900/5">
      <div className="flex items-center gap-2 border-b border-carbon-900/5 bg-carbon-50 px-5 py-3">
        <Fuel className="h-4 w-4 text-brand-600" strokeWidth={2.5} />
        <h2 className="text-sm font-extrabold uppercase tracking-wide text-carbon-700">
          Combustible más barato ahora mismo
        </h2>
      </div>
      <ul className="divide-y divide-carbon-900/5">
        {summary.map((item) => {
          const isCheapestOverall =
            item.cheapest !== null && item.cheapest === overallCheapest;
          const isActive = item.fuel === activeFuel;
          return (
            <li key={item.fuel}>
              <a
                href={linkBuilder(item.fuel)}
                className={`flex items-center justify-between gap-4 px-5 py-3.5 transition hover:bg-carbon-50 ${
                  isActive ? "bg-brand-50" : ""
                }`}
              >
                <span className="flex items-center gap-2 font-semibold text-carbon-800">
                  {isCheapestOverall && (
                    <Trophy className="h-4 w-4 text-fuel-500" strokeWidth={2.5} />
                  )}
                  {FUEL_TYPES[item.fuel].label}
                </span>
                <span className="flex items-center gap-2">
                  {item.stationCount > 0 && (
                    <span className="text-xs text-carbon-400">
                      {item.stationCount} estación{item.stationCount !== 1 ? "es" : ""}
                    </span>
                  )}
                  <span
                    className={`text-lg font-black tabular-nums ${
                      isCheapestOverall ? "text-fuel-600" : "text-carbon-900"
                    }`}
                  >
                    {item.cheapest !== null
                      ? `${item.cheapest.toFixed(3).replace(".", ",")} €/L`
                      : "Sin datos"}
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
