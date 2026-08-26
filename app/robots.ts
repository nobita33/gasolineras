import { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

// Nota técnica importante: /buscar se mantiene RASTREABLE aquí a propósito
// (no se bloquea con Disallow). Esa página ya lleva su propia etiqueta
// `robots: { index: false, follow: true }` (ver app/buscar/page.tsx).
// Bloquearla también en robots.txt sería contraproducente: impediría a
// Google rastrear la página y por tanto ver la etiqueta `noindex` y seguir
// sus enlaces internos, pudiendo dejarla en un estado peor ("indexada sin
// rastrear"). Solo se bloquean aquí rutas que de verdad no queremos que
// Google visite en absoluto.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
