import { MetadataRoute } from "next";
import { CITY_LOCATIONS } from "@/lib/locations";
import { ARTICLES } from "@/lib/articles";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

// Códigos postales pre-renderizados como páginas propias (ver
// app/gasolineras/[cp]/page.tsx). Solo se incluyen en el sitemap las URLs
// canónicas e indexables: NUNCA /buscar con parámetros de búsqueda,
// filtros o combinaciones de radio/combustible.
const FEATURED_POSTAL_CODES = ["11300", "11201", "28001", "08001", "41001", "29001"];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/gasolineras-baratas`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/guias`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${SITE_URL}/aviso-legal`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/privacidad`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/cookies`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/contacto`, changeFrequency: "yearly", priority: 0.3 },
  ];

  const cityPages: MetadataRoute.Sitemap = CITY_LOCATIONS.map((city) => ({
    url: `${SITE_URL}/gasolineras-baratas/${city.slug}`,
    changeFrequency: "hourly",
    priority: city.kind === "capital" ? 0.9 : 0.7,
  }));

  const postalCodePages: MetadataRoute.Sitemap = FEATURED_POSTAL_CODES.map((cp) => ({
    url: `${SITE_URL}/gasolineras/${cp}`,
    changeFrequency: "hourly",
    priority: 0.7,
  }));

  const articlePages: MetadataRoute.Sitemap = ARTICLES.map((article) => ({
    url: `${SITE_URL}/guias/${article.slug}`,
    lastModified: article.updated,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [...staticPages, ...cityPages, ...postalCodePages, ...articlePages];
}
