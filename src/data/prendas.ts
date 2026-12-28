import type { ImageMetadata } from "astro";
import heroUniforme from "../img/Categoria uniforme apple.png";
import heroHospitalaria from "../img/Categoria hospitalaria apple.png";

export interface PrendaLandingData {
  route: string;
  title: string;
  description: string;
  heading: string;
  heroAlt: string;
  heroDescription: string;
  heroImage: ImageMetadata;
  /** Catalog product names (exact) shown in the grid. */
  productNames: string[];
  statsLabel: string;
  usesEyebrow: string;
  usesHeading: string;
  usesIntro: string;
  uses: { title: string; text: string }[];
  faqs: { question: string; answer: string }[];
  quoteMessage: string;
  serviceType: string;
  siblings: { href: string; label: string }[];
  /** Optional contextual link shown under the uses intro. */
  extraLink?: { lead: string; anchor: string; href: string };
}

const COMMON_FAQ = {
  minimo: {
    question: "¿Hay pedido mínimo?",
    answer: "No hay pedido mínimo por producto. Para envíos, la compra mínima es de $500.000 sumando todos los productos del pedido.",
  },
  precios: {
    question: "¿Publican lista de precios?",
    answer: "No. Cada pedido se cotiza según referencia, cantidad, tallas, personalización y ciudad de entrega. Envíanos la solicitud y te enviamos una cotización formal para tu empresa.",
  },
};

export const prendas: Record<string, PrendaLandingData> = {
  "camisas-de-dotacion": {
    route: "camisas-de-dotacion",
    title: "Camisas de Dotación en Medellín | Dril, Oxford e Índigo",
    description: "Camisas de dotación para empresas en Medellín: dril azul y caqui, oxford e índigo, en manga corta y larga. Con bordado o serigrafía. Sin pedido mínimo por producto.",
    heading: "Camisas de dotación para empresas en Medellín",
    heroAlt: "Camisas de dotación para empresas",
    heroDescription: "Camisas en dril, oxford e índigo para equipos operativos, administrativos y de atención al cliente. Cotiza por referencia, talla y personalización.",
    heroImage: heroUniforme,
    productNames: [
      "Camisa Dril Azul Oscuro Manga Larga",
      "Camisa Dril Azul Oscuro Manga Corta",
      "Camisa Dril Caqui Manga Larga",
      "Camisa Dril Caqui Manga Corta",
      "Camisa Oxford Hombre",
      "Camisa Índigo",
      "Camisa EPM",
    ],
    statsLabel: "referencias de camisas de dotación en dril, oxford e índigo.",
    usesEyebrow: "Según el cargo",
    usesHeading: "Qué camisa de dotación elegir para cada equipo",
    usesIntro: "La camisa de dotación se elige por la tela, el clima de la operación y la imagen que debe proyectar el cargo. Estas son las tres familias del catálogo.",
    extraLink: {
      lead: "Si tu empresa es contratista de EPM, la camisa EPM se complementa con pantalón y pava en los",
      anchor: "uniformes EPM para contratistas",
      href: "/uniformes-epm/",
    },
    uses: [
      {
        title: "Dril: operación, campo y mantenimiento",
        text: "Camisa en dril azul oscuro o caqui, en manga larga o corta. Es la opción para dotaciones operativas y de campo: tela resistente y colores sobrios. La manga corta es más fresca para jornadas con calor; la larga cubre más el brazo.",
      },
      {
        title: "Oxford: oficina y atención al cliente",
        text: "Camisa oxford para hombre, de estilo clásico y presentación formal. Sirve para uniformes corporativos de oficina, recepción y atención al público.",
      },
      {
        title: "Índigo e institucional",
        text: "La camisa índigo da una apariencia moderna y resistente para jornadas donde importa la presencia. La camisa institucional es una prenda de presentación uniforme para equipos con identidad corporativa.",
      },
    ],
    faqs: [
      {
        question: "¿Qué diferencia hay entre una camisa de dril y una oxford?",
        answer: "La camisa de dril es de tela resistente y se usa en dotaciones operativas, de campo y de mantenimiento. La oxford tiene una imagen más formal y se usa en oficina y atención al cliente. Si tienes ambos tipos de cargo, puedes cotizar las dos en una sola solicitud.",
      },
      {
        question: "¿Se pueden marcar las camisas con el logo de la empresa?",
        answer: "Sí. Se pueden personalizar con bordado, serigrafía o vinilo textil según el diseño. Los pedidos con personalización tienen un plazo de hasta 45 días; el plazo exacto se confirma en la cotización.",
      },
      {
        question: "¿Cuánto tarda la entrega?",
        answer: "Las camisas de línea y las referencias en inventario pueden entregarse de inmediato, según disponibilidad de tallas y colores. Los pedidos especiales, con confección o personalización, tardan hasta 45 días.",
      },
      {
        question: "¿Cómo envío las tallas?",
        answer: "Puedes enviar una lista con nombre, cargo y talla de cada persona, o pedirnos apoyo para organizarla por sede. Tomar las tallas con tiempo reduce los cambios y las devoluciones.",
      },
      COMMON_FAQ.minimo,
      COMMON_FAQ.precios,
      {
        question: "¿Atienden empresas fuera de Medellín?",
        answer: "Sí. Atendemos Medellín y el Valle de Aburrá y despachamos a otras ciudades de Colombia con una compra mínima de $500.000.",
      },
    ],
    quoteMessage: "Hola, quiero cotizar camisas de dotación para una empresa. Necesito información sobre referencias, tallas y cantidades.",
    serviceType: "Suministro de camisas de dotación en dril, oxford e índigo para empresas",
    siblings: [{ href: "/pantalones-de-dotacion/", label: "Pantalones y jeans de dotación" }],
  },
  "pantalones-de-dotacion": {
    route: "pantalones-de-dotacion",
    title: "Pantalones de Dotación en Medellín | Dril y Jean para Empresas",
    description: "Pantalones de dotación para empresas: dril caqui y azul oscuro, jean para hombre y dama y pantalón EPM. Fabricación propia, sin pedido mínimo por producto.",
    heading: "Pantalones y jeans de dotación para empresas en Medellín",
    heroAlt: "Pantalones y jeans de dotación para empresas",
    heroDescription: "Agencias Nacionales fabrica pantalones de dotación en dril y jean para equipos operativos, de campo y de servicios. Cotiza por referencia, talla y cantidad: las referencias de línea se entregan de inmediato según disponibilidad.",
    heroImage: heroUniforme,
    productNames: [
      "Pantalón Dril Caqui",
      "Pantalón Dril Azul Oscuro",
      "Blue Jean Hombre",
      "Blue Jean Dama",
      "Pantalón EPM",
    ],
    statsLabel: "referencias de pantalones de dotación en dril, jean y EPM.",
    usesEyebrow: "Dril o jean",
    usesHeading: "Qué pantalón de dotación elegir para cada equipo",
    usesIntro: "El pantalón de dotación se elige por la tela, el tipo de labor y la imagen que debe proyectar el cargo. Estas son las tres opciones del catálogo.",
    extraLink: {
      lead: "Si quieres comparar telas antes de cotizar, revisa la guía de",
      anchor: "tipos de tela para uniformes de trabajo",
      href: "/articulos-del-blog/tipos-de-tela-uniformes-de-trabajo/",
    },
    uses: [
      {
        title: "Dril caqui o azul oscuro: operación y uso diario",
        text: "Pantalón en dril de corte clásico, en caqui o azul oscuro. Es la opción para dotaciones operativas y corporativas que necesitan resistencia y una apariencia sobria, y combina con las camisas de dril del mismo color.",
      },
      {
        title: "Jean para hombre y para dama",
        text: "Blue jean de corte clásico en versión hombre y dama. Es un pantalón de dotación versátil para trabajos donde se necesita resistencia y libertad de movimiento.",
      },
      {
        title: "Pantalón EPM para contratistas",
        text: "Pantalón vinotinto con bolsillos laterales y cinta reflectiva a la altura de la rodilla, para empresas contratistas. Se cotiza junto con la camisa y la pava del mismo uniforme.",
      },
    ],
    faqs: [
      {
        question: "¿Qué pantalón de dotación conviene más: dril o jean?",
        answer: "Depende del cargo. El dril, en caqui o azul oscuro, da una imagen sobria y uniforme para equipos operativos y corporativos. El jean es versátil y resistente, y se usa donde importa la libertad de movimiento. Si tienes cargos distintos, puedes cotizar los dos en una sola solicitud.",
      },
      {
        question: "¿Agencias Nacionales fabrica los pantalones de dotación?",
        answer: "Sí. Agencias Nacionales fabrica sus uniformes de trabajo, incluidos los pantalones en dril, los jeans y los overoles de dotación.",
      },
      {
        question: "¿Tienen jean de dotación para dama?",
        answer: "Sí. El catálogo incluye Blue Jean Dama y Blue Jean Hombre, ambos de corte clásico. Las tallas disponibles se confirman por referencia en la cotización.",
      },
      {
        question: "¿Se pueden marcar los pantalones con el logo de la empresa?",
        answer: "Sí. Las prendas se pueden personalizar con bordado, sublimación, DTF o serigrafía según el diseño. Los pedidos personalizados tardan hasta 45 días calendario; el plazo exacto se confirma en la cotización.",
      },
      {
        question: "¿Cuánto tarda la entrega de los pantalones?",
        answer: "Las referencias de línea se entregan de inmediato según disponibilidad de tallas y colores. Los pedidos especiales, con confección o personalización, tardan hasta 45 días calendario.",
      },
      {
        question: "¿Qué necesito para cotizar pantalones de dotación?",
        answer: "La referencia (dril caqui, dril azul oscuro, jean o EPM), la cantidad y la talla de cada persona. Si también necesitas camisas o calzado, inclúyelos en la misma solicitud.",
      },
      COMMON_FAQ.minimo,
      COMMON_FAQ.precios,
      {
        question: "¿Envían pantalones de dotación fuera de Medellín?",
        answer: "Sí. Atendemos Medellín y el Valle de Aburrá y despachamos a otras ciudades de Colombia con una compra mínima de $500.000.",
      },
    ],
    quoteMessage: "Hola, quiero cotizar pantalones de dotación (dril o jean) para una empresa. Necesito información sobre referencias, tallas y cantidades.",
    serviceType: "Fabricación y suministro de pantalones de dotación en dril y jean para empresas",
    siblings: [
      { href: "/camisas-de-dotacion/", label: "Camisas de dotación" },
      { href: "/calzado-de-dotacion/", label: "Calzado de dotación" },
      { href: "/uniformes-epm/", label: "Uniformes EPM" },
    ],
  },
  "batas-de-laboratorio": {
    route: "batas-de-laboratorio",
    title: "Batas de Laboratorio para Empresas | Manga Larga y Corta",
    description: "Batas de laboratorio para empresas, clínicas y laboratorios: manga larga y manga corta, con bordado del logo. Fabricante en Envigado. Sin pedido mínimo por producto.",
    heading: "Batas de laboratorio para empresas en Medellín y Colombia",
    heroAlt: "Dotación hospitalaria y batas para personal de salud",
    heroDescription: "Agencias Nacionales fabrica batas de laboratorio en manga larga y manga corta para laboratorios, clínicas y consultorios. Se cotizan por referencia, talla y cantidad, con el logo de tu empresa si lo necesitas.",
    heroImage: heroHospitalaria,
    productNames: [
      "Bata de Laboratorio Hospitalaria Manga Larga",
      "Bata de Laboratorio Hospitalaria Manga Corta",
    ],
    statsLabel: "de batas de laboratorio: manga larga y manga corta.",
    usesEyebrow: "Manga larga o manga corta",
    usesHeading: "Qué bata de laboratorio elegir para tu equipo",
    usesIntro: "La primera decisión es el largo de la manga, y depende del área y del protocolo de tu institución. El responsable de seguridad y salud en el trabajo debe definir la protección que exige cada tarea.",
    extraLink: {
      lead: "Si también debes dotar personal asistencial, compara",
      anchor: "uniformes médicos, quirúrgicos y antifluidos",
      href: "/articulos-del-blog/uniformes-medicos-quirurgicos-antifluidos-diferencias/",
    },
    uses: [
      {
        title: "Manga larga: laboratorio y atención clínica",
        text: "Cubre el brazo completo. Es la referencia para laboratorio, consulta y atención clínica cuando el protocolo del área pide manga larga.",
      },
      {
        title: "Manga corta: jornadas más frescas",
        text: "Deja el antebrazo libre y es más ligera. Sirve para áreas de laboratorio, clínica y atención donde el protocolo permite manga corta.",
      },
      {
        title: "Las dos referencias en un mismo pedido",
        text: "Si tienes cargos distintos, haz una lista por persona con manga, talla y cantidad. Puedes pedir ambas referencias en una sola cotización, sin pedido mínimo por producto.",
      },
    ],
    faqs: [
      {
        question: "¿Dónde comprar batas de laboratorio para empresas en Medellín?",
        answer: "Agencias Nacionales fabrica batas de laboratorio y atiende empresas de Medellín y el Valle de Aburrá desde su sede en Envigado. Hay dos referencias, manga larga y manga corta, y se cotizan por WhatsApp o desde el formulario de contacto.",
      },
      {
        question: "¿Se pueden bordar las batas con el logo de la empresa?",
        answer: "Sí. Las prendas se pueden personalizar con bordado, sublimación, DTF o serigrafía según el diseño. Envía el logo con la solicitud para confirmar la técnica. Los pedidos personalizados tardan hasta 45 días calendario.",
      },
      {
        question: "¿Qué diferencia hay entre la bata de manga larga y la de manga corta?",
        answer: "La manga larga cubre el brazo completo y se usa en laboratorio, consulta y atención clínica. La manga corta es más fresca para jornadas largas. La elección depende del protocolo de cada área.",
      },
      {
        question: "¿Qué tallas de bata de laboratorio manejan?",
        answer: "Las tallas disponibles se confirman por referencia en la cotización. Envía la cantidad por talla, o pide ayuda si todavía no has medido al equipo.",
      },
      {
        question: "¿Las batas de laboratorio son antifluido?",
        answer: "Confirma la tela de cada referencia en la cotización antes de comprar. Si tu protocolo exige tela antifluido, indícalo en la solicitud: Agencias Nacionales también fabrica conjuntos antifluidos para personal de salud.",
      },
      {
        question: "¿Cuánto tarda la entrega de las batas?",
        answer: "Las referencias de línea se entregan de inmediato según disponibilidad. Los pedidos especiales, con confección o personalización, tardan hasta 45 días calendario.",
      },
      COMMON_FAQ.minimo,
      COMMON_FAQ.precios,
      {
        question: "¿Envían batas de laboratorio a otras ciudades de Colombia?",
        answer: "Sí. Despachamos a otras ciudades del país con una compra mínima de $500.000, sumando todos los productos del pedido.",
      },
    ],
    quoteMessage: "Hola, quiero cotizar batas de laboratorio para una empresa. Necesito información sobre manga larga o corta, tallas y cantidades.",
    serviceType: "Fabricación y suministro de batas de laboratorio para empresas",
    siblings: [
      { href: "/categoria/hospitalaria/", label: "Uniformes hospitalarios y antifluidos" },
      { href: "/categoria/gorros-y-redecillas/", label: "Gorros y redecillas" },
    ],
  },
  "uniformes-epm": {
    route: "uniformes-epm",
    title: "Uniformes EPM para Contratistas | Camisa, Pantalón y Pava",
    description: "Agencias Nacionales es proveedor de EPM: camisa, pantalón, pava, chaleco, chaqueta y overol EPM para contratistas. Cotiza por tallas y cantidades.",
    heading: "Uniformes EPM para contratistas",
    heroAlt: "Uniformes de trabajo para contratistas de EPM",
    heroDescription: "Agencias Nacionales es proveedor de EPM. Confeccionamos camisa, pantalón, pava, chaleco, chaqueta y overol EPM para empresas contratistas y los cotizamos por tallas y cantidades.",
    heroImage: heroUniforme,
    productNames: ["Camisa EPM", "Pantalón EPM", "Pava EPM"],
    statsLabel: "prendas EPM con ficha en el catálogo; chaleco, chaqueta y overol bajo cotización.",
    usesEyebrow: "Uniforme completo",
    usesHeading: "Qué incluye el uniforme EPM para contratistas",
    usesIntro: "El uniforme EPM se cotiza por prenda o completo. Camisa, pantalón y pava tienen ficha en el catálogo; chaleco, chaqueta y overol se cotizan directamente. Puedes pedirlas en la misma solicitud junto con el calzado y los elementos de protección personal de la cuadrilla.",
    uses: [
      {
        title: "Camisa EPM",
        text: "Camisa de manga larga en color caqui, con cuello y coderas en vinotinto, cinta reflectiva en el pecho y dos bolsillos con tapa.",
      },
      {
        title: "Pantalón EPM",
        text: "Pantalón vinotinto con bolsillos laterales y cinta reflectiva a la altura de la rodilla, pensado para jornadas de campo y operación.",
      },
      {
        title: "Pava EPM",
        text: "Pava en dril para labores de campo, mantenimiento y operación, que completa el uniforme del personal en terreno.",
      },
      {
        title: "Chaleco, chaqueta y overol EPM",
        text: "También confeccionamos chaleco EPM, chaqueta EPM y overol EPM para contratistas. Se cotizan por tallas y cantidades junto con el resto del uniforme.",
      },
    ],
    faqs: [
      {
        question: "¿Agencias Nacionales es proveedor de EPM?",
        answer: "Sí. Agencias Nacionales es proveedor de EPM y confecciona la camisa, el pantalón y la pava EPM para empresas contratistas.",
      },
      {
        question: "¿Qué prendas tiene el uniforme EPM?",
        answer: "Agencias Nacionales confecciona camisa, pantalón, pava, chaleco, chaqueta y overol EPM. Se pueden cotizar por separado o como uniforme completo para cada persona de la cuadrilla.",
      },
      {
        question: "¿Hacen chaleco, chaqueta y overol EPM?",
        answer: "Sí. Además de la camisa, el pantalón y la pava, confeccionamos chaleco EPM, chaqueta EPM y overol EPM para empresas contratistas. Envíanos las prendas, cantidades y tallas para cotizarlos.",
      },
      {
        question: "¿Cómo cotizo uniformes EPM para mi empresa contratista?",
        answer: "Envíanos el nombre de la empresa, las prendas, las cantidades y la talla de cada persona. Con esa información te enviamos una cotización formal por WhatsApp o correo.",
      },
      {
        question: "¿Cuánto tarda la entrega?",
        answer: "Las prendas de línea se entregan de inmediato según disponibilidad de tallas. Los pedidos especiales tardan hasta 45 días calendario; el plazo exacto se confirma en la cotización.",
      },
      {
        question: "¿Puedo cotizar también calzado y EPP en el mismo pedido?",
        answer: "Sí. Puedes pedir en una sola solicitud el uniforme EPM, el calzado de seguridad y los elementos de protección personal que necesita tu cuadrilla.",
      },
      COMMON_FAQ.minimo,
      COMMON_FAQ.precios,
      {
        question: "¿Atienden contratistas fuera de Medellín?",
        answer: "Sí. Atendemos Medellín y el Valle de Aburrá y despachamos a otras ciudades de Colombia con una compra mínima de $500.000.",
      },
    ],
    quoteMessage: "Hola, somos contratistas de EPM y queremos cotizar uniformes EPM (camisa, pantalón, pava, chaleco, chaqueta u overol). Necesito información sobre tallas y cantidades.",
    serviceType: "Confección de uniformes EPM para empresas contratistas",
    siblings: [
      { href: "/camisas-de-dotacion/", label: "Camisas de dotación" },
      { href: "/calzado-de-dotacion/", label: "Calzado de dotación" },
      { href: "/epp-medellin/", label: "EPP en Medellín" },
    ],
  },
};
