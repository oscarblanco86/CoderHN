// Fuente única de datos del sitio: textos, enlaces y catálogos.
// Edita aquí precios, productos y URLs sin tocar los componentes.

export const siteInfo = {
  name: "CoderHN",
  url: "https://coderhn.dev",
  title: "CoderHN | Infraestructura Digital y Software para tu Negocio en Honduras",
  description:
    "Dominios corporativos, correos profesionales, licencias oficiales de Microsoft, landing pages ultra-rápidas y Odoo ERP para empresas en Honduras.",
  ogImage: "/banner.webp",
  ogImageWidth: 1536,
  ogImageHeight: 1024,
  locale: "es_HN",
  blogUrl: "https://blog.coderhn.dev",
};

// Número armado en tiempo de build para no dejarlo literal en el código fuente.
const phone = ["5", "0", "4", "9", "8", "9", "8", "3", "5", "3", "3"].join("");

export const whatsapp = (message = "Hola CoderHN, me interesa saber más sobre sus servicios") =>
  `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

export const navItems = [
  { name: "Servicios", href: "/#kit-digital" },
  { name: "Licencias", href: "/#licencias" },
  { name: "Landings", href: "/#landings" },
  { name: "ERP / Odoo", href: "/#erp" },
  { name: "Blog", href: siteInfo.blogUrl, external: true },
];

export const digitalKit = {
  price: 180,
  currency: "USD",
  features: [
    { title: "Dominio .com por 1 año", detail: "Registro y gestión completa a nombre de tu empresa." },
    { title: "Hasta 5 correos corporativos", detail: "contacto@tuempresa.com, ventas@, soporte@…" },
    { title: "Autenticación DNS anti-spam", detail: "SPF, DKIM y DMARC configurados para que tus correos lleguen a la bandeja de entrada." },
    { title: "Landing page ultra-rápida", detail: "Sitio estático de presentación, optimizado para móvil y Google." },
  ],
};

export const licenses = [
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
    detail: "Apps de Office, 1 TB en OneDrive y Teams para todo tu equipo.",
  },
];

// demoUrl vacío = se muestra como "Próximamente".
export const templates = [
  {
    sector: "Servicios Técnicos",
    title: "TechFix",
    detail: "Talleres, soporte IT y reparaciones: catálogo de servicios, agenda y contacto directo.",
    stack: ["Astro", "Tailwind", "WhatsApp CTA"],
    demoUrl: "",
  },
  {
    sector: "Clínicas",
    title: "ClinicCare",
    detail: "Consultorios y clínicas: especialidades, médicos, horarios y reserva de citas.",
    stack: ["Astro", "SEO local", "Formulario"],
    demoUrl: "",
  },
  {
    sector: "Eventos Deportivos",
    title: "RunEvent",
    detail: "Maratones y carreras: rutas, categorías, inscripción y resultados.",
    stack: ["Astro", "Mapas", "Calculadoras"],
    demoUrl: "",
  },
];

export const erpModules = [
  { name: "Inventario", detail: "Stock en tiempo real, múltiples bodegas y alertas de reabastecimiento." },
  { name: "Facturación local", detail: "Facturas adaptadas a la normativa SAR de Honduras." },
  { name: "Punto de Venta", detail: "POS táctil que funciona incluso sin conexión y sincroniza al volver." },
  { name: "CRM", detail: "Embudo de ventas, seguimiento de clientes y cotizaciones en un solo lugar." },
];

export const aiGuides = [
  {
    title: "IA local con Ollama para tu PYME",
    detail: "Ejecuta modelos open-source en tu propio servidor, sin enviar datos de clientes a terceros.",
    href: siteInfo.blogUrl,
    level: "Introducción",
  },
  {
    title: "Asistente interno con tus documentos",
    detail: "Conecta manuales y políticas de tu empresa a un modelo local para responder preguntas del equipo.",
    href: siteInfo.blogUrl,
    level: "Intermedio",
  },
  {
    title: "Automatiza la atención al cliente",
    detail: "Clasifica correos y mensajes con IA y deriva cada caso a la persona correcta.",
    href: siteInfo.blogUrl,
    level: "Práctico",
  },
];
