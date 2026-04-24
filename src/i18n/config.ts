export const LOCALES = ["pl", "uk", "en", "de"] as const;
export type AppLocale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: AppLocale = "pl";

export function isAppLocale(value: string | null | undefined): value is AppLocale {
  return value !== undefined && value !== null && (LOCALES as readonly string[]).includes(value);
}

/** Open Graph / HTML locale codes */
export const OG_LOCALE: Record<AppLocale, string> = {
  pl: "pl_PL",
  uk: "uk_UA",
  en: "en_US",
  de: "de_DE",
};

/** JSON-LD `inLanguage` */
export const SCHEMA_LANG: Record<AppLocale, string> = {
  pl: "pl-PL",
  uk: "uk-UA",
  en: "en-US",
  de: "de-DE",
};
