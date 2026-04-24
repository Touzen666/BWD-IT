/**
 * Central SEO config. Ustaw NEXT_PUBLIC_SITE_URL na produkcyjną domenę przed wdrożeniem.
 * Musi być poprawny URL z protokołem — inaczej `new URL()` w metadata psuje render strony.
 */
function resolvePublicSiteUrl(): string {
  const fallback = "https://bwd-it.pl";
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return fallback;
  try {
    const withProto = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    const u = new URL(withProto);
    return u.origin;
  } catch {
    return fallback;
  }
}

export const BASE_URL = resolvePublicSiteUrl();

/** Logo z tekstem (nagłówek, JSON-LD) — `public/LOGO.png`. */
export const SITE_LOGO_PATH = "/LOGO.png" as const;

/** Ikona karty przeglądarki / apple-touch — sam znak bez tekstu — `public/favicon.png`. */
export const SITE_FAVICON_PATH = "/favicon.png" as const;

export function siteLogoAbsoluteUrl(): string {
  return `${BASE_URL}${SITE_LOGO_PATH}`;
}

export function siteFaviconAbsoluteUrl(): string {
  return `${BASE_URL}${SITE_FAVICON_PATH}`;
}

export const SITE_NAME = "BARTOSZ WILK DEVELOPMENT";
export const DEFAULT_TITLE = "BARTOSZ WILK DEVELOPMENT — Strony internetowe i aplikacje webowe";
export const DEFAULT_DESCRIPTION =
  "Projektujemy i wdrażamy nowoczesne strony WWW, sklepy online oraz aplikacje webowe. SEO techniczne, pozycjonowanie oraz wizytówka Google (Google Business Profile). Szybka komunikacja, przejrzysty proces i wsparcie po starcie.";

export const KEYWORDS = [
  "strony internetowe",
  "tworzenie stron www",
  "sklep internetowy",
  "Next.js",
  "React",
  "aplikacje webowe",
  "Bartosz Wilk Development",
  "BARTOSZ WILK DEVELOPMENT",
  "wdrożenia IT",
  "SEO",
  "pozycjonowanie stron",
  "wizytówka Google",
  "Google Business Profile",
  "SEO lokalne",
  "cennik stron www",
  "pakiety wdrożeniowe",
  "cennik sklepu internetowego",
  "strony internetowe Rzeszów cennik",
] as const;

export function canonical(path: string) {
  const pathname = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_URL}${pathname}`;
}

