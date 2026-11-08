import { defaultLang, languages, ui, type Lang } from "./ui";

/** Normaliza `Astro.currentLocale` (o cualquier string) a un idioma soportado. */
export function getLang(locale: string | undefined): Lang {
  return locale && locale in languages ? (locale as Lang) : defaultLang;
}

export function useTranslations(lang: Lang) {
  return ui[lang];
}

/** Ruta de inicio de cada idioma: español en la raíz, inglés bajo /en/. */
export function homePath(lang: Lang): string {
  return lang === defaultLang ? "/" : `/${lang}/`;
}

export function otherLang(lang: Lang): Lang {
  return lang === "es" ? "en" : "es";
}
