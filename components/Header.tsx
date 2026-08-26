"use client";

import { useState } from "react";
import Link from "next/link";
import { Fuel, Menu, X, MapPinned, TrendingDown } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/gasolineras-baratas", label: "Ciudades" },
  { href: "/guias", label: "Guías" },
  { href: "/#como-funciona", label: "Cómo funciona" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-carbon-900/5 bg-white/90 backdrop-blur-md">
      <div className="road-strip opacity-70" />
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl2 bg-brand-800 text-fuel-400 shadow-glow">
            <Fuel className="h-5 w-5" strokeWidth={2.25} />
          </span>
          <span className="text-base font-extrabold leading-tight tracking-tight text-carbon-900 sm:text-lg">
            Gasolineras <span className="text-brand-700">Baratas</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-semibold text-carbon-600 md:flex">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-brand-700">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/#buscador"
            className="inline-flex items-center gap-1.5 rounded-xl bg-fuel-400 px-4 py-2 text-sm font-bold text-carbon-900 shadow-soft transition hover:bg-fuel-300 active:scale-[0.98]"
          >
            <MapPinned className="h-4 w-4" strokeWidth={2.5} />
            Buscar ahora
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-xl text-carbon-700 transition hover:bg-carbon-100 md:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-carbon-900/5 bg-white px-4 py-3 md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-carbon-700 transition hover:bg-brand-50 hover:text-brand-800"
                >
                  <TrendingDown className="h-4 w-4 text-brand-600" strokeWidth={2.5} />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
