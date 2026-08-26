import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = { title: "Política de privacidad" };

export default function PrivacidadPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <h1 className="text-3xl font-bold text-gray-900">Política de privacidad</h1>
        <p className="mt-4 text-gray-600">
          Gasolineras Baratas no requiere registro ni cuenta de usuario para
          funcionar. El código postal que introduces se utiliza únicamente para
          consultar los precios de las gasolineras cercanas y no se almacena de
          forma permanente ni se comparte con terceros.
        </p>
        <p className="mt-4 text-gray-600">
          Si utilizas la opción &quot;Usar mi ubicación&quot;, tu navegador solicitará tu
          permiso explícito antes de compartir tus coordenadas GPS. Esa información
          se usa exclusivamente para la búsqueda puntual que realizas y no se
          guarda en nuestros servidores.
        </p>
        <p className="mt-4 text-gray-600">
          Para cualquier consulta sobre privacidad, contacta con nosotros en la
          página de contacto.
        </p>
      </main>
      <Footer />
    </>
  );
}
