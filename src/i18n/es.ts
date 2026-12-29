import type { Dictionary } from "./en";

// Typed as `Dictionary`, so any key added to `en.ts` and forgotten here is a
// compile error instead of an English string leaking into the Spanish site.
export const es: Dictionary = {
  meta: {
    title: "FAIO — Estudio de Branding",
    description:
      "FAIO es un estudio de branding que ayuda a empresas ambiciosas a construir identidades que se recuerdan — desde la estrategia hasta la ejecución.",
  },

  langSwitcher: {
    label: "Idioma",
    en: "English",
    es: "Español",
    enShort: "EN",
    esShort: "ES",
  },

  nav: {
    work: "Trabajo",
    process: "Método",
    services: "Servicios",
    about: "Estudio",
    contact: "Contacto",
    cta: "Hablemos",
    menu: "Menú",
    closeMenu: "Cerrar menú",
    ctaShort: "Comenzar",
  },

  hero: {
    eyebrow: "Estudio de branding — Estrategia primero",
    titleLine1: "Sin estrategia,",
    titleHighlight: "el diseño es decoración.",
    titleLine2: "",
    body: "Sin sistema, la marca se fragmenta. Sin claridad, no hay escalabilidad. Diseñamos identidades que funcionan como sistema: reglas claras para que la marca se mantenga coherente en cada punto de contacto, aunque la aplique otro equipo.",
    ctaPrimary: "Comenzar un proyecto",
    ctaSecondary: "Ver nuestro trabajo",
    scroll: "Desliza",
  },

  work: {
    eyebrow: "Trabajo seleccionado",
    titleLine1: "Resultados, no",
    titleLine2: "solo estética.",
    note: "Cada proyecto parte de un problema de negocio. El trabajo visual viene después de resolverlo.",
    viewCase: "Ver caso de estudio →",
  },

  process: {
    eyebrow: "Cómo trabajamos",
    titleLine1: "Un proceso hecho",
    titleLine2: "para reducir riesgos.",
    steps: [
      {
        num: "01",
        title: "Descubrimiento",
        desc: "Conocemos tu negocio, tu audiencia y lo que te hace diferente. Entrevistas, auditorías e investigación — para construir sobre hechos, no sobre supuestos.",
        duration: "1–2 semanas",
      },
      {
        num: "02",
        title: "Estrategia",
        desc: "Antes de que el diseño toque una pantalla, definimos tu posicionamiento, tu voz de marca y la dirección visual. Esta es la base sobre la que se construye todo.",
        duration: "1–2 semanas",
      },
      {
        num: "03",
        title: "Diseño",
        desc: "Construimos tu sistema de identidad — logo, tipografía, color, principios de movimiento y cada punto de contacto con tu audiencia.",
        duration: "3–5 semanas",
      },
      {
        num: "04",
        title: "Entrega",
        desc: "Manual de marca completo, librerías de archivos y soporte de implementación. Te vas con todo lo necesario para gestionar la marca — y un equipo al que llamar cuando crezcas.",
        duration: "1 semana",
      },
    ],
    footnote: {
      pre: "Duración total: normalmente ",
      strong: "8–12 semanas",
      post: " desde el kickoff hasta la entrega final.",
    },
  },

  about: {
    since: "Desde 2019",
    studio: "FAIO Studio",
    badgeStat: "40+",
    badgeLabel: "marcas lanzadas",
    eyebrow: "Sobre el estudio",
    titleLine1: "Pensamos antes",
    titleLine2: "de dibujar.",
    paragraphs: [
      "FAIO es un estudio de branding boutique fundado sobre una sola convicción: que el diseño sin estrategia es decoración. Marcas de consumo entrando en nuevas categorías y fundadores que saben exactamente quiénes son — solo necesitan que el mundo también lo vea.",
      "Somos un equipo pequeño por decisión propia. Cada proyecto recibe atención senior desde el primer día. Nada de traspasos a diseñadores junior a las seis semanas. Hablas con las personas que hacen el trabajo.",
      "Nuestro proceso es riguroso y nuestras opiniones son firmes. Te vamos a contradecir cuando algo no esté bien — porque nuestro trabajo es proteger tu marca, no hacerte sentir cómodo.",
    ],
    stats: [
      { stat: "40+", label: "Marcas construidas" },
      { stat: "8", label: "Industrias" },
      { stat: "92%", label: "Retención de clientes" },
    ],
  },

  // Prices are currently hidden site-wide (grep "hidden-prices").
  // Prices are quoted in CLP here and in USD in `en.ts` — they are separate
  // price lists, not a live conversion. Current figures were derived at roughly
  // 950 CLP/USD and rounded. When one list changes, change the other:
  //   Identidad de Marca  $17.000.000  <->  From $18k
  //   Estrategia de Marca  $7.500.000  <->  From $8k
  //   Diseño Digital      $21.000.000  <->  From $22k
  //   Brand Sprint         $4.300.000  <->  $4,500   (also in `contact.bullets`)
  services: {
    eyebrow: "Qué ofrecemos",
    titleLine1: "Dimensionado a lo que",
    titleLine2: "realmente necesitas.",
    popular: "Más popular",
    quote: "Pedir cotización →",
    items: [
      {
        title: "Identidad de Marca",
        // hidden-prices: restore with the price block in Services.astro
        // pricePrefix: "Desde",
        // priceAmount: "$17.000.000",
        desc: "Sistema de logo, tipografía, color, manual de marca y librería de recursos. Todo para construir y mantener una identidad consistente.",
        features: ["Logo y variantes", "Color y tipografía", "Manual de marca", "Librería de recursos"],
      },
      {
        title: "Estrategia de Marca",
        // hidden-prices: restore with the price block in Services.astro
        // pricePrefix: "Desde",
        // priceAmount: "$7.500.000",
        desc: "Posicionamiento, marco de mensajes y guía de voz. Para empresas que necesitan saber quiénes son antes de diseñar nada.",
        features: ["Posicionamiento", "Marco de mensajes", "Voz y tono", "Auditoría competitiva"],
      },
      {
        title: "Diseño Digital",
        // hidden-prices: restore with the price block in Services.astro
        // pricePrefix: "Desde",
        // priceAmount: "$21.000.000",
        desc: "Diseño de sitios web, sistemas de UI e implementación digital de la marca. Guiado por estrategia y construido para convertir.",
        features: ["Diseño de sitio web", "Sistema de UI y componentes", "Especificaciones responsive", "Entrega a desarrollo"],
      },
      {
        title: "Contenido de Marca",
        // hidden-prices: no price defined yet for this service.
        desc: "Reels, shorts, videos y anuncios en video producidos sobre tu identidad y tu voz. La estrategia define qué decir; el sistema visual, cómo se ve en cada formato.",
        features: ["Reels y shorts", "Video de marca", "Anuncios en video", "Plantillas y guía de contenido"],
      },
      /* hidden-sprint: Brand Sprint is parked. Restore this entry, its
         `contact.form.serviceOptions.sprint` option, and switch the services
         grid in Services.astro back to four columns.
      {
        title: "Brand Sprint",
        pricePrefix: "",
        priceAmount: "$4.300.000",
        desc: "Un proyecto enfocado de 2 semanas para fundadores en etapa temprana. Posicionamiento base + una dirección visual para avanzar.",
        features: ["Plazo de 2 semanas", "Borrador de posicionamiento", "Dirección visual", "1 ronda de revisión"],
      },
      */
    ],
    footnote: {
      pre: "¿No sabes cuál te sirve? ",
      link: "Conversemos",
      post: " — lo dimensionamos juntos.",
    },
  },

  testimonials: {
    eyebrow: "Lo que dicen los clientes",
    titleLine1: "No nos creas",
    titleLine2: "solo a nosotros.",
    items: [
      {
        quote:
          "FAIO no solo diseñó un logo — descubrieron lo que de verdad queríamos decir y construyeron todo alrededor de eso. Incluso cambió la forma en que hablamos de nosotros mismos internamente.",
        author: "Sara M.",
        role: "Cofundadora, Orka",
        initial: "S",
      },
      {
        quote:
          "Habíamos trabajado con otros dos estudios antes de FAIO. La diferencia fue la estrategia por delante. Cuando vimos los conceptos de diseño, ya se sentían inevitables.",
        author: "James R.",
        role: "CMO, Meridian Group",
        initial: "J",
      },
      {
        quote:
          "Rápidos, precisos y sin necesidad de supervisión. Hicieron las preguntas correctas y avanzaron solos. La marca que entregaron es mejor que la que tenía en la cabeza.",
        author: "Lena K.",
        role: "Fundadora, Halo",
        initial: "L",
      },
    ],
  },

  contact: {
    eyebrow: "Comenzar un proyecto",
    titleLine1: "Construyamos algo",
    titleHighlight: "que se recuerde.",
    body: "Cuéntanos sobre tu proyecto. Te respondemos en menos de 48 horas con una evaluación breve y, si encaja, una llamada para presentarte una propuesta.",
    bullets: [
      // hidden-prices: this quoted the Brand Sprint price, so it goes with both.
      // { pre: "Los proyectos parten en ", strong: "$4.300.000", post: "" },
      { pre: "Respuesta en menos de ", strong: "48 horas", post: "" },
      { pre: "Llamada de descubrimiento de 30 min gratis", strong: "", post: "" },
    ],
    form: {
      name: "Nombre",
      namePlaceholder: "Tu nombre",
      company: "Empresa",
      companyPlaceholder: "Tu empresa",
      email: "Email",
      emailPlaceholder: "tu@empresa.com",
      service: "Servicio",
      servicePlaceholder: "¿Qué estás buscando?",
      serviceOptions: {
        identity: "Identidad de Marca",
        strategy: "Estrategia de Marca",
        digital: "Diseño Digital",
        content: "Contenido de Marca",
        // hidden-sprint: no Brand Sprint card, so nothing to pick here.
        // sprint: "Brand Sprint",
        unsure: "Aún no lo sé",
      },
      message: "Brief",
      messagePlaceholder: "Cuéntanos sobre tu marca, tus objetivos y tus plazos...",
      optional: "Opcional",
      submit: "Enviar consulta →",
      submitting: "Enviando…",
      errors: {
        name: "Cuéntanos tu nombre.",
        email: "Ingresa un email válido.",
        service: "Elige qué estás buscando.",
        message: "Con una o dos líneas sobre el proyecto basta.",
        network: "Algo falló de nuestro lado — vuelve a intentarlo en un momento.",
      },
      success: {
        title: "Consulta enviada.",
        body: "Gracias — ya la tenemos. Te respondemos en menos de 48 horas.",
        again: "Enviar otra",
      },
    },
  },

  footer: {
    tagline: "Estudio de branding — Estrategia primero",
    rights: "Todos los derechos reservados.",
  },

  // Caso — plantilla (Figma 11:209). Los textos de los capítulos son el
  // placeholder de la plantilla hasta que cada caso tenga su contenido real.
  caseStudy: {
    back: "← Volver al trabajo",
    chapter: "Capítulo",
    ficha: {
      client: "Cliente",
      sector: "Sector",
      services: "Servicios",
      year: "Año",
    },
    chapters: {
      contexto: {
        meta: "El punto de partida",
        title: "Contexto",
        lead: "El problema, en una frase que el cliente reconocería como suya.",
        body: [
          "Qué pasaba con la marca antes del proyecto: síntomas, causas y lo que estaba en juego.",
          "Cierra con el diagnóstico: el problema real que el sistema viene a resolver, que no siempre es el que el cliente pidió.",
        ],
      },
      estrategia: {
        meta: "Las decisiones",
        title: "Estrategia",
        decisions: [
          { index: "D.01", title: "Propósito", desc: "Para qué existe la marca, en una línea." },
          { index: "D.02", title: "Posicionamiento", desc: "Qué lugar ocupa frente a sus alternativas." },
          { index: "D.03", title: "Atributos", desc: "Tres o cuatro rasgos, ordenados por jerarquía." },
        ],
        tension: "La tensión central del proyecto y cómo se resolvió: qué carga cada elemento del sistema.",
      },
      identidad: {
        meta: "Lo que se ve",
        title: "Identidad",
        photos: ["Logotipo — versión principal", "Paleta de color", "Tipografía"],
      },
      sistema: {
        meta: "Lo que lo sostiene",
        title: "Sistema",
        photo: "Retícula, componentes y marcadores de marca",
        rules: [
          { index: "R1", title: "Regla verificable", desc: "Una regla del manual que se responde con sí o no." },
          { index: "R2", title: "Regla verificable", desc: "Qué elemento hace reconocible la marca sin el logo." },
          { index: "R3", title: "Regla verificable", desc: "Un uso incorrecto, mostrado con la misma jerarquía que el correcto." },
        ],
      },
      aplicacion: {
        meta: "Donde vive",
        title: "Aplicación",
        photos: ["Sitio web", "Redes sociales", "Impresos / espacio"],
        wide: "Pieza audiovisual — fotograma",
      },
      resultado: {
        meta: "Lo que cambió",
        title: "Resultado",
        metrics: [
          { value: "00", label: "Métrica por confirmar" },
          { value: "00", label: "Métrica por confirmar" },
          { value: "00", label: "Métrica por confirmar" },
        ],
        quote: "«Cita del cliente: qué puede hacer hoy la marca que antes no podía.»",
        author: "Nombre, cargo — Empresa",
      },
    },
    next: {
      label: "Siguiente caso",
      cta: "Ver caso",
    },
  },
  landing: {
    brand: { line1: "Estudio creativo", line2: "Santiago, CL" },
    hero: {
      metaLeft: "FAIO — Estudio creativo",
      metaRight: "(SCL)",
      photo: "Foto B/N — estudio / equipo",
      photoAlt: "El equipo, a contraluz, revisa impresiones extendidas sobre una mesa frente a un muro de hormigón",
      quote: "Sin estrategia, el diseño es decoración.",
      whatWeDo: "(Qué hacemos)",
      location: "Santiago, CL",
      services: [
        { name: "1. Estrategia", items: ["Diagnóstico", "Propósito", "Posicionamiento"] },
        { name: "2. Identidad", items: ["Logotipo", "Color", "Tipografía"] },
        { name: "3. Sistema", items: ["Reglas", "Componentes", "Implementación"] },
      ],
      body: "No diseñamos piezas aisladas. Diseñamos sistemas de marca que se sostienen en el uso real.",
      ctaPrimary: "Ver proyectos",
      ctaSecondary: "Hablemos",
    },
    marquee: ["Estrategia", "Identidad", "Sistema", "Implementación"],
    work: {
      label: "Portafolio",
      meta: "{n} casos",
      title: "Trabajo seleccionado",
    },
    method: {
      label: "Método",
      meta: "5 pasos",
      title: "De la estrategia a la ejecución",
      steps: [
        { title: "Contexto y diagnóstico", desc: "Entendemos el negocio, la audiencia y el problema real antes de abrir Figma." },
        { title: "Definición estratégica", desc: "Propósito, posicionamiento, arquetipo y atributos: las decisiones que sostienen todo lo demás." },
        { title: "Identidad visual", desc: "Logotipo, color y tipografía derivados de la estrategia, no del gusto." },
        { title: "Sistema visual y reglas", desc: "Componentes y reglas verificables, para que la marca no dependa de quien la ejecuta." },
        { title: "Implementación", desc: "Digital o audiovisual: llevamos el sistema a los soportes donde la marca vive." },
      ],
    },
    philosophy: {
      tag: "Filosofía",
      meta: "Nuestra mentalidad",
      title: ["También", "el error", "construye."],
      body: "Equivocarse es parte del método: caer, aprender y corregir. Es a través del error que avanzamos a la solución.",
    },
    deliverables: {
      label: "Qué entregamos",
      meta: "6 entregables",
      title: "Lo que recibes",
      items: [
        { title: "Estrategia de marca", desc: "Documento de propósito, posicionamiento, arquetipo y atributos." },
        { title: "Identidad visual", desc: "Logotipo, paleta, tipografía y recursos gráficos." },
        { title: "Manual y sistema", desc: "Reglas verificables, componentes y plantillas listas para usar." },
        { title: "Sitio web", desc: "Diseño e implementación sobre el mismo sistema de tokens." },
        { title: "Audiovisual", desc: "Pre y post producción: guion, edición y motion." },
        { title: "Redes sociales", desc: "Kit de plantillas y lineamientos de contenido." },
      ],
    },
    studio: {
      label: "Estudio",
      meta: "Santiago, CL",
      title: "Estudio creativo en Santiago",
      photo: "Foto B/N — arquitectura brutalista / Santiago, alto contraste",
      photoAlt: "Edificios de Santiago entre cables eléctricos, con la cordillera nevada al fondo",
      body: "Trabajamos con startups tecnológicas, proyectos educativos, fintech y healthtech, eventos culturales y marcas en proceso de profesionalización.",
      disciplines: ["Identidad visual de marca", "Pre y post producción audiovisual", "Redes sociales"],
      cta: "Conoce el estudio",
      clients: "Marcas con las que trabajamos",
    },
    contact: {
      meta: "(Contacto)",
      site: "faio.cl",
      title: "Hablemos.",
      body: "Cuéntanos en qué etapa está tu marca y qué necesita resolver.",
      cta: "Escribir a FAIO",
      close: "Cerrar",
    },
    footer: {
      nav: "Navegación",
      contact: "Contacto",
      social: "Redes",
      city: "Santiago de Chile",
      studio: "FAIO — Estudio creativo",
      tagline: "Sistemas, no piezas.",
    },
  },
};
