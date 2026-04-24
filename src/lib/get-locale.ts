import { headers } from "next/headers";
import { DEFAULT_LOCALE, isAppLocale, type AppLocale } from "~/i18n/config";

/** Locale z nagłówka ustawionego w `middleware.ts` (segment `[locale]`). */
export function getLocale(): AppLocale {
  const raw = headers().get("x-next-locale");
  return isAppLocale(raw) ? raw : DEFAULT_LOCALE;
}
