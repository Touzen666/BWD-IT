/**
 * Central SEO config. Ustaw NEXT_PUBLIC_SITE_URL na produkcyjną domenę przed wdrożeniem.
 */
export const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://bwd-it.pl";

export const SITE_NAME = "BWD IT";
export const DEFAULT_TITLE = "BWD IT — Strony internetowe i aplikacje webowe";
export const DEFAULT_DESCRIPTION =
  "Projektujemy i wdrażamy nowoczesne strony WWW, sklepy online oraz aplikacje webowe. Szybka komunikacja, przejrzysty proces i wsparcie po starcie.";

export const KEYWORDS = [
  "strony internetowe",
  "tworzenie stron www",
  "sklep internetowy",
  "Next.js",
  "React",
  "aplikacje webowe",
  "BWD IT",
  "wdrożenia IT",
] as const;

export function canonical(path: string) {
  const pathname = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_URL}${pathname}`;
}

export const PAGES = [
  { path: "/", title: "Strona główna" },
  { path: "/uslugi", title: "Usługi" },
  { path: "/blog", title: "Blog" },
  { path: "/o-nas", title: "O nas" },
  { path: "/kontakt", title: "Kontakt" },
] as const;

/** Linki pomocnicze w stopce (tematyka IT). */
export const FOOTER_TOPIC_LINKS: { label: string; href: string }[] = [
  { label: "Strony firmowe", href: "/uslugi" },
  { label: "Sklepy e-commerce", href: "/uslugi" },
  { label: "Aplikacje webowe", href: "/uslugi" },
  { label: "Wydajność i SEO", href: "/uslugi" },
  { label: "Hosting i utrzymanie", href: "/uslugi" },
  { label: "Bezpieczeństwo stron", href: "/kontakt" },
];
