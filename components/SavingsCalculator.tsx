"use client";

import { useMemo, useState } from "react";
import { Fuel, PiggyBank, Gauge } from "lucide-react";

export default function SavingsCalculator() {
  const [priceA, setPriceA] = useState("1,459");
  const [priceB, setPriceB] = useState("1,589");
  const [liters, setLiters] = useState(50);

  const { a, b, savings, cost } = useMemo(() => {
    const parse = (v: string) => {
      const n = parseFloat(v.replace(",", "."));
      return Number.isFinite(n) ? n : 0;
    };
    const a = parse(priceA);
    const b = parse(priceB);
    const diff = Math.abs(a - b);
    return {
      a,
      b,
      savings: diff * liters,
      cost: Math.min(a, b) * liters,
    };
  }, [priceA, priceB, liters]);

  return (
    <div className="overflow-hidden rounded-xl2 bg-white shadow-softer ring-1 ring-carbon-900/5">
      <div className="flex items-center gap-3 bg-brand-900 px-6 py-5 text-white sm:px-8">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
          <PiggyBank className="h-5 w-5" strokeWidth={2.25} />
        </span>
        <div>
          <h3 className="text-lg font-extrabold">¿Cuánto puedes ahorrar?</h3>
          <p className="text-sm text-brand-200">
            Compara dos precios y calcula tu ahorro real.
          </p>
        </div>
      </div>

      <div className="p-6 sm:p-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-carbon-400">
              <Fuel className="h-3.5 w-3.5 text-brand-600" />
              Precio gasolinera A
            </label>
            <div className="mt-1.5 flex items-center rounded-xl border border-carbon-900/10 px-4 py-2.5 focus-within:ring-2 focus-within:ring-brand-500">
              <input
                type="text"
                value={priceA}
                onChange={(e) => setPriceA(e.target.value)}
                className="w-full bg-transparent text-base font-semibold text-carbon-900 focus:outline-none"
              />
              <span className="text-sm font-bold text-carbon-400">€/L</span>
            </div>
          </div>
          <div>
            <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-carbon-400">
              <Fuel className="h-3.5 w-3.5 text-fuel-500" />
              Precio gasolinera B
            </label>
            <div className="mt-1.5 flex items-center rounded-xl border border-carbon-900/10 px-4 py-2.5 focus-within:ring-2 focus-within:ring-brand-500">
              <input
                type="text"
                value={priceB}
                onChange={(e) => setPriceB(e.target.value)}
                className="w-full bg-transparent text-base font-semibold text-carbon-900 focus:outline-none"
              />
              <span className="text-sm font-bold text-carbon-400">€/L</span>
            </div>
          </div>
        </div>

        <div className="mt-5">
          <label className="flex items-center justify-between text-xs font-bold uppercase tracking-wide text-carbon-400">
            <span className="flex items-center gap-1.5">
              <Gauge className="h-3.5 w-3.5" />
              ¿Cuánto vas a repostar?
            </span>
            <span className="text-sm font-extrabold normal-case text-brand-700">
              {liters} L
            </span>
          </label>
          <input
            type="range"
            min={5}
            max={90}
            step={5}
            value={liters}
            onChange={(e) => setLiters(parseInt(e.target.value, 10))}
            className="mt-2 w-full accent-brand-700"
          />
        </div>

        <div className="mt-6 rounded-xl2 bg-gradient-to-br from-fuel-50 to-brand-50 p-5 text-center ring-1 ring-fuel-200">
          <p className="text-xs font-bold uppercase tracking-wide text-brand-800">
            💰 Ahorro potencial eligiendo la más barata
          </p>
          <p className="mt-1 text-4xl font-black tracking-tight text-brand-800">
            {savings.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €
          </p>
          <p className="mt-1 text-xs font-semibold text-carbon-500">
            Pagarías {cost.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} € en lugar
            de {(Math.max(a, b) * liters).toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €
          </p>
        </div>
      </div>
    </div>
  );
}
