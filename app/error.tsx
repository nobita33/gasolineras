"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <>
      <Header />
      <main className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center sm:px-6">
        <span className="flex h-14 w-14 items-center justify-center rounded-xl2 bg-fuel-50 text-fuel-600">
          <AlertTriangle className="h-7 w-7" strokeWidth={2.25} />
        </span>
        <h1 className="mt-4 text-2xl font-extrabold text-carbon-900">
          Algo ha salido mal
        </h1>
        <p className="mt-2 text-carbon-500">
          Ha ocurrido un error inesperado. Puedes intentarlo de nuevo.
        </p>
        <button
          onClick={reset}
          className="mt-6 rounded-xl bg-brand-800 px-6 py-3 font-bold text-white transition hover:bg-brand-900"
        >
          Reintentar
        </button>
      </main>
      <Footer />
    </>
  );
}
