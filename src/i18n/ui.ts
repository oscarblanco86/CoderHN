// Diccionario de traducciones ES / EN.
// Todo el texto visible del sitio vive aquí; los componentes solo leen `t`.
// Datos que no dependen del idioma (precio, teléfono, URLs) están en consts/site-info.ts.

export const languages = { es: "Español", en: "English" } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = "es";

const es = {
  meta: {
    title: "CoderHN | Infraestructura Digital y Software para tu Negocio en Honduras",
    description:
      "Dominios corporativos, correos profesionales, licencias originales de Windows y Office, landing pages ultra-rápidas y Odoo ERP para empresas en Honduras.",
    ogLocale: "es_HN",
    ogImageAlt: "CoderHN — Infraestructura digital",
  },

  nav: {
    services: "Servicios",
    licenses: "Licencias",
    templates: "Landings",
    erp: "ERP / Odoo",
    aiPortfolio: "Soluciones IA",
    blog: "Blog",
    privacy: "Privacidad",
  },

  header: {
    mainNav: "Principal",
    homeLabel: "inicio",
    cta: "Contacto Directo",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    themeToLight: "Cambiar a modo claro",
    themeToDark: "Cambiar a modo oscuro",
    switchLang: "Read this site in English",
  },

  wa: {
    default: "Hola CoderHN, me interesa información sobre el Kit de Presencia Digital.",
    kitActivate: (price: number, currency: string) =>
      `Hola CoderHN, quiero activar el Kit de Presencia Digital ($${price} ${currency}).`,
    license: (name: string) => `Hola CoderHN, quiero cotizar una licencia de ${name}.`,
    template: (title: string, sector: string) => `Hola CoderHN, me interesa la plantilla ${title} (${sector}).`,
    erp: "Hola CoderHN, quiero una demo de Odoo ERP para mi empresa.",
  },

  hero: {
    badge: "Agencia de ingeniería digital · Honduras",
    titleStart: "Kit de Presencia e",
    titleHighlight: "Infraestructura Digital",
    titleEnd: "para tu Negocio",
    subtitle:
      "Transformamos la presencia de tu empresa con dominios corporativos, correos profesionales, licencias originales y software a la medida.",
    primaryCta: "Cotizar Kit Digital",
    secondaryCta: "Ver Servicios",
  },

  kit: {
    eyebrow: "// 01 · Kit de Presencia Digital",
    title: "Todo lo que tu empresa necesita para verse profesional",
    subtitle: "Un solo paquete, un solo precio. Tu marca con dominio propio, correo corporativo y sitio web en 24 horas.",
    priceNote: "Pago único · primer año",
    localCurrency: "o su equivalente en Lempiras",
    cta: "Activar en 24 horas",
    features: [
      { title: "Dominio .com por 1 año", detail: "Registro y gestión completa a nombre de tu empresa." },
      { title: "Hasta 5 correos corporativos", detail: "contacto@tuempresa.com, ventas@, soporte@…" },
      {
        title: "Autenticación DNS anti-spam",
        detail: "SPF, DKIM y DMARC configurados para que tus correos lleguen a la bandeja de entrada.",
      },
      { title: "Landing page ultra-rápida", detail: "Sitio estático de presentación, optimizado para móvil y Google." },
    ],
  },

  licenses: {
    eyebrow: "// 02 · Licencias Digitales Originales",
    title: "Software original con activación digital",
    notice:
      "Protege tu empresa contra ransomware y brechas de seguridad. Licencias 100% originales con garantía de activación respaldada por CoderHN.",
    cta: "Cotizar licencia",
    items: [
      {
        name: "Windows 11 Pro",
        vendor: "Microsoft",
        tag: "Recomendado",
        detail: "BitLocker, Hyper-V y seguridad empresarial con soporte vigente.",
      },
      {
        name: "Windows 10 Pro",
        vendor: "Microsoft",
        tag: "Migración",
        detail: "Windows 10 finalizó su soporte en oct. 2025: te asesoramos para migrar a Windows 11.",
      },
      {
        name: "Office 2024 Profesional",
        vendor: "Microsoft",
        tag: "Pago único",
        detail: "Word, Excel, PowerPoint y Outlook con licencia perpetua.",
      },
      {
        name: "Microsoft 365 Empresa",
        vendor: "Microsoft",
        tag: "Suscripción",
        detail: "Suscripción por usuario con apps de Office, 1 TB en OneDrive y Teams. Te asesoramos en el plan y la configuración.",
      },
    ],
  },

  templates: {
    eyebrow: "// 03 · Portafolio de Demos y Plantillas Web",
    title: "Plantillas web listas para tu sector",
    subtitle:
      "Sitios estáticos que cargan en milisegundos y puntúan 100/100 en Lighthouse. Elige una base y la adaptamos a tu marca.",
    liveDemo: "Ver demo en vivo",
    comingSoon: "Demo próximamente",
    want: "La quiero",
    items: [
      {
        id: "techfix",
        title: "TechFix",
        sector: "Servicios Técnicos",
        detail: "Talleres, soporte IT y reparaciones: catálogo de servicios, agenda y contacto directo.",
        stack: ["Astro", "Tailwind", "WhatsApp CTA"],
      },
      {
        id: "cliniccare",
        title: "ClinicCare",
        sector: "Clínicas",
        detail: "Consultorios y clínicas: especialidades, médicos, horarios y reserva de citas.",
        stack: ["Astro", "SEO local", "Formulario"],
      },
      {
        id: "runevent",
        title: "RunEvent",
        sector: "Eventos Deportivos",
        detail: "Maratones y carreras: rutas, categorías, inscripción y resultados.",
        stack: ["Astro", "Mapas", "Calculadoras"],
      },
    ],
  },

  erp: {
    eyebrow: "// 04 · Odoo ERP y Soluciones Empresariales",
    title: "Automatiza tu operación con Odoo ERP & Cloud",
    subtitle:
      "Deja las hojas de cálculo. Implementamos, configuramos y alojamos Odoo para que inventario, ventas y facturación hablen el mismo idioma.",
    cta: "Solicitar demo",
    modules: [
      { name: "Inventario", detail: "Stock en tiempo real, múltiples bodegas y alertas de reabastecimiento." },
      { name: "Facturación local", detail: "Facturas adaptadas a la normativa SAR de Honduras." },
      { name: "Punto de Venta", detail: "POS táctil que funciona incluso sin conexión y sincroniza al volver." },
      { name: "CRM", detail: "Embudo de ventas, seguimiento de clientes y cotizaciones en un solo lugar." },
    ],
  },

  ai: {
    eyebrow: "// 05 · Centro de Innovación & IA",
    title: "IA local para emprendedores",
    subtitle: "Guías prácticas para usar modelos open-source en tu PYME, con tus datos bajo tu control.",
    commandLabel: "Ejemplo de comando",
    commandPrompt: "Resume las ventas de esta semana",
    readGuide: "Leer guía",
    guides: [
      {
        title: "IA local con Ollama para tu PYME",
        detail: "Ejecuta modelos open-source en tu propio servidor, sin enviar datos de clientes a terceros.",
        level: "Introducción",
      },
      {
        title: "Asistente interno con tus documentos",
        detail: "Conecta manuales y políticas de tu empresa a un modelo local para responder preguntas del equipo.",
        level: "Intermedio",
      },
      {
        title: "Automatiza la atención al cliente",
        detail: "Clasifica correos y mensajes con IA y deriva cada caso a la persona correcta.",
        level: "Práctico",
      },
    ],
  },

  footer: {
    navLabel: "Pie de página",
    blogPitch: "¿Eres desarrollador o reclutador? Explora nuestro blog de ingeniería y proyectos Open Source",
    blogCta: "Ir al blog",
    madeIn: "Hecho en Honduras con Astro",
  },

  legal: {
    licensing:
      "Licencias: CoderHN comercializa únicamente licencias de software originales para activación digital. No distribuimos, instalamos ni damos soporte a software sin licencia, claves no autorizadas ni herramientas de activación ilegítimas.",
    trademarks:
      "Marcas: Windows, Office, Microsoft 365 y Odoo son marcas de sus respectivos titulares. Su mención es solo descriptiva y no implica patrocinio, afiliación ni relación de distribución autorizada con sus titulares.",
    copyright:
      "Derechos de autor: el contenido, diseño y código de este sitio y de nuestras plantillas están protegidos. Prohibida su reproducción total o parcial sin autorización escrita.",
    academic:
      "Los cálculos y fórmulas deportivas en nuestros repositorios educativos (incluyendo VDOT y zonas Karvonen) se utilizan exclusivamente con fines académicos e investigativos, respetando los derechos de propiedad intelectual de sus autores.",
  },
};

export type Dictionary = typeof es;

const en: Dictionary = {
  meta: {
    title: "CoderHN | Digital Infrastructure & Software for Your Business in Honduras",
    description:
      "Corporate domains, professional email, genuine Windows and Office licenses, ultra-fast landing pages and Odoo ERP for businesses in Honduras.",
    ogLocale: "en_US",
    ogImageAlt: "CoderHN — Digital infrastructure",
  },

  nav: {
    services: "Services",
    licenses: "Licenses",
    templates: "Templates",
    erp: "ERP / Odoo",
    aiPortfolio: "AI Solutions",
    blog: "Blog",
    privacy: "Privacy (ES)",
  },

  header: {
    mainNav: "Main",
    homeLabel: "home",
    cta: "Direct Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    themeToLight: "Switch to light mode",
    themeToDark: "Switch to dark mode",
    switchLang: "Ver este sitio en español",
  },

  wa: {
    default: "Hello CoderHN, I am interested in the Digital Presence Kit.",
    kitActivate: (price, currency) =>
      `Hello CoderHN, I want to activate the Digital Presence Kit ($${price} ${currency}).`,
    license: (name) => `Hello CoderHN, I would like a quote for a ${name} license.`,
    template: (title, sector) => `Hello CoderHN, I am interested in the ${title} template (${sector}).`,
    erp: "Hello CoderHN, I would like an Odoo ERP demo for my company.",
  },

  hero: {
    badge: "Digital engineering agency · Honduras",
    titleStart: "Digital Presence &",
    titleHighlight: "Infrastructure Kit",
    titleEnd: "for Your Business",
    subtitle:
      "We transform your company's presence with corporate domains, professional email, genuine licenses and custom software.",
    primaryCta: "Get a Kit Quote",
    secondaryCta: "View Services",
  },

  kit: {
    eyebrow: "// 01 · Digital Presence Kit",
    title: "Everything your business needs to look professional",
    subtitle: "One package, one price. Your brand with its own domain, corporate email and website in 24 hours.",
    priceNote: "One-time payment · first year",
    localCurrency: "or the equivalent in Lempiras",
    cta: "Activate in 24 hours",
    features: [
      { title: ".com domain for 1 year", detail: "Full registration and management in your company's name." },
      { title: "Up to 5 corporate mailboxes", detail: "contact@yourcompany.com, sales@, support@…" },
      {
        title: "Anti-spam DNS authentication",
        detail: "SPF, DKIM and DMARC configured so your emails land in the inbox.",
      },
      { title: "Ultra-fast landing page", detail: "Static showcase site, optimized for mobile and Google." },
    ],
  },

  licenses: {
    eyebrow: "// 02 · Genuine Digital Licenses",
    title: "Genuine software with digital activation",
    notice:
      "Protect your business against ransomware and security breaches. 100% genuine licenses with an activation guarantee backed by CoderHN.",
    cta: "Get a quote",
    items: [
      {
        name: "Windows 11 Pro",
        vendor: "Microsoft",
        tag: "Recommended",
        detail: "BitLocker, Hyper-V and business-grade security with active support.",
      },
      {
        name: "Windows 10 Pro",
        vendor: "Microsoft",
        tag: "Migration",
        detail: "Windows 10 reached end of support in Oct 2025: we help you migrate to Windows 11.",
      },
      {
        name: "Office 2024 Professional",
        vendor: "Microsoft",
        tag: "One-time",
        detail: "Word, Excel, PowerPoint and Outlook with a perpetual license.",
      },
      {
        name: "Microsoft 365 Business",
        vendor: "Microsoft",
        tag: "Subscription",
        detail: "Per-user subscription with Office apps, 1 TB of OneDrive and Teams. We help you choose the plan and set it up.",
      },
    ],
  },

  templates: {
    eyebrow: "// 03 · Web Templates & Showcase",
    title: "Web templates ready for your industry",
    subtitle:
      "Static sites that load in milliseconds and score 100/100 on Lighthouse. Pick a base and we adapt it to your brand.",
    liveDemo: "View live demo",
    comingSoon: "Demo coming soon",
    want: "I want it",
    items: [
      {
        id: "techfix",
        title: "TechFix",
        sector: "Technical Services",
        detail: "Repair shops, IT support and repairs: service catalog, scheduling and direct contact.",
        stack: ["Astro", "Tailwind", "WhatsApp CTA"],
      },
      {
        id: "cliniccare",
        title: "ClinicCare",
        sector: "Clinics",
        detail: "Practices and clinics: specialties, doctors, hours and appointment booking.",
        stack: ["Astro", "Local SEO", "Forms"],
      },
      {
        id: "runevent",
        title: "RunEvent",
        sector: "Sports Events",
        detail: "Marathons and races: routes, categories, registration and results.",
        stack: ["Astro", "Maps", "Calculators"],
      },
    ],
  },

  erp: {
    eyebrow: "// 04 · Odoo ERP & Business Solutions",
    title: "Automate your operations with Odoo ERP & Cloud",
    subtitle:
      "Ditch the spreadsheets. We implement, configure and host Odoo so inventory, sales and invoicing speak the same language.",
    cta: "Request a demo",
    modules: [
      { name: "Inventory", detail: "Real-time stock, multiple warehouses and restock alerts." },
      { name: "Local invoicing", detail: "Invoices compliant with Honduras SAR regulations." },
      { name: "Point of Sale", detail: "Touch POS that works offline and syncs when you reconnect." },
      { name: "CRM", detail: "Sales pipeline, customer follow-up and quotes in one place." },
    ],
  },

  ai: {
    eyebrow: "// 05 · Innovation & AI Hub",
    title: "Local AI for entrepreneurs",
    subtitle: "Hands-on guides to run open-source models in your SMB, with your data under your control.",
    commandLabel: "Example command",
    commandPrompt: "Summarize this week's sales",
    readGuide: "Read guide",
    guides: [
      {
        title: "Local AI with Ollama for your SMB",
        detail: "Run open-source models on your own server without sending customer data to third parties.",
        level: "Intro",
      },
      {
        title: "Internal assistant over your documents",
        detail: "Connect your company manuals and policies to a local model to answer team questions.",
        level: "Intermediate",
      },
      {
        title: "Automate customer support",
        detail: "Classify emails and messages with AI and route each case to the right person.",
        level: "Hands-on",
      },
    ],
  },

  footer: {
    navLabel: "Footer",
    blogPitch: "Are you a developer or recruiter? Explore our engineering blog and Open Source projects",
    blogCta: "Go to blog",
    madeIn: "Made in Honduras with Astro",
  },

  legal: {
    licensing:
      "Licensing: CoderHN sells only genuine software licenses for digital activation. We do not distribute, install or support unlicensed software, unauthorized keys or illegitimate activation tools.",
    trademarks:
      "Trademarks: Windows, Office, Microsoft 365 and Odoo are trademarks of their respective owners. They are mentioned for descriptive purposes only and do not imply sponsorship, affiliation or an authorized distribution relationship with their owners.",
    copyright:
      "Copyright: the content, design and code of this site and our templates are protected. Reproduction in whole or in part without written permission is prohibited.",
    academic:
      "Sports calculations and formulas in our educational repositories (including VDOT and Karvonen zones) are used exclusively for academic and research purposes, respecting their authors' intellectual property rights.",
  },
};

export const ui: Record<Lang, Dictionary> = { es, en };
