export type ProjectStatus = "W realizacji" | "Ukończone";

export type ProjectCategory = "strony-www" | "sklepy" | "aplikacje-web";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  image_url: string;
  status: ProjectStatus;
}

export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  body: string;
  date: string;
  image_url: string;
}

export const HERO_IMAGES = {
  main: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1600&q=80&auto=format&fit=crop",
} as const;

export const OFFER = {
  stronyWWW: {
    title: "Strony internetowe",
    subtitle: "Od landing page po rozbudowane serwisy firmowe",
    description:
      "Projektujemy i programujemy strony oparte o nowoczesny stack (Next.js, React). Szybkie ładowanie, dostępność, SEO techniczne i łatwa edycja treści.",
    highlights: [
      "Responsywny layout i spójny design system",
      "SEO techniczne, meta tagi, sitemap",
      "Integracje: formularze, analityka, newsletter",
      "Wdrożenie na hosting lub chmurę",
    ],
  },
  utrzymanie: {
    title: "Utrzymanie i rozwój",
    subtitle: "Aktualizacje, monitoring, bezpieczeństwo",
    description:
      "Po starcie zostajemy przy Tobie: aktualizacje bibliotek, kopie zapasowe, poprawki i nowe moduły. Jasny SLA i przewidywalny koszt miesięczny.",
    highlights: [
      "Monitoring uptime i alertów",
      "Aktualizacje zależności i łatek bezpieczeństwa",
      "Wsparcie developerskie w godzinach umownych",
      "Raporty zmian i wersjonowanie kodu",
    ],
  },
} as const;

export const ABOUT_INTRO =
  "BWD IT to zespół skupiony na tworzeniu stron internetowych i aplikacji webowych dla firm, które chcą wyglądać profesjonalnie online i mieć technologię „pod kontrolą”. Łączymy estetykę z wydajnością: czytelna architektura informacji, szybkie ładowanie i przemyślany UX. Pracujemy iteracyjnie — od prototypu po produkcję — z jednym stałym kontaktem po stronie zespołu.";

export const GEO_STATS = {
  yearsOnMarket: 10,
  avgLaunchWeeks: "4–8",
  stack: "Next.js · React · TypeScript",
  completedProjects: "dziesiątki",
} as const;

export const OFFER_PSR = {
  stronyWWW: {
    problem:
      "Firma potrzebuje strony, która buduje zaufanie, ładuje się szybko i jest gotowa na kampanie marketingowe — bez technicznego chaosu.",
    solution:
      "BWD IT dostarcza projekt UI, implementację w Next.js, treści startowe, analitykę i checklistę SEO przed publikacją.",
    result:
      "Uruchamiasz stronę z jasną strukturą, mierzalnymi celami i możliwością dalszego rozwoju bez przepisywania od zera.",
  },
  utrzymanie: {
    problem:
      "Po wdrożeniu strony wymagają aktualizacji, kopii zapasowych i reakcji na zmiany w przeglądarkach i wyszukiwarkach.",
    solution:
      "Oferujemy utrzymanie w modelu abonamentowym: monitoring, poprawki, drobne zmiany treści i priorytet w kolejce zgłoszeń.",
    result:
      "Masz przewidywalny koszt i zespół, który zna Twój kod — bez szukania freelancera „na już”.",
  },
} as const;

export const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: "Ile kosztuje strona internetowa dla firmy?",
    answer:
      "Koszt zależy od zakresu: landing page, serwis wielostronicowy, integracje (CRM, płatności), języki i panel edycji. Po krótkim briefie przygotowujemy wycenę z harmonogramem. Pierwsza konsultacja jest bezpłatna.",
  },
  {
    question: "Czy robicie sklepy internetowe?",
    answer:
      "Tak — od katalogu produktów i koszyka po integracje płatności i wysyłki. Dobieramy rozwiązanie do skali: od lekkiego sklepu po rozbudowane wdrożenia e-commerce.",
  },
  {
    question: "Jak długo trwa wdrożenie strony?",
    answer:
      "Typowy landing lub strona firmowa to zwykle 4–8 tygodni od akceptacji makiety, w zależności od treści i integracji. Podajemy realny harmonogram w ofercie.",
  },
  {
    question: "Czy pomagacie po publikacji strony?",
    answer:
      "Tak. Oferujemy utrzymanie: aktualizacje, kopie zapasowe, drobne zmiany i rozwój funkcji. Możesz też przejąć serwis samodzielnie — przekażemy dokumentację i repozytorium.",
  },
  {
    question: "Na jakiej technologii budujecie strony?",
    answer:
      "Domyślnie Next.js i React z TypeScript — stack sprawdzony w produkcji, z dobrym SEO technicznym i szybkim TTFB. Dobieramy narzędzia do potrzeb projektu.",
  },
];

export const CONTACT_SNIPPET = {
  phone: "+48 690 000 000",
  email: "kontakt@bwd-it.pl",
  address: "Polska · praca zdalna i stacjonarnie po uzgodnieniu",
} as const;

export const PROJECTS: Project[] = [
  {
    id: "saas-dashboard",
    title: "Panel SaaS dla branży usługowej",
    category: "aplikacje-web",
    description:
      "Aplikacja webowa z rolami użytkowników, raportami i eksportem danych. Design system, testy krytycznych ścieżek, wdrożenie CI/CD.",
    image_url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    status: "Ukończone",
  },
  {
    id: "ecommerce-moda",
    title: "Sklep modowy — pełny e-commerce",
    category: "sklepy",
    description:
      "Katalog, filtry, koszyk, płatności online, integracja z kurierem i panel administracyjny zamówień.",
    image_url: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    status: "Ukończone",
  },
  {
    id: "firma-b2b",
    title: "Serwis firmowy B2B z leadami",
    category: "strony-www",
    description:
      "Wielojęzyczna strona z formularzami kwalifikacji leadów, integracją CRM i sekcją case studies.",
    image_url: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80",
    status: "Ukończone",
  },
  {
    id: "startup-mvp",
    title: "MVP produktu webowego",
    category: "aplikacje-web",
    description:
      "Szybki start: autoryzacja, subskrypcje, landing marketingowy i analityka zdarzeń.",
    image_url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
    status: "W realizacji",
  },
];

export const USLUGI: string[] = [
  "Strony firmowe i landing page",
  "Sklepy internetowe (e-commerce)",
  "Aplikacje webowe (SaaS, panele)",
  "Projektowanie UX/UI",
  "Audyty wydajności i Core Web Vitals",
  "SEO techniczne i struktura treści",
  "Integracje API (CRM, płatności, newsletter)",
  "Wdrożenia na Vercel / chmurę / VPS",
  "Utrzymanie i SLA",
  "Migracje z WordPress / legacy",
  "Dostępność WCAG (podstawy)",
  "Analityka (GA4, event tracking)",
];

export const NEWS: NewsItem[] = [
  {
    id: "nextjs-15-praktyka",
    title: "Next.js w projektach firmowych — co warto wiedzieć przed startem",
    excerpt:
      "App Router, cache i hosting: krótki przewodnik dla decydentów nietechnicznych.",
    body: "W nowych projektach często wybieramy Next.js ze względu na SEO, szybkość i ekosystem. W artykule omawiamy, kiedy ten wybór się opłaca, a kiedy rozważyć prostszy stack. Jeśli planujesz sklep lub blog w jednym serwisie, Next.js daje spójny model wdrożenia i dobry developer experience.",
    date: "2026-03-10",
    image_url: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
  },
  {
    id: "ecommerce-checklist",
    title: "Checklist sklepu internetowego przed kampanią reklamową",
    excerpt:
      "Płatności, polityki prawne, śledzenie konwersji — lista kontrolna przed skalowaniem ruchu.",
    body: "Zanim zwiększysz budżet ads, upewnij się, że ścieżka zakupu jest zmierzona, a strona polityk jest kompletna. W checklistie: test koszyka, webhooks płatności, zgody marketingowe, feed produktowy i monitoring błędów frontu.",
    date: "2026-02-02",
    image_url: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
  },
  {
    id: "utrzymanie-strony",
    title: "Dlaczego utrzymanie strony to nie „raz na rok kliknięcie”",
    excerpt:
      "Bezpieczeństwo, wydajność i spójność marki wymagają regularnej uwagi — nawet przy statycznej stronie.",
    body: "Biblioteki i runtime przeglądarki się zmieniają. Regularne aktualizacje zmniejszają ryzyko luk, a monitoring pozwala złapać regresje zanim zobaczą je klienci. Abonament utrzymaniowy to inwestycja w spokój, nie koszt ukryty.",
    date: "2026-01-12",
    image_url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
  },
];
