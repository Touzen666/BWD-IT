import { headers } from "next/headers";
import { DEFAULT_LOCALE, isAppLocale, type AppLocale } from "~/i18n/config";

/** Locale z nagłówka ustawianego w `middleware.ts` (`x-next-locale`). */
export function getRequestLocale(): AppLocale {
  const raw = headers().get("x-next-locale");
  return isAppLocale(raw) ? raw : DEFAULT_LOCALE;
}
