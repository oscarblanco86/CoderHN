// Datos del sitio que NO dependen del idioma: marca, URLs, precio, teléfono.
// Los textos traducibles viven en src/i18n/ui.ts.

export const siteInfo = {
  name: "CoderHN",
  url: "https://coderhn.dev",
  ogImage: "/banner.webp",
  ogImageWidth: 1536,
  ogImageHeight: 1024,
  blogUrl: "https://blog.coderhn.dev",
  aiPortfolioUrl: "https://portfolio.coderhn.dev",
};

// Número armado en tiempo de build para no dejarlo literal en el código fuente.
const phone = ["5", "0", "4", "9", "8", "9", "8", "3", "5", "3", "3"].join("");

/** Enlace de WhatsApp Business con mensaje predeterminado (pásalo ya traducido). */
export const whatsapp = (message: string) => `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

export const digitalKit = { price: 180, currency: "USD" };

// URL de la demo por plantilla (id en i18n/ui.ts). Vacío = "Próximamente".
export const templateDemos: Record<string, string> = {
  techfix: "",
  cliniccare: "",
  runevent: "",
};

// Anclas de la home: iguales en ambos idiomas.
export const sectionIds = {
  services: "kit-digital",
  licenses: "licencias",
  templates: "landings",
  erp: "erp",
} as const;
