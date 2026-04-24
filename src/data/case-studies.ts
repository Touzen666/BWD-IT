export type CaseStudyProjectType = "Strona internetowa" | "Aplikacja internetowa" | "E-commerce";

export type CaseStudy = {
  id: string;
  type: CaseStudyProjectType;
  title: string;
  teaser: string;
  scope: string;
  tech: string;
  industry: string;
  period: string;
  image_url: string;
};

/**
 * Skrócone opisy case studies (anonimizacja / NDA — bez nazw Klientów).
 * Obrazy ilustracyjne (Unsplash), nie zrzuty produkcyjne.
 */
export const CASE_STUDIES_PAGE = {
  title: "Case studies",
  subtitle: "Przyjrzyj się bliżej efektom naszej pracy",
  intro:
    "Celem wdrożeń jest realny rozwój działalności: mniej ręcznej pracy, lepsza konwersja i technologia, którą da się utrzymać. Poniżej wybrane kategorie projektów — szczegóły i referencje omawiamy przy NDA.",
  ctaPrimary: "Bezpłatna konsultacja",
  bottomTitle: "Twój projekt może być następny",
  bottomBody: "Opisz cel i ograniczenia — wrócimy z propozycją zakresu, stacku i orientacyjnego harmonogramu.",
  labels: {
    scope: "Zakres",
    tech: "Technologia",
    industry: "Branża",
    period: "Czas",
  },
} as const;

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "panel-b2b-uslugi",
    type: "Aplikacja internetowa",
    title: "Panel operacyjny dla firmy usługowej",
    teaser: "Role, raporty, eksport danych i ścieżki akceptacji — jeden serwis zamiast arkuszy i maili.",
    scope: "UI/UX, Development, testy krytycznych ścieżek",
    tech: "Next.js, React, TypeScript, tRPC",
    industry: "Usługi B2B",
    period: "II kw. 2025",
    image_url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=80&auto=format&fit=crop",
  },
  {
    id: "sklep-modowy",
    type: "E-commerce",
    title: "Sklep modowy z pełnym checkoutem",
    teaser: "Katalog, filtry, koszyk, płatności i integracja kurierska — pod kampanie performance.",
    scope: "UI/UX, Development, integracje",
    tech: "Next.js, Stripe, API kuriera",
    industry: "E-commerce / retail",
    period: "IV kw. 2024",
    image_url: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900&q=80&auto=format&fit=crop",
  },
  {
    id: "serwis-b2b-leady",
    type: "Strona internetowa",
    title: "Serwis firmowy B2B pod leady",
    teaser: "Wielojęzyczność, formularze kwalifikacji i integracja z CRM — mniej „zimnych” zapytań.",
    scope: "IA, UI/UX, Development",
    tech: "Next.js, CMS headless, REST API",
    industry: "Przemysł / B2B",
    period: "I poł. 2025",
    image_url: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=900&q=80&auto=format&fit=crop",
  },
  {
    id: "mvp-saas",
    type: "Aplikacja internetowa",
    title: "MVP produktu webowego",
    teaser: "Szybki start: logowanie, subskrypcje, landing marketingowy i analityka zdarzeń.",
    scope: "Prototyp, Development, wdrożenie",
    tech: "Next.js, React, Stripe",
    industry: "SaaS / startup",
    period: "w realizacji",
    image_url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80&auto=format&fit=crop",
  },
  {
    id: "katalog-lokalny",
    type: "Strona internetowa",
    title: "Katalog wyrobów i zapytania lokalne",
    teaser: "Galeria, formularz wyceny i SEO pod frazy regionalne — bez ciężkiego CMS na start.",
    scope: "UI/UX, Development, SEO techniczne",
    tech: "Next.js, TypeScript",
    industry: "Usługi lokalne",
    period: "III kw. 2024",
    image_url: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=900&q=80&auto=format&fit=crop",
  },
  {
    id: "kancelaria-www",
    type: "Strona internetowa",
    title: "Witryna kancelarii pod zaufanie online",
    teaser: "Zespół, obszary prawa, formularze i treści zgodne z wymaganiami branży.",
    scope: "UI/UX, Development, dostępność (podstawy WCAG)",
    tech: "Next.js, React",
    industry: "Prawo",
    period: "II kw. 2024",
    image_url: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=900&q=80&auto=format&fit=crop",
  },
  {
    id: "sklep-subskrypcje",
    type: "E-commerce",
    title: "Sklep w modelu subskrypcyjnym",
    teaser: "Cykle rozliczeń, panel subskrybenta i obsługa zwrotów — mniej ręcznej obsługi zamówień.",
    scope: "Development, integracje płatności",
    tech: "Next.js, API płatności, webhooki",
    industry: "E-commerce",
    period: "IV kw. 2024",
    image_url: "https://images.unsplash.com/photo-1556740752-90d374d369f1?w=900&q=80&auto=format&fit=crop",
  },
  {
    id: "integracje-erp",
    type: "Aplikacja internetowa",
    title: "Synchronizacja zamówień z ERP",
    teaser: "Automatyczne statusy, mniej błędów przy ręcznym przepisywaniu i czytelny log zdarzeń.",
    scope: "Development, dokumentacja API, monitoring",
    tech: "Node.js, REST, kolejki zadań",
    industry: "Handel / dystrybucja",
    period: "I kw. 2025",
    image_url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80&auto=format&fit=crop",
  },
  {
    id: "witryna-wielojezyczna",
    type: "Strona internetowa",
    title: "Serwis wielojęzyczny pod ekspansję",
    teaser: "Spójne URL, tłumaczenia w CMS i szybkie buildy — bez duplikacji treści pod SEO.",
    scope: "IA, Development, i18n",
    tech: "Next.js, routing językowy",
    industry: "B2B / export",
    period: "2025",
    image_url: "https://images.unsplash.com/photo-1526304760382-fcb93c2e474a?w=900&q=80&auto=format&fit=crop",
  },
];
