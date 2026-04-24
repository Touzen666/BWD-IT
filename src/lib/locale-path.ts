import type { AppLocale } from "~/i18n/config";

/** Prefixuje ścieżkę wewnętrzną segmentem języka, np. `/blog` → `/pl/blog`; obsługuje `#hash`. */
export function withLocale(locale: AppLocale, href: string): string {
  if (href.startsWith("http://") || href.startsWith("https://")) return href;
  const hashIdx = href.indexOf("#");
  const hash = hashIdx >= 0 ? href.slice(hashIdx) : "";
  const pathOnly = hashIdx >= 0 ? href.slice(0, hashIdx) : href;
  const normalized =
    pathOnly === "" || pathOnly === "/"
      ? ""
      : pathOnly.startsWith("/")
        ? pathOnly
        : `/${pathOnly}`;
  return `/${locale}${normalized}${hash}`;
}
