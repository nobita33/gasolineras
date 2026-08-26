import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { ARTICLES } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Guías sobre gasolina y ahorro en combustible",
  description:
    "Guías prácticas y explicadas con detalle: cómo ahorrar al repostar, gasolina 95 vs 98, evolución del precio de la gasolina en España y más.",
  alternates: { canonical: "/guias" },
};

export default function GuidesIndexPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Guías" }]} />

        <h1 className="text-2xl font-black tracking-tight text-carbon-900 sm:text-3xl">
          Guías sobre gasolina y ahorro en combustible
        </h1>
        <p className="mt-2 max-w-2xl text-carbon-500">
          Contenido práctico para entender el precio de la gasolina y ahorrar de verdad
          en cada repostaje.
        </p>

        <div className="mt-10 space-y-4">
          {ARTICLES.map((article) => (
            <Link
              key={article.slug}
              href={`/guias/${article.slug}`}
              className="group block rounded-xl2 bg-white p-6 shadow-soft ring-1 ring-carbon-900/5 transition hover:-translate-y-0.5 hover:shadow-softer"
            >
              <h2 className="text-lg font-extrabold text-carbon-900 group-hover:text-brand-700">
                {article.title}
              </h2>
              <p className="mt-2 text-sm text-carbon-500">{article.description}</p>
              <div className="mt-3 flex items-center justify-between text-xs font-semibold text-carbon-400">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  {article.readingMinutes} min de lectura
                </span>
                <span className="inline-flex items-center gap-1 text-brand-700">
                  Leer guía
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
