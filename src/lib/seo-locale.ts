import { BASE_URL } from "~/lib/seo";
import type { AppLocale } from "~/i18n/config";
import { LOCALES } from "~/i18n/config";

/** Pełny URL kanoniczny z prefiksem języka. `path` bez locale, np. `/` lub `/blog/slug`. */
export function canonicalLocale(locale: AppLocale, path: string): string {
  const tail = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `${BASE_URL}/${locale}${tail}`;
}

/** `alternates.languages` dla hreflang (+ `x-default` → polski). */
export function languageAlternates(path: string): Record<string, string> {
  const tail = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  const out: Record<string, string> = {};
  for (const loc of LOCALES) {
    out[loc] = `${BASE_URL}/${loc}${tail}`;
  }
  out["x-default"] = `${BASE_URL}/pl${tail}`;
  return out;
}
