import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = { title: "Política de cookies" };

export default function CookiesPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <h1 className="text-3xl font-bold text-gray-900">Política de cookies</h1>
        <p className="mt-4 text-gray-600">
          Gasolineras Baratas no utiliza cookies de seguimiento ni publicidad. La
          aplicación funciona sin necesidad de almacenar cookies propias más allá
          de las estrictamente técnicas que pueda requerir el navegador para su
          correcto funcionamiento.
        </p>
      </main>
      <Footer />
    </>
  );
}
