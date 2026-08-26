import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Gasolineras Baratas | Encuentra la gasolina más barata cerca de ti",
    template: "%s | Gasolineras Baratas",
  },
  description:
    "Compara precios reales y actualizados de gasolineras en toda España. Introduce tu código postal y descubre en segundos dónde repostar al mejor precio.",
  keywords: [
    "gasolineras baratas",
    "gasolinera más barata",
    "gasolina barata",
    "precio gasolina",
    "precio diesel",
    "gasolineras cerca de mí",
    "gasolina cerca de mí",
  ],
  openGraph: {
    title: "Gasolineras Baratas | Encuentra la gasolina más barata cerca de ti",
    description:
      "Compara precios reales y actualizados de gasolineras en toda España por código postal.",
    url: SITE_URL,
    siteName: "Gasolineras Baratas",
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gasolineras Baratas",
    description:
      "Compara precios reales de gasolineras en toda España por código postal.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Asegura que la web se adapte correctamente a cualquier dispositivo
// (móvil, tablet, ordenador): ancho igual al del dispositivo, sin zoom
// forzado, pero permitiendo que el usuario haga zoom si lo necesita.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#16a34a",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
