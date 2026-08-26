import Link from "next/link";
import { Fuel } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-carbon-900/5 bg-carbon-950 text-carbon-300">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <span className="flex items-center gap-2 text-base font-extrabold text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-800 text-fuel-400">
                <Fuel className="h-4 w-4" strokeWidth={2.5} />
              </span>
              Gasolineras Baratas
            </span>
            <p className="mt-3 text-sm text-carbon-400">
              Comparador de precios de carburantes en España, con datos oficiales del
              Ministerio para la Transición Ecológica.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Navegación</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/" className="transition hover:text-fuel-400">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/gasolineras-baratas" className="transition hover:text-fuel-400">
                  Ciudades
                </Link>
              </li>
              <li>
                <Link href="/guias" className="transition hover:text-fuel-400">
                  Guías
                </Link>
              </li>
              <li>
                <Link href="/#como-funciona" className="transition hover:text-fuel-400">
                  Cómo funciona
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="transition hover:text-fuel-400">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Legal</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/privacidad" className="transition hover:text-fuel-400">
                  Política de privacidad
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="transition hover:text-fuel-400">
                  Política de cookies
                </Link>
              </li>
              <li>
                <Link href="/aviso-legal" className="transition hover:text-fuel-400">
                  Aviso legal
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Fuente de datos</h3>
            <p className="mt-3 text-sm text-carbon-400">
              Ministerio para la Transición Ecológica y el Reto Demográfico (Geoportal
              de Hidrocarburos).
            </p>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6">
          <p className="text-xs leading-relaxed text-carbon-500">
            Los precios mostrados proceden de fuentes externas (Ministerio para la
            Transición Ecológica y el Reto Demográfico) y pueden variar respecto al
            precio real en surtidor. Comprueba siempre el precio en la estación antes
            de repostar. © {new Date().getFullYear()} Gasolineras Baratas.
          </p>
        </div>
      </div>
    </footer>
  );
}
