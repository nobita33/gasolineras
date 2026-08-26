import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = { title: "Contacto" };

export default function ContactoPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <h1 className="text-3xl font-bold text-gray-900">Contacto</h1>
        <p className="mt-4 text-gray-600">
          ¿Tienes dudas, sugerencias o has detectado algún dato incorrecto? Escríbenos
          a{" "}
          <a href="mailto:hola@gasolinerasbaratas.es" className="font-semibold text-brand-700 hover:underline">
            hola@gasolinerasbaratas.es
          </a>{" "}
          y te responderemos lo antes posible.
        </p>
      </main>
      <Footer />
    </>
  );
}
