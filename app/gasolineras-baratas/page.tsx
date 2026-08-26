import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { CITY_LOCATIONS } from "@/lib/locations";

export const metadata: Metadata = {
  title: "Gasolineras baratas por ciudad | Gasolineras Baratas",
  description:
    "Encuentra la gasolinera más barata en las principales ciudades y municipios de España, con precios reales del Ministerio para la Transición Ecológica.",
  alternates: { canonical: "/gasolineras-baratas" },
};

export default function CitiesIndexPage() {
  const byProvince = CITY_LOCATIONS.reduce<Record<string, typeof CITY_LOCATIONS>>(
    (acc, city) => {
      acc[city.provinceName] = acc[city.provinceName] || [];
      acc[city.provinceName].push(city);
      return acc;
    },
    {}
  );

  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Gasolineras baratas" }]} />

        <h1 className="text-2xl font-black tracking-tight text-carbon-900 sm:text-3xl">
          Gasolineras baratas por ciudad
        </h1>
        <p className="mt-2 max-w-2xl text-carbon-500">
          Precios reales de combustible, actualizados varias veces al día, para las
          principales ciudades y municipios de España.
        </p>

        <div className="mt-10 space-y-10">
          {Object.entries(byProvince).map(([province, cities]) => (
            <div key={province}>
              <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-carbon-400">
                <MapPin className="h-4 w-4" />
                Provincia de {province}
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {cities.map((city) => (
                  <Link
                    key={city.slug}
                    href={`/gasolineras-baratas/${city.slug}`}
                    className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-700 shadow-soft ring-1 ring-carbon-900/5 transition hover:bg-brand-50"
                  >
                    {city.displayName}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
