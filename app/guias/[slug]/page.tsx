import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { ARTICLES, getArticleBySlug } from "@/lib/articles";
import { getCityBySlug } from "@/lib/locations";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

interface ArticlePageProps {
  params: { slug: string };
}

export function generateMetadata({ params }: ArticlePageProps): Metadata {
  const article = getArticleBySlug(params.slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/guias/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.description,
      url: `${SITE_URL}/guias/${article.slug}`,
      type: "article",
    },
  };
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const article = getArticleBySlug(params.slug);
  if (!article) notFound();

  const relatedCities = article.relatedCitySlugs
    .map((s) => getCityBySlug(s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    dateModified: article.updated,
    datePublished: article.updated,
    url: `${SITE_URL}/guias/${article.slug}`,
    author: { "@type": "Organization", name: "Gasolineras Baratas" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <Breadcrumbs
          items={[
            { label: "Inicio", href: "/" },
            { label: "Guías", href: "/guias" },
            { label: article.title },
          ]}
        />

        <h1 className="text-2xl font-black tracking-tight text-carbon-900 sm:text-3xl">
          {article.title}
        </h1>
        <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-carbon-400">
          <Clock className="h-3.5 w-3.5" />
          {article.readingMinutes} min de lectura · Actualizado el{" "}
          {new Date(article.updated).toLocaleDateString("es-ES", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </div>

        <article className="prose-content mt-8 space-y-4">
          {article.blocks.map((block, idx) => {
            if (block.type === "h2") {
              return (
                <h2 key={idx} className="pt-2 text-xl font-extrabold text-carbon-900">
                  {block.text}
                </h2>
              );
            }
            if (block.type === "h3") {
              return (
                <h3 key={idx} className="pt-1 text-lg font-bold text-carbon-900">
                  {block.text}
                </h3>
              );
            }
            if (block.type === "ul") {
              return (
                <ul key={idx} className="list-disc space-y-1.5 pl-5 text-carbon-600">
                  {block.items?.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={idx} className="leading-relaxed text-carbon-600">
                {block.text}
              </p>
            );
          })}
        </article>

        {relatedCities.length > 0 && (
          <div className="mt-10 rounded-xl2 bg-brand-50 p-6 ring-1 ring-brand-100">
            <h2 className="font-extrabold text-brand-900">
              Compara precios reales ahora mismo
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {relatedCities.map((city) => (
                <Link
                  key={city.slug}
                  href={`/gasolineras-baratas/${city.slug}`}
                  className="inline-flex items-center gap-1 rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-700 shadow-soft transition hover:bg-brand-100"
                >
                  Gasolineras en {city.displayName}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ))}
              <Link
                href="/buscar"
                className="inline-flex items-center gap-1 rounded-full bg-brand-800 px-4 py-2 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-900"
              >
                Buscar por mi código postal
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
