import Link from "next/link";
import { Compass } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center sm:px-6">
        <span className="flex h-14 w-14 items-center justify-center rounded-xl2 bg-brand-50 text-brand-700">
          <Compass className="h-7 w-7" strokeWidth={2.25} />
        </span>
        <h1 className="mt-4 text-2xl font-extrabold text-carbon-900">
          Página no encontrada
        </h1>
        <p className="mt-2 text-carbon-500">
          Puede que el enlace esté roto o la página se haya movido.
        </p>
        <Link
          href="/"
          className="mt-6 rounded-xl bg-brand-800 px-6 py-3 font-bold text-white transition hover:bg-brand-900"
        >
          Volver al inicio
        </Link>
      </main>
      <Footer />
    </>
  );
}
