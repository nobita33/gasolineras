// -----------------------------------------------------------------------------
// Contenido editorial (guías) para /guias. Se define aquí como datos
// estructurados en vez de Markdown/MDX para evitar dependencias adicionales
// de build y mantener el contenido fácil de revisar y versionar junto con
// el resto del código.
//
// Cada artículo es contenido original pensado para responder de verdad a
// la intención de búsqueda del título (no relleno genérico), y enlaza a
// las páginas funcionales de la app (ciudades, buscador) donde tiene
// sentido, en lugar de repetir cifras que cambian a diario: esas se
// consultan siempre en vivo en /buscar y en las páginas de ciudad.
// -----------------------------------------------------------------------------

export interface ArticleBlock {
  type: "p" | "h2" | "h3" | "ul";
  text?: string;
  items?: string[];
}

export interface Article {
  slug: string;
  title: string;
  description: string;
  updated: string; // "2026-08-01"
  readingMinutes: number;
  blocks: ArticleBlock[];
  relatedCitySlugs: string[];
}

export const ARTICLES: Article[] = [
  {
    slug: "como-ahorrar-dinero-al-repostar",
    title: "Cómo ahorrar dinero al repostar: guía práctica",
    description:
      "Trucos reales y contrastados para pagar menos cada vez que repostas: cuándo comparar, qué mirar además del precio por litro y errores habituales que salen caros.",
    updated: "2026-08-01",
    readingMinutes: 6,
    relatedCitySlugs: ["madrid", "barcelona", "sevilla"],
    blocks: [
      {
        type: "p",
        text: "El precio del combustible varía a diario y, dentro de una misma ciudad, puede haber diferencias de más de 10 céntimos por litro entre la gasolinera más cara y la más barata. En un depósito de 50 litros, eso son 5 € de diferencia solo por elegir bien dónde repostar, sin cambiar de coche ni de forma de conducir.",
      },
      { type: "h2", text: "1. Compara antes de salir, no cuando ya tienes la reserva puesta" },
      {
        type: "p",
        text: "El error más común es buscar gasolinera cuando el depósito ya está casi vacío: en ese momento repostarás en la primera que encuentres, normalmente no la más barata. Comparar con un par de días de margen te da libertad para elegir la mejor opción de tu zona habitual (trayecto a casa, al trabajo) en vez de decidir con prisa.",
      },
      { type: "h2", text: "2. No te fijes solo en el precio: la desviación también cuenta" },
      {
        type: "p",
        text: "Si una gasolinera está 5 céntimos más barata pero tienes que desviarte 8 km de ida y vuelta, probablemente compenses ese ahorro con el combustible extra del desvío. Como referencia rápida: un coche que consume 6 l/100 km gasta unos 0,48 € en gasolina 95 por cada 8 km adicionales (a 1,45 €/L). Si el ahorro por litro no supera claramente ese coste, no merece la pena el desvío.",
      },
      { type: "h2", text: "3. Repostar por la mañana no cambia el precio, pero sí puede evitarte colas" },
      {
        type: "p",
        text: "Existe la creencia popular de que el combustible 'pesa más' o es más barato por la mañana debido a la temperatura. En la práctica, el efecto de la temperatura sobre la densidad del combustible es mínimo y no supone un ahorro apreciable para un conductor particular. Lo que sí es real es que el precio de cada estación cambia según su propia política comercial, no según la hora del día de forma generalizada.",
      },
      { type: "h2", text: "4. Vigila las gasolineras de autoservicio y sin marca" },
      {
        type: "p",
        text: "Las estaciones de bajo coste (sin personal, marca blanca, dentro de un supermercado o polígono industrial) suelen tener precios más bajos que las de las grandes petroleras porque asumen menos costes de estructura. La calidad del combustible cumple la misma normativa europea, así que no hay motivo técnico para desconfiar de ellas por sistema.",
      },
      { type: "h2", text: "5. Usa un comparador con datos oficiales, no estimaciones" },
      {
        type: "p",
        text: "El precio de cada gasolinera en España se declara obligatoriamente al Ministerio para la Transición Ecológica varias veces al día. Un comparador que use esos datos oficiales (en vez de precios aproximados o desactualizados) te evita el chasco de llegar a una estación y encontrar un precio distinto al anunciado.",
      },
      {
        type: "p",
        text: "Puedes comprobar en segundos cuál es la gasolinera más barata cerca de ti en nuestro buscador, con precios actualizados y ordenados de menor a mayor.",
      },
    ],
  },
  {
    slug: "cuando-es-mas-barata-la-gasolina",
    title: "¿Cuándo es más barata la gasolina? Lo que dicen los datos",
    description:
      "Analizamos qué influye realmente en que el precio de la gasolina suba o baje: cotización del petróleo, impuestos, tipo de cambio del dólar y competencia local.",
    updated: "2026-08-01",
    readingMinutes: 5,
    relatedCitySlugs: ["madrid", "malaga", "valencia"],
    blocks: [
      {
        type: "p",
        text: "El precio de la gasolina en España no lo fija un único organismo de un día para otro: es el resultado de varios factores que se combinan, y solo alguno de ellos tiene que ver con el momento del año o del mes.",
      },
      { type: "h2", text: "El precio del petróleo (Brent) marca la tendencia de fondo" },
      {
        type: "p",
        text: "Alrededor de la mitad del precio final de la gasolina en surtidor corresponde al coste de la materia prima (petróleo Brent) y su refino. Cuando el barril sube en los mercados internacionales, los precios en España suelen subir con un desfase de una a tres semanas, porque las petroleras van renovando sus reservas y contratos de forma escalonada.",
      },
      { type: "h2", text: "El tipo de cambio euro/dólar" },
      {
        type: "p",
        text: "El petróleo se cotiza en dólares. Aunque el precio del barril se mantenga estable, un euro más débil frente al dólar encarece el combustible en España, y viceversa. Es un factor que pasa desapercibido pero que explica subidas o bajadas que no coinciden con lo que se lee sobre el precio del crudo.",
      },
      { type: "h2", text: "Impuestos: una parte fija del precio" },
      {
        type: "p",
        text: "Cerca de la mitad de lo que pagas en el surtidor son impuestos (Impuesto Especial de Hidrocarburos e IVA). Esa parte no varía día a día, pero sí puede cambiar con decisiones presupuestarias del Gobierno, que se anuncian con antelación.",
      },
      { type: "h2", text: "La competencia local, lo único que sí puedes aprovechar tú" },
      {
        type: "p",
        text: "Aquí es donde entra en juego el ahorro real que puedes controlar: dentro de una misma ciudad, la competencia entre gasolineras cercanas hace que unas bajen precio para ganar clientes mientras otras se mantienen altas. Esa diferencia de precio local, que puede superar los 10 céntimos por litro, es la que merece la pena comparar antes de repostar — no esperar a un 'mejor mes' que no existe de forma predecible.",
      },
      {
        type: "p",
        text: "Consulta la comparativa de precios actualizada en tu ciudad en nuestras páginas de gasolineras por localidad.",
      },
    ],
  },
  {
    slug: "gasolina-95-vs-98",
    title: "Gasolina 95 vs 98: diferencias reales y cuándo compensa cada una",
    description:
      "Explicamos la diferencia técnica entre la gasolina 95 y la 98 (octanaje), en qué coches nota realmente el rendimiento y si compensa pagar el sobrecoste habitual.",
    updated: "2026-08-01",
    readingMinutes: 5,
    relatedCitySlugs: ["madrid", "barcelona"],
    blocks: [
      {
        type: "p",
        text: "La diferencia entre la gasolina 95 y la 98 no es de 'calidad' en un sentido general, sino de octanaje: un número que mide la resistencia del combustible a la autoignición dentro del motor.",
      },
      { type: "h2", text: "¿Qué es el octanaje y por qué importa?" },
      {
        type: "p",
        text: "Un combustible con mayor octanaje resiste mejor la compresión antes de inflamarse, lo que reduce el riesgo de 'picado de biela' (detonación descontrolada) en motores de alta compresión o turboalimentados. La gasolina 98 suele incluir además aditivos detergentes adicionales que ayudan a mantener limpios los inyectores.",
      },
      { type: "h2", text: "¿En qué coches se nota la diferencia?" },
      {
        type: "ul",
        items: [
          "Motores de alta relación de compresión o turboalimentados, diseñados por el fabricante para sacar partido a un octanaje mayor.",
          "Vehículos de gama alta o deportivos, donde el manual del fabricante suele recomendar (o exigir) 98 octanos.",
          "Motores con muchos kilómetros y cierta acumulación de carbonilla, donde el efecto detergente adicional puede notarse en el funcionamiento.",
        ],
      },
      { type: "h2", text: "¿Y en un coche normal, de gasolina 95 de serie?" },
      {
        type: "p",
        text: "Si el fabricante especifica gasolina 95 sin más, el motor está diseñado para funcionar de forma óptima con ese octanaje. Usar 98 no suele traducirse en una mejora de potencia o consumo perceptible en el día a día, y el sobrecoste (habitualmente varios céntimos por litro) rara vez se amortiza con el ligero posible ahorro de consumo.",
      },
      { type: "h2", text: "Entonces, ¿cuál elegir?" },
      {
        type: "p",
        text: "La recomendación más fiable es la que aparece en el manual de tu vehículo o en el tapón del depósito. Si el fabricante pide 98, usar 95 de forma habitual sí puede perjudicar al motor a largo plazo. Si pide 95, pasar a 98 es una decisión de mantenimiento o preferencia personal, no una necesidad técnica.",
      },
      {
        type: "p",
        text: "Sea cual sea la que necesites, compara precios de gasolina 95 o 98 en tu zona antes de repostar: la diferencia entre gasolineras cercanas suele ser mayor que la que aporta cambiar de tipo de combustible.",
      },
    ],
  },
  {
    slug: "como-encontrar-la-gasolinera-mas-barata",
    title: "Cómo encontrar la gasolinera más barata cerca de ti, paso a paso",
    description:
      "Método sencillo para localizar la gasolinera más barata de tu zona en menos de un minuto, usando datos oficiales en vez de suposiciones.",
    updated: "2026-08-01",
    readingMinutes: 4,
    relatedCitySlugs: ["cadiz", "algeciras", "la-linea-de-la-concepcion"],
    blocks: [
      {
        type: "p",
        text: "No hace falta memorizar qué gasolinera de tu barrio suele ser más barata: esa información cambia con el tiempo según la competencia local. El método fiable es consultar datos actualizados justo antes de repostar.",
      },
      { type: "h2", text: "Paso 1: identifica tu zona de búsqueda" },
      {
        type: "p",
        text: "Puedes usar tu código postal si buscas desde casa o el trabajo, o compartir tu ubicación actual si estás de viaje o no recuerdas el código postal exacto de la zona.",
      },
      { type: "h2", text: "Paso 2: elige el combustible correcto" },
      {
        type: "p",
        text: "Gasolina 95, 98, diésel, GLP o GNC tienen mercados de precios distintos: la gasolinera más barata en gasolina 95 no tiene por qué ser la más barata en diésel. Asegúrate de comparar el combustible que realmente usa tu vehículo.",
      },
      { type: "h2", text: "Paso 3: ajusta el radio de búsqueda" },
      {
        type: "p",
        text: "Un radio de 1-5 km es suficiente si te mueves a pie o en trayectos cortos urbanos; 10-20 km tiene más sentido si vas a hacer un trayecto largo y puedes desviarte un poco sin que suponga un rodeo real.",
      },
      { type: "h2", text: "Paso 4: comprueba cuándo se actualizó el precio" },
      {
        type: "p",
        text: "Los precios pueden cambiar varias veces al día. Un buen comparador siempre muestra la fecha y hora de la última actualización, para que sepas si el dato es de hace un minuto o de ayer.",
      },
      {
        type: "p",
        text: "Puedes aplicar estos cuatro pasos directamente en nuestro buscador de gasolineras baratas, con datos oficiales del Ministerio para la Transición Ecológica.",
      },
    ],
  },
  {
    slug: "evolucion-precio-gasolina-espana",
    title: "Cómo ha evolucionado el precio de la gasolina en España",
    description:
      "Un repaso a los grandes factores que han movido el precio de la gasolina en España en los últimos años: crisis energéticas, impuestos y comparación con Europa.",
    updated: "2026-08-01",
    readingMinutes: 6,
    relatedCitySlugs: ["madrid", "barcelona", "valencia"],
    blocks: [
      {
        type: "p",
        text: "El precio de la gasolina en España ha vivido episodios de fuerte volatilidad en la última década, casi siempre ligados a acontecimientos que afectaron al mercado internacional del petróleo más que a decisiones puramente nacionales.",
      },
      { type: "h2", text: "La pandemia (2020): mínimos históricos" },
      {
        type: "p",
        text: "La caída drástica de la movilidad en 2020 hundió la demanda mundial de petróleo, y el precio del Brent llegó a cotizar en mínimos que no se veían en años. Repostar en España durante esos meses fue significativamente más barato que en los años anteriores.",
      },
      { type: "h2", text: "La invasión de Ucrania (2022): máximos históricos" },
      {
        type: "p",
        text: "La guerra en Ucrania y las tensiones sobre el suministro de gas y petróleo dispararon los precios de la energía en toda Europa. En 2022 la gasolina y el diésel en España alcanzaron precios máximos históricos, lo que llevó al Gobierno a aprobar bonificaciones temporales por litro para aliviar el impacto en los conductores.",
      },
      { type: "h2", text: "El papel de los impuestos en la estabilidad a largo plazo" },
      {
        type: "p",
        text: "Aunque el precio antes de impuestos fluctúa con el mercado internacional, la carga fiscal (Impuesto Especial de Hidrocarburos + IVA) actúa como un suelo relativamente estable del precio final, lo que explica por qué la gasolina en España rara vez baja de un determinado umbral incluso cuando el petróleo cae con fuerza.",
      },
      { type: "h2", text: "España frente a la media europea" },
      {
        type: "p",
        text: "De forma recurrente, España se sitúa entre los países de la Unión Europea con precios de carburante más bajos, principalmente por tener una fiscalidad sobre hidrocarburos inferior a la de países como Países Bajos, Finlandia o Italia. Esto no significa que el precio sea bajo en términos absolutos, sino relativamente más contenido dentro del contexto europeo.",
      },
      {
        type: "p",
        text: "Para el día a día, más que la evolución histórica, lo que importa es el precio de hoy en tu zona: consúltalo actualizado en nuestro buscador de gasolineras.",
      },
    ],
  },
  {
    slug: "gasolineras-mas-baratas-de-espana",
    title: "Gasolineras más baratas de España: cómo se distribuyen por zonas",
    description:
      "Por qué el precio medio de la gasolina varía entre comunidades autónomas y qué tipo de zonas suelen tener los precios más competitivos.",
    updated: "2026-08-01",
    readingMinutes: 5,
    relatedCitySlugs: ["madrid", "sevilla", "cadiz", "malaga"],
    blocks: [
      {
        type: "p",
        text: "El precio medio del combustible no es idéntico en toda España: varía por comunidad autónoma (por tramos autonómicos del impuesto y por nivel de competencia) y, dentro de cada ciudad, por la densidad de gasolineras y su cercanía a grandes vías.",
      },
      { type: "h2", text: "Comunidades con impuestos autonómicos diferenciados" },
      {
        type: "p",
        text: "Aunque la mayor parte de la fiscalidad de los carburantes es estatal, algunas comunidades autónomas han aplicado o eliminado tramos autonómicos adicionales en distintos momentos, lo que introduce pequeñas diferencias de precio base entre territorios que no dependen de la competencia comercial.",
      },
      { type: "h2", text: "Las grandes ciudades no siempre son las más baratas" },
      {
        type: "p",
        text: "Es habitual asumir que una gran ciudad, al tener más gasolineras, tendrá precios más bajos por competencia. En la práctica, el suelo urbano caro y el tráfico elevado en el centro suelen encarecer las estaciones céntricas, mientras que los polígonos industriales y las estaciones junto a autovías de las afueras tienden a ofrecer los precios más ajustados.",
      },
      { type: "h2", text: "Las zonas fronterizas y de alta rotación de vehículos" },
      {
        type: "p",
        text: "En puntos con mucho tráfico de paso —cruces fronterizos, corredores de autovía, zonas turísticas de costa en temporada alta— la competencia entre estaciones por captar clientes de paso suele generar variaciones de precio más marcadas de lo habitual, lo que hace que comparar antes de repostar sea especialmente rentable en estas zonas.",
      },
      {
        type: "p",
        text: "Consulta la gasolinera más barata ahora mismo en las principales ciudades españolas en nuestras páginas de gasolineras por localidad, con datos oficiales actualizados.",
      },
    ],
  },
];

const BY_SLUG = new Map(ARTICLES.map((a) => [a.slug, a]));

export function getArticleBySlug(slug: string): Article | undefined {
  return BY_SLUG.get(slug);
}
