"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { DEFAULT_LOCALE, isAppLocale, type AppLocale } from "~/i18n/config";

const HTML_LANG: Record<AppLocale, string> = {
  pl: "pl",
  uk: "uk",
  en: "en",
  de: "de",
};

/** Ustawia `document.documentElement.lang` wg segmentu `[locale]` w URL (root layout nie ma dostępu do `params`). */
export function SyncHtmlLang() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const seg = pathname?.split("/").filter(Boolean)[0];
    const loc = isAppLocale(seg) ? seg : DEFAULT_LOCALE;
    document.documentElement.lang = HTML_LANG[loc];
  }, [pathname]);

  return null;
}
