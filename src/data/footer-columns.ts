import type { FooterPageTitleKey } from "~/messages/ui";

/** Kolumna „Przydatne linki” (nawigacja treściowa). */
export const FOOTER_COLUMN_USEFUL: { path: string; titleKey: FooterPageTitleKey }[] = [
  { path: "/baza-wiedzy", titleKey: "knowledgeBase" },
  { path: "/blog", titleKey: "blog" },
  { path: "/case-studies", titleKey: "caseStudies" },
  { path: "/co-to-jest", titleKey: "glossary" },
  { path: "/kontakt", titleKey: "contact" },
];

/** Kolumna „Usługi i ceny”. */
export const FOOTER_COLUMN_SERVICES: { path: string; titleKey: FooterPageTitleKey }[] = [
  { path: "/uslugi", titleKey: "services" },
  { path: "/cennik", titleKey: "pricing" },
  { path: "/cennik/sklep", titleKey: "shopPricing" },
  { path: "/#ceny-i-pakiety", titleKey: "pricingAnchor" },
];

/** Skróty do wybranych wpisów bloga (wewnętrzne linkowanie). */
export const FOOTER_BLOG_HIGHLIGHT_IDS = [
  "strony-internetowe-rzeszow-biznes",
  "nextjs-15-praktyka",
  "ecommerce-checklist",
  "core-web-vitals-seo",
  "cookies-i-polityki-strona-firmowa",
] as const;

export const FOOTER_COLUMN_COMPANY: { path: string; titleKey: FooterPageTitleKey }[] = [
  { path: "/", titleKey: "home" },
  { path: "/o-nas", titleKey: "about" },
];
