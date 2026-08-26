import dynamic from "next/dynamic";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SearchWidget from "@/components/SearchWidget";
import SavingsCalculator from "@/components/SavingsCalculator";
import { CITY_LOCATIONS } from "@/lib/locations";
import { ARTICLES } from "@/lib/articles";
import {
  MapPin,
  SlidersHorizontal,
  Trophy,
  Map as MapIcon,
  BarChart3,
  ShieldCheck,
  Clock,
  ChevronDown,
  ArrowRight,
  BookOpen,
} from "lucide-react";

const MapPreviewSpain = dynamic(() => import("@/components/MapPreviewSpain"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center rounded-xl bg-carbon-800 text-sm font-medium text-carbon-400">
      Cargando mapa…
    </div>
  ),
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Gasolineras Baratas",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Web",
  description:
    "Comparador de precios de gasolineras en España con datos oficiales del Ministerio para la Transición Ecológica.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
};

// Habilita el cuadro de búsqueda de sitio ("sitelinks search box") que
// Google puede mostrar bajo el resultado principal en búsquedas de marca.
const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Gasolineras Baratas",
  url: SITE_URL,
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/buscar?cp={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

const FAQ = [
  {
    q: "¿De dónde salen los precios?",
    a: "Directamente de la API oficial y pública del Ministerio para la Transición Ecológica y el Reto Demográfico. No usamos precios estimados ni inventados: son los que las propias gasolineras declaran al Gobierno.",
  },
  {
    q: "¿Cada cuánto se actualizan los precios?",
    a: "Las estaciones actualizan sus precios varias veces al día. Cada resultado muestra exactamente cuándo se actualizó por última vez, para que sepas si el dato es reciente.",
  },
  {
    q: "¿Necesito registrarme o instalar algo?",
    a: "No. Gasolineras Baratas funciona directamente desde el navegador, en el móvil o en el ordenador, sin cuentas ni descargas.",
  },
  {
    q: "¿Funciona en toda España?",
    a: "Sí. Busca por cualquier código postal español o usa tu ubicación actual para encontrar las gasolineras más baratas de tu zona.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Header />

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden bg-brand-950">
          <div className="road-strip" />
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "28px 28px",
            }}
          />
          <div className="relative mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 sm:py-24">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-fuel-300 ring-1 ring-white/10 sm:px-4 sm:text-sm">
              <ShieldCheck className="h-4 w-4" strokeWidth={2.5} />
              Precios oficiales del Ministerio, en tiempo real
            </span>

            <h1 className="mt-6 text-3xl font-black tracking-tight text-white sm:text-5xl">
              Encuentra la gasolina más{" "}
              <span className="text-fuel-400">barata</span> cerca de ti
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-base text-brand-100 sm:text-lg">
              Compara precios de combustible en tiempo real y descubre dónde repostar
              al mejor precio.
            </p>

            <div className="mx-auto mt-10 max-w-2xl text-left">
              <SearchWidget anchorId="buscador" />
            </div>

            <p className="mt-6 text-sm text-brand-300">
              Búsquedas rápidas:{" "}
              <a href="/buscar?cp=11300&fuel=gasolina95" className="font-bold text-fuel-400 hover:underline">
                11300
              </a>
              {" · "}
              <a href="/buscar?cp=28001&fuel=gasolina95" className="font-bold text-fuel-400 hover:underline">
                28001
              </a>
              {" · "}
              <a href="/buscar?cp=41001&fuel=gasolina95" className="font-bold text-fuel-400 hover:underline">
                41001
              </a>
            </p>
          </div>
        </section>

        {/* COMO FUNCIONA */}
        <section id="como-funciona" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-600">
              Así de fácil
            </span>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-carbon-900 sm:text-3xl">
              ¿Cómo funciona?
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {[
              {
                icon: <MapPin className="h-6 w-6" strokeWidth={2.25} />,
                title: "1. Introduce tu código postal",
                desc: "O deja que usemos tu ubicación actual para localizarte al instante.",
              },
              {
                icon: <SlidersHorizontal className="h-6 w-6" strokeWidth={2.25} />,
                title: "2. Comparamos precios",
                desc: "Consultamos en directo los precios oficiales de todas las gasolineras de tu zona.",
              },
              {
                icon: <Trophy className="h-6 w-6" strokeWidth={2.25} />,
                title: "3. Encuentra la más barata",
                desc: "Verás los resultados ordenados de menor a mayor precio, con la mejor destacada.",
              },
            ].map((step) => (
              <div
                key={step.title}
                className="rounded-xl2 bg-white p-6 text-center shadow-soft ring-1 ring-carbon-900/5 transition hover:-translate-y-0.5 hover:shadow-softer"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl2 bg-brand-800 text-fuel-400">
                  {step.icon}
                </span>
                <h3 className="mt-4 font-extrabold text-carbon-900">{step.title}</h3>
                <p className="mt-2 text-sm text-carbon-500">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FUNCIONALIDAD: MAPA + COMPARACIÓN */}
        <section id="mapa" className="scroll-mt-24 bg-carbon-950 py-16 text-white sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-fuel-400">
                  Mapa interactivo
                </span>
                <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
                  Visualiza todas las gasolineras de tu zona, con su precio
                </h2>
                <p className="mt-3 text-carbon-300">
                  Cada resultado se sitúa en un mapa interactivo con el precio sobre
                  cada marcador, para que compares de un vistazo qué gasolinera te
                  queda de camino y cuál te sale más a cuenta.
                </p>
                <ul className="mt-6 space-y-3 text-sm">
                  <li className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-fuel-400">
                      <MapIcon className="h-4 w-4" />
                    </span>
                    Precio visible directamente sobre cada marcador
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-fuel-400">
                      <BarChart3 className="h-4 w-4" />
                    </span>
                    Filtra por radio, marca y horario de apertura
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-fuel-400">
                      <Clock className="h-4 w-4" />
                    </span>
                    Siempre con la hora exacta de la última actualización
                  </li>
                </ul>
              </div>

              <div className="relative rounded-xl2 bg-carbon-900 p-6 ring-1 ring-white/10">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wide text-carbon-400">
                  <span>Mapa en directo</span>
                  <span className="flex items-center gap-1 text-brand-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
                    Interactivo
                  </span>
                </div>
                <div className="mt-4 h-56 overflow-hidden rounded-xl">
                  <MapPreviewSpain />
                </div>
                <p className="mt-3 text-center text-xs text-carbon-400">
                  Prueba a moverlo — los precios reales aparecen al buscar tu código
                  postal.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CIUDADES DESTACADAS: enlazado interno hacia las páginas SEO de ciudad */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-600">
              Precios por ciudad
            </span>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-carbon-900 sm:text-3xl">
              Gasolineras baratas en tu ciudad
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-carbon-500">
              Consulta la gasolinera más barata ahora mismo en las principales ciudades
              de España.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {CITY_LOCATIONS.filter((c) => c.kind === "capital").map((city) => (
              <Link
                key={city.slug}
                href={`/gasolineras-baratas/${city.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-700 shadow-soft ring-1 ring-carbon-900/5 transition hover:bg-brand-50"
              >
                <MapPin className="h-3.5 w-3.5" />
                {city.displayName}
              </Link>
            ))}
          </div>
          <div className="mt-4 text-center">
            <Link
              href="/gasolineras-baratas"
              className="inline-flex items-center gap-1 text-sm font-bold text-brand-700 hover:text-brand-800"
            >
              Ver todas las ciudades
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        {/* AHORRO */}
        <section id="ahorro" className="scroll-mt-24 py-16 sm:py-20">
          <div className="mx-auto max-w-xl px-4 sm:px-6">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-600">
                Ahorro real
              </span>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-carbon-900 sm:text-3xl">
                ¿Cuánto puedes ahorrar?
              </h2>
              <p className="mt-2 text-carbon-500">
                Compara dos precios y descubre cuánto puedes ahorrar en cada repostaje.
              </p>
            </div>
            <div className="mt-10">
              <SavingsCalculator />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-carbon-50 py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-600">
                Dudas frecuentes
              </span>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-carbon-900 sm:text-3xl">
                Preguntas frecuentes
              </h2>
            </div>

            <div className="mt-8 space-y-3">
              {FAQ.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-xl2 bg-white p-5 shadow-soft ring-1 ring-carbon-900/5 open:ring-brand-200"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-carbon-900">
                    {item.q}
                    <ChevronDown className="h-5 w-5 shrink-0 text-carbon-400 transition group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-carbon-500">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* GUÍAS: enlazado interno hacia contenido editorial */}
        <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-600">
              Aprende más
            </span>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-carbon-900 sm:text-3xl">
              Guías sobre gasolina y ahorro
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {ARTICLES.slice(0, 3).map((article) => (
              <Link
                key={article.slug}
                href={`/guias/${article.slug}`}
                className="group rounded-xl2 bg-white p-5 shadow-soft ring-1 ring-carbon-900/5 transition hover:-translate-y-0.5 hover:shadow-softer"
              >
                <BookOpen className="h-5 w-5 text-brand-600" strokeWidth={2.25} />
                <h3 className="mt-3 font-extrabold text-carbon-900 group-hover:text-brand-700">
                  {article.title}
                </h3>
                <p className="mt-2 text-sm text-carbon-500">{article.description}</p>
              </Link>
            ))}
          </div>
          <div className="mt-6 text-center">
            <Link
              href="/guias"
              className="inline-flex items-center gap-1 text-sm font-bold text-brand-700 hover:text-brand-800"
            >
              Ver todas las guías
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        {/* CTA final */}
        <section className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-20">
          <h2 className="text-2xl font-black tracking-tight text-carbon-900 sm:text-3xl">
            ¿Dónde está la gasolina más barata cerca de ti ahora mismo?
          </h2>
          <p className="mt-3 text-carbon-500">
            Solo te lleva unos segundos averiguarlo.
          </p>
          <div className="mx-auto mt-8 max-w-2xl text-left">
            <SearchWidget size="compact" />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
