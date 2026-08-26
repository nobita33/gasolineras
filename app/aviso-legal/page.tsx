import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = { title: "Aviso legal" };

export default function AvisoLegalPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <h1 className="text-3xl font-bold text-gray-900">Aviso legal</h1>
        <p className="mt-4 text-gray-600">
          Gasolineras Baratas es un servicio informativo e independiente que
          recopila y presenta datos públicos de precios de carburantes publicados
          por el Ministerio para la Transición Ecológica y el Reto Demográfico del
          Gobierno de España.
        </p>
        <p className="mt-4 text-gray-600">
          Los precios mostrados proceden de fuentes externas y pueden variar
          respecto al precio real en el surtidor en el momento de repostar.
          Recomendamos comprobar siempre el precio en la propia estación de
          servicio antes de repostar. Gasolineras Baratas no se hace responsable
          de posibles discrepancias entre los precios mostrados y los precios
          reales aplicados por las estaciones de servicio.
        </p>
        <p className="mt-4 text-gray-600">
          Esta web no está afiliada ni respaldada por el Ministerio para la
          Transición Ecológica y el Reto Demográfico.
        </p>
      </main>
      <Footer />
    </>
  );
}
