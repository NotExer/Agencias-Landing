/**
 * Optional extras for specific blog articles: a short answer shown above the
 * body (for search snippets and AI answers), visible FAQs mirrored as FAQPage
 * structured data, and a seasonal quote CTA.
 */
export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleExtras {
  /** ISO date of the last substantive review; used for dateModified. */
  updatedISO?: string;
  /** Visible label for the review date. */
  updatedLabel?: string;
  summaryHeading?: string;
  summary?: string[];
  faqs?: ArticleFaq[];
  /** Stable ids for body headings, keyed by heading text, so other pages can link to a section. */
  headingIds?: Record<string, string>;
  cta?: {
    heading: string;
    text: string;
    whatsappMessage: string;
    label: string;
    secondaryHref?: string;
    secondaryLabel?: string;
  };
}

export const ARTICLE_EXTRAS: Record<string, ArticleExtras> = {
  "ley-dotacion-colombia-quien-tiene-derecho-fechas-entrega": {
    updatedISO: "2026-11-06",
    updatedLabel: "6 nov 2026",
    summaryHeading: "Respuesta corta",
    summary: [
      "Tiene derecho a la dotación el trabajador que lleva más de tres meses en la empresa y gana hasta dos salarios mínimos (artículo 230 del CST).",
      "Se entrega tres veces al año: el 30 de abril, el 31 de agosto y el 20 de diciembre (artículo 232).",
      "No se puede pagar en dinero (artículo 234). El Ministerio del Trabajo acepta el bono de dotación si es intransferible, no se cambia por dinero y solo sirve para comprar calzado y vestido de labor.",
    ],
    headingIds: {
      "¿Quién tiene derecho a la dotación?": "quien-tiene-derecho",
      "¿Cuándo se entrega la dotación?": "fechas-de-entrega",
      "Bono de dotación o dotación física: qué ha dicho el Ministerio del Trabajo": "bono-de-dotacion",
    },
    faqs: [
      {
        question: "¿Quién tiene derecho a la dotación en Colombia?",
        answer:
          "El trabajador de un empleador con uno o más trabajadores permanentes que, en la fecha de entrega, lleva más de tres meses de servicio y gana hasta dos salarios mínimos legales mensuales vigentes. Así lo establece el artículo 230 del Código Sustantivo del Trabajo.",
      },
      {
        question: "¿Cuáles son las fechas de entrega de la dotación?",
        answer:
          "El artículo 232 del CST fija tres fechas al año: 30 de abril, 31 de agosto y 20 de diciembre.",
      },
      {
        question: "¿Un trabajador que entró en septiembre recibe la dotación del 20 de diciembre?",
        answer:
          "Depende de la fecha de ingreso. La antigüedad se revisa en cada fecha de entrega: si el 20 de diciembre el trabajador ya cumple más de tres meses de servicio, le corresponde. Quien entró a finales de septiembre todavía no los cumple y recibe su primera dotación el 30 de abril.",
      },
      {
        question: "¿Se puede pagar la dotación en dinero?",
        answer:
          "No. El artículo 234 del CST prohíbe sustituir la dotación por dinero. Compensarla en efectivo no corrige el incumplimiento.",
      },
      {
        question: "¿Es legal entregar la dotación con bonos?",
        answer:
          "Según el Concepto 23920 de 2025 del Ministerio del Trabajo, el bono es un mecanismo válido si es intransferible, no representa un valor en dinero, no es negociable y solo sirve para que el trabajador compre calzado y vestido de labor. Los conceptos del Ministerio son orientadores; ante una controversia decide un juez.",
      },
      {
        question: "¿Con cuánto tiempo debo pedir la dotación de diciembre?",
        answer:
          "Las referencias de línea pueden entregarse de inmediato según el inventario. Las prendas especiales o con bordado tardan hasta 45 días, así que para llegar al 20 de diciembre conviene hacer el pedido en la primera semana de noviembre.",
      },
    ],
    cta: {
      heading: "Cotiza la dotación de diciembre",
      text: "La entrega del 20 de diciembre es la última del año. Envíanos cargos, cantidades y tallas y te decimos qué referencias llegan a tiempo.",
      whatsappMessage: "Hola, quiero cotizar la dotación de diciembre para mi empresa.",
      label: "Cotizar por WhatsApp",
      secondaryHref: "/articulos-del-blog/planear-compra-dotacion-diciembre/",
      secondaryLabel: "Cómo planear la compra de diciembre",
    },
  },
  "bono-de-dotacion-colombia": {
    updatedISO: "2026-12-05",
    updatedLabel: "5 dic 2026",
    summaryHeading: "Respuesta corta",
    summary: [
      "Sí es legal entregar la dotación con bonos si el bono es intransferible, no tiene valor en dinero, no es negociable y solo sirve para calzado y vestido de labor (Concepto 23920 de 2025 del Ministerio del Trabajo).",
      "Tiene derecho quien gana hasta dos salarios mínimos y lleva más de tres meses en la empresa en la fecha de entrega (artículo 230 del CST).",
      "Se entregan tres bonos al año: 30 de abril, 31 de agosto y 20 de diciembre (artículo 232).",
      "La ley no fija un valor: el bono debe alcanzar para un par de zapatos y un vestido de labor apropiados para el cargo.",
      "El bono no cubre los EPP, que se entregan aparte y sin costo para el trabajador.",
    ],
    faqs: [
      {
        question: "¿Es legal pagar la dotación con un bono?",
        answer:
          "Sí, si el bono es intransferible, no representa dinero, no es negociable y solo sirve para comprar calzado y vestido de labor. Así lo explicó el Ministerio del Trabajo en el Concepto 23920 del 15 de mayo de 2025. Lo que está prohibido es pagar la dotación en efectivo (artículo 234 del CST).",
      },
      {
        question: "¿Cuántos bonos de dotación se dan al año?",
        answer:
          "Tres, uno por cada fecha de entrega del artículo 232 del CST: 30 de abril, 31 de agosto y 20 de diciembre.",
      },
      {
        question: "¿De cuánto es el bono de dotación en 2026?",
        answer:
          "La ley no fija un monto. El bono debe alcanzar para un par de zapatos y un vestido de labor apropiados para el trabajo de la persona. Lo práctico es cotizar lo que necesita cada cargo y fijar el valor con esa cotización.",
      },
      {
        question: "¿Se puede dar la dotación en una tarjeta de regalo de un supermercado?",
        answer:
          "No es recomendable. Si la tarjeta permite comprar cualquier cosa, funciona como dinero y deja de cumplir la condición de servir solo para calzado y vestido de labor.",
      },
      {
        question: "¿El bono de dotación incluye las botas de seguridad?",
        answer:
          "No. Las botas de seguridad, cuando el riesgo las exige, son elementos de protección personal. El empleador debe entregarlos sin costo y aparte de la dotación (Decreto 1072 de 2015, artículo 2.2.4.6.24, parágrafo 1).",
      },
      {
        question: "¿Qué pasa si no entrego el bono a tiempo?",
        answer:
          "Es un incumplimiento de la obligación de dotación. Si el trabajador reclama, la empresa debe probar que entregó, con el registro firmado del bono y el reporte de redención.",
      },
    ],
    cta: {
      heading: "¿Prefieres entregar la dotación física?",
      text: "Envíanos los cargos, las cantidades y las tallas. Te cotizamos uniformes y calzado de dotación fabricados en Envigado, con bordado o estampado si lo necesitas.",
      whatsappMessage: "Hola, quiero cotizar la dotación física para reemplazar el bono de dotación de mi empresa.",
      label: "Cotizar por WhatsApp",
      secondaryHref: "/articulos-del-blog/ley-dotacion-colombia-quien-tiene-derecho-fechas-entrega/",
      secondaryLabel: "Ley de dotación: quién tiene derecho y fechas",
    },
  },
  "gestion-de-dotacion-empresa": {
    updatedISO: "2026-12-05",
    updatedLabel: "5 dic 2026",
    summaryHeading: "Respuesta corta",
    summary: [
      "La gestión de dotación es el proceso para definir, comprar, entregar, registrar y reponer uniformes, calzado y EPP por cargo.",
      "Se hace en 8 pasos: separar dotación de ley y EPP, ficha por cargo, tallas, calendario de pedidos, cotización, recepción, acta firmada y reposición de EPP.",
      "Las entregas de ley son el 30 de abril, el 31 de agosto y el 20 de diciembre; con prendas personalizadas de hasta 45 días, los pedidos van antes del 16 de marzo, el 17 de julio y el 5 de noviembre.",
      "La empresa debe poder probar cada entrega con un acta firmada.",
    ],
    faqs: [
      {
        question: "¿Qué es la gestión de dotación?",
        answer:
          "Es el proceso con el que una empresa define qué uniformes, calzado y EPP necesita cada cargo, los compra, los entrega en las fechas de ley, registra cada entrega y repone los EPP cuando se desgastan.",
      },
      {
        question: "¿Quién es responsable de la dotación en una empresa?",
        answer:
          "El empleador. En la práctica, talento humano lleva la lista de beneficiarios, SST define los EPP, compras cotiza y hace el pedido, y los jefes de área recogen tallas y entregan. Conviene un responsable del proceso completo.",
      },
      {
        question: "¿Con cuánto tiempo se debe pedir la dotación?",
        answer:
          "Las prendas de línea pueden entregarse de inmediato según el inventario. Las especiales o con bordado tardan hasta 45 días calendario, así que el pedido debe hacerse antes del 16 de marzo, el 17 de julio y el 5 de noviembre para las entregas de abril, agosto y diciembre.",
      },
      {
        question: "¿Cómo se demuestra que se entregó la dotación?",
        answer:
          "Con un acta o formato de entrega firmado por el trabajador, con fecha, prendas, calzado y tallas. Según el Concepto 23594 de 2026 del Ministerio del Trabajo, si el trabajador niega haberla recibido, la empresa debe probar la entrega.",
      },
      {
        question: "¿Los EPP se entregan en las mismas fechas que la dotación?",
        answer:
          "No. Los EPP se entregan cuando el trabajador empieza a estar expuesto al riesgo y se reponen por desgaste o daño. La dotación de ley tiene tres fechas fijas al año.",
      },
    ],
    cta: {
      heading: "Cotiza toda la dotación en una sola solicitud",
      text: "Envíanos los cargos, las cantidades, las tallas y las sedes. Te cotizamos uniformes, calzado y EPP juntos y te decimos qué llega a tiempo para la próxima entrega.",
      whatsappMessage: "Hola, quiero cotizar la dotación de mi empresa por cargo y sede.",
      label: "Cotizar por WhatsApp",
      secondaryHref: "/articulos-del-blog/acta-entrega-dotacion-epp-empresa/",
      secondaryLabel: "Formato de acta de entrega",
    },
  },
  "dotacion-de-calzado-industrial": {
    updatedISO: "2026-12-05",
    updatedLabel: "5 dic 2026",
    summaryHeading: "Respuesta corta",
    summary: [
      "Calzado de labor (dotación de ley): un par tres veces al año (30 de abril, 31 de agosto y 20 de diciembre) para quien gana hasta dos salarios mínimos y lleva más de tres meses (artículos 230 y 232 del CST).",
      "Calzado de seguridad (EPP): para todo trabajador expuesto a un riesgo en los pies, sin importar el salario y sin costo (Decreto 1072 de 2015). Se repone por desgaste o daño.",
      "Se elige según el riesgo: puntera para caída de objetos, bota dieléctrica sin metal para riesgo eléctrico, plantilla antiperforación para objetos punzantes y PVC impermeable para agua y alimentos.",
    ],
    faqs: [
      {
        question: "¿Qué es la dotación de calzado industrial?",
        answer:
          "Es el calzado que la empresa entrega a sus trabajadores para su labor. Incluye el calzado de labor de la dotación de ley, tres veces al año, y el calzado de seguridad que exige el riesgo del cargo, que es un elemento de protección personal.",
      },
      {
        question: "¿Las botas de seguridad son dotación o EPP?",
        answer:
          "Son elementos de protección personal cuando el cargo tiene un riesgo para los pies. El empleador debe entregarlas sin costo a todos los trabajadores expuestos, sin importar el salario (Decreto 1072 de 2015, artículo 2.2.4.6.24, parágrafo 1).",
      },
      {
        question: "¿Cada cuánto se cambian las botas de seguridad?",
        answer:
          "La ley no fija una fecha. Se cambian cuando se desgastan o se dañan: suela gastada o despegada, puntera expuesta o deformada, cortes, perforaciones o pérdida de impermeabilidad. Revisa también la vida útil que indica el fabricante.",
      },
      {
        question: "¿Qué bota se usa para riesgo eléctrico?",
        answer:
          "Una bota dieléctrica sin partes metálicas, con puntera no metálica. Una bota con puntera de acero no es adecuada para ese riesgo.",
      },
      {
        question: "¿Se puede descontar el calzado de seguridad del salario?",
        answer:
          "No. Los elementos de protección personal se suministran sin ningún costo para el trabajador.",
      },
      {
        question: "¿Qué calzado de dotación sirve para cargos de oficina o aseo?",
        answer:
          "Para cargos sin riesgo mecánico suelen bastar tenis, mocasines, valetas o zapatos tipo crocs, cómodos para jornadas largas y fáciles de limpiar.",
      },
    ],
    cta: {
      heading: "Cotiza el calzado por cargo",
      text: "Envíanos los cargos, el tipo de calzado y las tallas. Te cotizamos botas de seguridad y calzado de dotación en una sola solicitud.",
      whatsappMessage: "Hola, quiero cotizar calzado de seguridad y calzado de dotación para mi empresa.",
      label: "Cotizar por WhatsApp",
      secondaryHref: "/categoria/calzado-de-trabajo/",
      secondaryLabel: "Ver calzado de trabajo y seguridad",
    },
  },
  "tipos-de-tela-uniformes-de-trabajo": {
    updatedISO: "2026-12-11",
    updatedLabel: "11 dic 2026",
    summaryHeading: "Respuesta corta",
    summary: [
      "Dril: la tela más resistente al roce; para operación, campo, mantenimiento y obra (camisas, pantalones y overoles).",
      "Oxford: más liviana y formal; para oficina, recepción, ventas y atención al cliente.",
      "Índigo (jean): resistente y de uso diario; para logística, bodegas, talleres y comercio.",
      "Supervertigo: tela de poliéster que se arruga poco y seca rápido; para pantalones y uniformes de presentación.",
      "Antifluido: repele salpicaduras de líquidos; para clínicas, laboratorios y consultorios.",
      "La ley exige entregar vestido de labor (artículo 230 del CST), pero no fija la tela: se elige según el oficio y el riesgo de cada cargo.",
    ],
    faqs: [
      {
        question: "¿Cuál es la mejor tela para uniformes de trabajo?",
        answer:
          "Depende del cargo. Para trabajo físico con roce y lavado frecuente, el dril o el índigo; para oficina y atención al cliente, el oxford; para salud y laboratorios, el antifluido. Agencias Nacionales fabrica uniformes en las cuatro telas y los cotiza por cargo.",
      },
      {
        question: "¿Qué diferencia hay entre dril y oxford?",
        answer:
          "El dril es un tejido de sarga firme y resistente al roce, pensado para dotación operativa. El oxford es más liviano y formal, y se usa en camisas de oficina y atención al público.",
      },
      {
        question: "¿El jean sirve como dotación de trabajo?",
        answer:
          "Sí. El jean índigo es resistente y se usa en dotación de logística, bodegas, talleres y comercio. La ley exige entregar vestido de labor, pero no fija la tela.",
      },
      {
        question: "¿Qué es la tela supervertigo?",
        answer:
          "Es una tela de poliéster de aspecto formal. Se arruga poco y seca rápido, por eso se usa en pantalones y uniformes de oficina, recepción y atención al público. Agencias Nacionales fabrica prendas en supervertigo bajo cotización.",
      },
      {
        question: "¿La tela antifluido es impermeable?",
        answer:
          "No. La tela antifluido repele salpicaduras, pero no reemplaza los elementos de protección personal. Si hay riesgo biológico, el área de Seguridad y Salud en el Trabajo define qué protección adicional se necesita.",
      },
      {
        question: "¿Se puede bordar el logo en uniformes de dril, oxford o jean?",
        answer:
          "Sí. Las prendas se pueden personalizar con bordado, sublimación, DTF o serigrafía. Los pedidos personalizados tardan hasta 45 días calendario.",
      },
      {
        question: "¿Hay pedido mínimo para cotizar ropa de trabajo?",
        answer:
          "No hay pedido mínimo por producto. Para envíos, la compra mínima es de $500.000 sumando todo el pedido.",
      },
    ],
    cta: {
      heading: "Cotiza la ropa de trabajo de tu equipo",
      text: "Envíanos los cargos, las cantidades, las tallas y la tela que prefieres para cada uno. Te cotizamos uniformes en dril, oxford, índigo, supervertigo o antifluido, con bordado o estampado si lo necesitas.",
      whatsappMessage: "Hola, quiero cotizar uniformes de trabajo para mi empresa. Necesito ayuda para elegir la tela por cargo.",
      label: "Cotizar por WhatsApp",
      secondaryHref: "/camisas-de-dotacion/",
      secondaryLabel: "Ver camisas de dotación en dril, oxford e índigo",
    },
  },
  "fabricante-o-distribuidor-de-dotacion": {
    updatedISO: "2026-12-14",
    updatedLabel: "14 dic 2026",
    summaryHeading: "Respuesta corta",
    summary: [
      "Fabricante: confecciona la prenda; conviene para uniformes, ropa antifluida y calzado de dotación con logo, colores y tallas de la empresa.",
      "Distribuidor: revende productos de marca; conviene para botas de seguridad y EPP, que no se confeccionan a pedido.",
      "Lo más práctico: un proveedor que fabrique y distribuya, para cotizar toda la dotación en un solo pedido.",
      "Agencias Nacionales fabrica uniformes, antifluidos y calzado de dotación en Envigado desde 1969, y distribuye botas de seguridad y EPP.",
    ],
    faqs: [
      {
        question: "¿Es mejor comprar la dotación a un fabricante o a un distribuidor?",
        answer:
          "Depende del producto. Los uniformes, la ropa antifluida y el calzado de dotación conviene comprarlos al fabricante, que ajusta tela, tallas y logo y repite la referencia en cada entrega. Las botas de seguridad y los EPP de marca se compran a un distribuidor. Un proveedor que haga las dos cosas simplifica la compra.",
      },
      {
        question: "¿Agencias Nacionales es fabricante o distribuidor?",
        answer:
          "Las dos cosas. Agencias Nacionales fabrica uniformes de trabajo, uniformes antifluidos y ropa hospitalaria, y calzado de dotación (tenis, mocasines, valetas y tipo crocs). Distribuye botas de seguridad, como las de Croydon, y elementos de protección personal.",
      },
      {
        question: "¿Comprar al fabricante es más barato?",
        answer:
          "No siempre. Se elimina un intermediario en las prendas que el fabricante confecciona, pero el precio depende de la tela, la cantidad, las tallas y la personalización. Compara cotizaciones con el mismo alcance.",
      },
      {
        question: "¿Se puede poner el logo de la empresa en los EPP?",
        answer:
          "En Agencias Nacionales los EPP no se personalizan con logo. Las prendas sí: bordado, sublimación, DTF o serigrafía.",
      },
      {
        question: "¿Cuánto tarda un pedido de dotación personalizada?",
        answer:
          "Los uniformes de línea se entregan de inmediato según disponibilidad. Los personalizados tardan hasta 45 días calendario, según la prenda y la cantidad.",
      },
      {
        question: "¿Hay pedido mínimo?",
        answer:
          "No hay pedido mínimo por producto. Para envíos, la compra mínima es de $500.000 sumando todo el pedido.",
      },
    ],
    cta: {
      heading: "Cotiza uniformes, calzado y EPP en un solo pedido",
      text: "Envíanos los cargos, las cantidades y las tallas. Te cotizamos los uniformes y el calzado que fabricamos, y las botas de seguridad y los EPP que distribuimos.",
      whatsappMessage: "Hola, quiero cotizar la dotación de mi empresa: uniformes, calzado y EPP.",
      label: "Cotizar por WhatsApp",
      secondaryHref: "/dotaciones-empresariales-colombia/",
      secondaryLabel: "Ver dotaciones empresariales en Colombia",
    },
  },
  "chaleco-reflectivo-cuando-se-exige": {
    updatedISO: "2026-12-17",
    updatedLabel: "17 dic 2026",
    summaryHeading: "Respuesta corta",
    summary: [
      "En el trabajo: se exige cuando la identificación de peligros muestra exposición a vehículos, montacargas o poca luz. El empleador lo entrega sin costo (Decreto 1072 de 2015, art. 2.2.4.6.24).",
      "En la vía: quien conduce moto o bicicleta, y su acompañante, debe vestir chaleco o chaqueta reflectiva entre las 18:00 y las 6:00 y con visibilidad escasa (Ley 769 de 2002, art. 94).",
      "La ISO 20471 define tres clases de alta visibilidad según el área de material fluorescente y reflectivo; si tu matriz exige una, pídela por escrito.",
      "Agencias Nacionales cotiza el chaleco reflectivo junto con uniformes, calzado y EPP, con despachos a todo Colombia.",
    ],
    faqs: [
      {
        question: "¿Es obligatorio el chaleco reflectivo en una empresa?",
        answer:
          "Es obligatorio cuando la identificación de peligros del puesto lo indica: trabajo cerca de vehículos o montacargas, en vías, en parqueaderos o con poca luz. El Decreto 1072 de 2015 (artículo 2.2.4.6.24) obliga al empleador a entregar los EPP que resulten de esa evaluación, sin costo para el trabajador.",
      },
      {
        question: "¿Desde qué hora es obligatorio el chaleco reflectivo en moto o bicicleta?",
        answer:
          "Entre las 18:00 y las 6:00 del día siguiente, y siempre que la visibilidad sea escasa. Lo exige el artículo 94 de la Ley 769 de 2002 al conductor y al acompañante.",
      },
      {
        question: "¿Quién paga el chaleco reflectivo del trabajador?",
        answer:
          "El empleador. El parágrafo 1 del artículo 2.2.4.6.24 del Decreto 1072 de 2015 dice que los EPP se suministran sin ningún costo para el trabajador, y la Ley 9 de 1979 (artículo 122) ya lo establecía.",
      },
      {
        question: "¿Qué clase de chaleco de alta visibilidad necesito?",
        answer:
          "La que pida tu matriz de EPP, tu ARL o el contratante. La norma ISO 20471 tiene tres clases: la clase 1 pide 0,14 m² de material fluorescente y 0,10 m² de reflectivo; la clase 2, 0,50 y 0,13 m²; la clase 3, 0,80 y 0,20 m².",
      },
      {
        question: "¿Se puede poner el logo de la empresa en el chaleco reflectivo?",
        answer:
          "En Agencias Nacionales los EPP no se personalizan con logo. La identificación de la empresa va en la camisa o la chaqueta de dotación, que sí se borda o estampa.",
      },
      {
        question: "¿Dónde comprar chalecos reflectivos para la dotación de una empresa en Colombia?",
        answer:
          "Agencias Nacionales vende el chaleco reflectivo con uniformes, calzado de seguridad y EPP en una sola cotización, desde Envigado y con despachos a todo Colombia. No hay pedido mínimo por producto; para envíos, la compra mínima es de $500.000.",
      },
    ],
    cta: {
      heading: "Cotiza los chalecos reflectivos con el resto de la dotación",
      text: "Envíanos la cantidad por talla, el color y la clase que exige tu matriz, si la hay. Te cotizamos los chalecos junto con los uniformes, el calzado y los demás EPP del cargo.",
      whatsappMessage: "Hola, quiero cotizar chalecos reflectivos para la dotación de mi empresa.",
      label: "Cotizar por WhatsApp",
      secondaryHref: "/contacto/",
      secondaryLabel: "Escribir por el formulario de contacto",
    },
  },
  "uniformes-medicos-quirurgicos-antifluidos-diferencias": {
    updatedISO: "2026-12-24",
    updatedLabel: "24 dic 2026",
    summaryHeading: "Respuesta corta",
    summary: [
      "Uniforme médico es toda la ropa de trabajo del personal de salud: conjuntos de blusa y pantalón, batas de laboratorio y ropa de consulta.",
      "Uniforme quirúrgico (pijama quirúrgica o scrub) es el conjunto que se usa en salas de cirugía, partos, esterilización y otras áreas restringidas. No reemplaza la bata quirúrgica de barrera.",
      "Antifluido es una tela con acabado que repele salpicaduras; con ella se hacen uniformes médicos y quirúrgicos. No es una barrera certificada contra riesgo biológico.",
      "Agencias Nacionales fabrica conjuntos antifluidos, batas de laboratorio, gorros quirúrgicos y polainas, y los cotiza con despachos a todo Colombia.",
    ],
    faqs: [
      {
        question: "¿Cuál es la diferencia entre uniforme médico y uniforme quirúrgico?",
        answer:
          "Uniforme médico es la categoría general: toda la ropa de trabajo del personal de salud, como conjuntos, batas de laboratorio y ropa de consulta. El uniforme quirúrgico es un tipo de uniforme médico, un conjunto de blusa y pantalón que se usa en salas de cirugía, partos, esterilización y otras áreas restringidas, en el color que define la institución.",
      },
      {
        question: "¿Un uniforme antifluido es lo mismo que un uniforme quirúrgico?",
        answer:
          "No. Antifluido es una propiedad de la tela: un acabado que hace que los líquidos resbalen. Quirúrgico es el uso de la prenda. Un conjunto puede ser antifluido y usarse como uniforme quirúrgico, o usarse en consulta, hospitalización o laboratorio.",
      },
      {
        question: "¿El uniforme antifluido protege contra el riesgo biológico?",
        answer:
          "Repele salpicaduras, pero no es impermeable ni una barrera certificada. Cuando hay exposición a riesgo biológico, el área de SST define los elementos de protección personal que se suman, como batas desechables, delantales o guantes. El Decreto 1072 de 2015 (artículo 2.2.4.6.24) obliga al empleador a entregarlos sin costo para el trabajador.",
      },
      {
        question: "¿El empleador debe entregar uniformes médicos como dotación?",
        answer:
          "Sí, si el trabajador gana hasta dos salarios mínimos y lleva más de tres meses en la empresa: el artículo 230 del Código Sustantivo del Trabajo obliga a entregar un par de zapatos y un vestido de labor cada cuatro meses. En salud, ese vestido de labor es el uniforme del cargo.",
      },
      {
        question: "¿Se puede bordar el logo y el nombre en los uniformes antifluidos?",
        answer:
          "Sí. En Agencias Nacionales las prendas se personalizan con bordado, sublimación, DTF o serigrafía. Los pedidos personalizados tardan hasta 45 días calendario, según la prenda y la cantidad.",
      },
      {
        question: "¿Dónde comprar uniformes médicos y antifluidos para una clínica en Colombia?",
        answer:
          "Agencias Nacionales fabrica conjuntos antifluidos para hombre y dama, batas de laboratorio, gorros quirúrgicos y polainas hospitalarias desde Envigado (Antioquia), con despachos a todo Colombia. No hay pedido mínimo por producto; para envíos, la compra mínima es de $500.000.",
      },
    ],
    cta: {
      heading: "Cotiza los uniformes médicos de tu institución",
      text: "Envíanos las áreas, el color de cada una, la cantidad por talla y si llevan logo o nombre bordado. Te cotizamos conjuntos antifluidos, batas, gorros y polainas en una sola orden.",
      whatsappMessage: "Hola, quiero cotizar uniformes médicos antifluidos para mi institución.",
      label: "Cotizar por WhatsApp",
      secondaryHref: "/contacto/",
      secondaryLabel: "Escribir por el formulario de contacto",
    },
  },
  "gorros-y-redecillas-para-alimentos": {
    updatedISO: "2026-12-31",
    updatedLabel: "31 dic 2026",
    summaryHeading: "Respuesta corta",
    summary: [
      "La Resolución 2674 de 2013 (artículo 14) exige llevar el cabello recogido y cubierto totalmente con malla, gorro u otro medio efectivo. No impone material ni modelo.",
      "Redecilla de velillo o tul: ligera, para cabello corto y puestos con calor. Gorro en dacrón: tela más cerrada. Modelos largos, tipo capucha: cubren también el cuello.",
      "Con barba, bigote o patillas hace falta una cubierta adicional. Los visitantes también deben cubrirse.",
      "Agencias Nacionales cotiza 14 referencias de gorros y redecillas para plantas de alimentos, cocinas y restaurantes, con despachos a todo Colombia.",
    ],
    faqs: [
      {
        question: "¿Es obligatorio usar gorro para manipular alimentos en Colombia?",
        answer:
          "Sí. La Resolución 2674 de 2013, artículo 14, numeral 5, exige mantener el cabello recogido y cubierto totalmente mediante malla, gorro u otro medio efectivo. No obliga a un material ni a un modelo: lo que importa es que el cabello quede totalmente cubierto.",
      },
      {
        question: "¿Qué es mejor para manipular alimentos, gorro o redecilla?",
        answer:
          "Las dos opciones son válidas si cubren todo el cabello. La redecilla de velillo o tul es más ligera y sirve para puestos con calor; el gorro en dacrón da una cobertura de tela más cerrada; y los modelos largos, tipo capucha, cubren también el cuello y convienen con cabello largo o producto expuesto.",
      },
      {
        question: "¿Qué es una redecilla de velillo?",
        answer:
          "Es una redecilla hecha en velillo, una tela muy delgada y translúcida que pesa poco y deja ver si el cabello está bien recogido. Agencias Nacionales la ofrece en blanco y negro, en versión corta y en versión larga tipo capucha.",
      },
      {
        question: "¿Quien tiene barba necesita algo más que el gorro?",
        answer:
          "Sí. El mismo numeral de la Resolución 2674 de 2013 pide usar cubierta para la barba, el bigote o las patillas. El gorro no la reemplaza.",
      },
      {
        question: "¿Los visitantes de una planta de alimentos también deben cubrirse el cabello?",
        answer:
          "Sí. El artículo 14, numeral 14, pide que los visitantes cumplan todas las prácticas de higiene y usen la vestimenta y dotación adecuada, que debe suministrar la empresa.",
      },
      {
        question: "¿Dónde comprar gorros y redecillas para manipulación de alimentos en Colombia?",
        answer:
          "Agencias Nacionales, con sede en Envigado (Antioquia), cotiza 14 referencias de gorros y redecillas en dacrón, velillo, tul, lycra y franela, con despachos a todo Colombia. No hay pedido mínimo por producto; para envíos, la compra mínima es de $500.000 sumando todo el pedido.",
      },
    ],
    cta: {
      heading: "Cotiza los gorros y redecillas de tu equipo",
      text: "Envíanos cuántas personas manipulan alimentos, las áreas y las referencias que te interesan. Te cotizamos gorros y redecillas junto con los uniformes, los delantales y el calzado en una sola orden.",
      whatsappMessage: "Hola, quiero cotizar gorros y redecillas para manipulación de alimentos.",
      label: "Cotizar por WhatsApp",
      secondaryHref: "/contacto/",
      secondaryLabel: "Escribir por el formulario de contacto",
    },
  },
};

export function getArticleExtras(slug: string): ArticleExtras | undefined {
  return ARTICLE_EXTRAS[slug];
}
