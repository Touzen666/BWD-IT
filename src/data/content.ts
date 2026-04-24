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

/** Kategoria wpisu — etykiety w `messages/ui.ts` (`blogPage.categories`). */
export type BlogPostCategory = "seo" | "ecommerce" | "development" | "business" | "maintenance";

export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  body: string;
  date: string;
  image_url: string;
  /** Gdy brak — sekcja „Polecane” bierze 3 najnowsze wpisy. */
  featured?: boolean;
  category?: BlogPostCategory;
}

export const HERO_IMAGES = {
  main: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1600&q=80&auto=format&fit=crop",
} as const;

export const OFFER = {
  stronyWWW: {
    title: "Strony internetowe",
    subtitle: "Od landing page po rozbudowane serwisy firmowe",
    description:
      "Projektujemy i programujemy strony oparte o nowoczesny stack (Next.js, React). Szybkie ładowanie, dostępność, SEO techniczne i łatwa edycja treści. Mamy też własne komponenty do osadzenia na dowolnej stronie WWW oraz własny system CMS w stylu WordPress czy Squarespace.",
    highlights: [
      "Własne komponenty webowe — embed na dowolnej stronie (widget, skrypt, integracja wg potrzeb)",
      "Własny CMS — panel, szablony i publikacja treści (jak w WordPress / Squarespace), bez uzależnienia od losowego SaaS",
      "Responsywny layout i spójny design system",
      "SEO techniczne, meta tagi, sitemap oraz wsparcie przy wizytówce Google (GBP) i pozycjonowaniu",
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
  "BARTOSZ WILK DEVELOPMENT to zespół skupiony na tworzeniu stron internetowych i aplikacji webowych dla firm, które chcą wyglądać profesjonalnie online i mieć technologię „pod kontrolą”. Łączymy estetykę z wydajnością: czytelna architektura informacji, szybkie ładowanie i przemyślany UX. Pracujemy iteracyjnie — od prototypu po produkcję — z jednym stałym kontaktem po stronie zespołu. Posiadamy własne komponenty, które można osadzić na dowolnej stronie WWW, oraz własny system CMS — w podobnym duchu co WordPress czy Squarespace: wygodna edycja treści i szablonów przy pełnej kontroli nad wdrożeniem.";

export const GEO_STATS = {
  yearsOnMarket: 10,
  /** Średni czas realizacji projektu podstawowego (bez fazy rozmów). */
  basicProjectWeeksRange: "3–6",
  /** Dodatkowy czas na rozmowy techniczne / doprecyzowanie przed startem produkcji. */
  technicalDiscussionsWeeks: 2,
  completedProjects: "dziesiątki",
} as const;

/** Krótki opis do tekstów marketingowych (np. O nas). */
export const STACK_TAGLINE =
  "React, Next.js, Node.js, Angular, TypeScript, JavaScript, PHP, WordPress, Smarty, Python — oraz integracje AI, social, booking, płatności i fiskalizacji.";

/** Pełna sekcja „Technologie i integracje” na stronie głównej. */
export const TECH_AND_INTEGRATIONS = {
  sectionLabel: "Stack i integracje",
  title: "Technologie oraz integracje z zewnętrznymi systemami",
  intro:
    "Dobieramy narzędzia do celu biznesowego — od klasycznych CMS po nowoczesny frontend, API i wdrożenia zgodne z wymaganiami prawnymi (w tym fiskalizacja). Pomagamy też w SEO, pozycjonowaniu oraz wizytówce Google (Google Business Profile). Opracowaliśmy własne komponenty do osadzenia na dowolnej witrynie oraz własny CMS (jak w WordPress czy Squarespace) — gdy zależy Ci na spójności marki i elastyczności.",
  groups: [
    {
      title: "Własne komponenty i CMS",
      items: [
        "Komponenty webowe (widgety / moduły) — możliwość osadzenia na dowolnej stronie WWW: istniejący serwis, landing lub sklep bez przebudowy całości",
        "Własny system CMS — edycja treści, układów i publikacja z panelu; filozofia zbliżona do WordPress lub Squarespace, z dopasowaniem pod Twój proces i bezpieczeństwo",
      ],
    },
    {
      title: "Frontend i JavaScript",
      items: ["React", "Next.js", "Angular", "TypeScript", "JavaScript", "jQuery"],
    },
    {
      title: "UI/UX, IA i design produktowy",
      items: [
        "Audyt UX i heurystyki, user flows, priorytetyzacja zmian pod konwersję i retencję",
        "Wireframes, makety i prototypy klikalne (np. Figma); warsztaty z interesariuszami",
        "Design system i biblioteka komponentów UI pod serwis, sklep lub aplikację webową",
        "Dostępność (WCAG) i mikrocopy w zakresie projektowym — spójnie z wdrożeniem frontu",
      ],
    },
    {
      title: "Backend, PHP i Python",
      items: ["Next.js", "Node.js", "PHP", "WordPress", "Smarty (szablony PHP)", "Python"],
    },
    {
      title: "Sztuczna inteligencja i fiskalizacja",
      items: [
        "OpenAI oraz inne platformy i API AI (dopasowanie do projektu)",
        "Wsparcie przy fiskalizacji transakcji",
        "Integracje z drukarkami fiskalnymi i systemami kasowymi",
      ],
    },
    {
      title: "Marketing i social",
      items: [
        "Facebook — API, piksele, katalogi produktów i powiązanie ze sklepem / kampaniami",
        "TikTok — integracje reklamowe, zdarzenia i powiązanie z ofertą e-commerce",
      ],
    },
    {
      title: "SEO, pozycjonowanie i wizytówka Google",
      items: [
        "SEO techniczne — meta tagi, structured data (schema.org), sitemap, indeksacja, Core Web Vitals, porządek w URL i nagłówkach",
        "Pozycjonowanie (SEO on-site / content) — struktura serwisu, frazy, treści pod wyszukiwarki; zakres i cele ustalamy na starcie",
        "Wizytówka Google (Google Business Profile) — założenie lub przejęcie profilu, kategorie, opis, atrybuty, zdjęcia, posty, spójność danych (NAP) z serwisem",
        "Opinie i reputacja lokalna — proces zbierania opinii, szablony odpowiedzi, monitoring spójności marki w Mapach i wyszukiwarce",
      ],
    },
    {
      title: "Platformy rezerwacyjne",
      items: ["Booking.com", "Airbnb", "Inne systemy bookingowe — wg potrzeb"],
    },
    {
      title: "E-commerce, social selling i afiliacja",
      items: [
        "Obsługa i budowa nowoczesnych sklepów internetowych — UX, katalog, koszyk, checkout, wydajność i SEO pod produkt",
        "Sklep połączony z Facebook i TikTok: feedy i katalogi produktów, piksele, Meta Conversions API, TikTok Events — wspólna analityka i remarketing",
        "Płatności i operatorzy: Stripe, PayPal, IdoSell oraz integracje kurierskie, magazynowe i z ERP",
        "Panel afiliacyjny — program partnerski: linki referencyjne, śledzenie sprzedaży, naliczanie prowizji, panel dla afiliantów i administratora",
      ],
    },
    {
      title: "Modernizacja przedsiębiorstwa (IT i procesy)",
      items: [
        "Inwentaryzacja systemów, integracji i długu technicznego — roadmap migracji etapami",
        "Odświeżenie frontu i API (React, Next.js, PHP), refaktor modułów bez „big bang”",
        "Cyfryzacja procesów: obiegi, formularze, uprawnienia, raporty — od diagnozy po wdrożenie",
        "Łączenie z ERP, CRM, płatnościami i analityką; dokumentacja i szkolenia zespołu",
      ],
    },
    {
      title: "Remont i aranżacja lokalu / biura",
      items: [
        "Modernizacja firm pod kątem remontu — od lokali usługowych po obiekty biurowe: harmonogram, zakres i nadzór nad pracami",
        "Przerabianie i aranżacja biura — układ stanowisk, stref współpracy, recepcji i zaplecza; dobór rozwiązań pod Twój model pracy",
        "Współpraca z wykonawcami wykończeń i dostawcami mebli / instalacji — jeden punkt kontaktu po stronie projektu",
      ],
    },
  ],
} as const;

/** Sekcja „Ceny i pakiety” — widełki przykładowe, powiązane z obszarami z „Stack i integracje”. */
export const PRICING_PACKAGES = {
  sectionLabel: "Ceny i pakiety",
  title: "Przykładowe pakiety — od UI/UX i landing page po integracje i modernizację firmy",
  intro:
    "Poniższe widełki są orientacyjne i zależą od liczby widoków, integracji oraz treści. Łączymy je z tym samym podziałem co w sekcji technologii powyżej — po bezpłatnym briefie dostajesz stałą wycenę i harmonogram.",
  disclaimer:
    "Kwoty netto (PLN), bez abonamentów hostingu, domen i opłat licencyjnych u dostawców zewnętrznych. Utrzymanie i SLA w osobnej ofercie.",
  packages: [
    {
      id: "landing-start",
      name: "Witryna Start",
      subtitle: "Landing i szybki start w sieci",
      priceDisplay: "4 900 – 8 900 zł",
      priceHint: "netto · orientacyjny zakres",
      mapsTo: ["Frontend i JavaScript", "SEO, pozycjonowanie i wizytówka Google"],
      features: [
        "1 strona lub krótki landing (sekcje hero, oferta, kontakt, CTA)",
        "Layout responsywny, podstawowa analityka (np. GA4 / zdarzenia)",
        "SEO techniczne w starterze: meta, nagłówki, indeksacja, podstawowy schema.org",
        "Wdrożenie na Vercel / hosting wg ustalenia",
      ],
    },
    {
      id: "ui-ux-projekt",
      name: "Projekt UI/UX i prototyp",
      subtitle: "Zanim powstanie kod — IA, makiety, design system",
      priceDisplay: "6 900 – 24 900 zł",
      priceHint: "netto · zakres od audytu po pełny prototyp",
      mapsTo: ["UI/UX, IA i design produktowy", "Frontend i JavaScript"],
      features: [
        "Audyt UX / heurystyki lub warsztat mapowania ścieżek i priorytetów (1–2 iteracje)",
        "Wireframes i prototyp klikalny kluczowych widoków (np. Figma) pod brief biznesowy",
        "Design system starter: typografia, kolory, komponenty bazowe zgodne z marką",
        "Przekazanie specyfikacji pod implementację (u nas lub u Twojego zespołu)",
      ],
    },
    {
      id: "serwis-cms",
      name: "Serwis firmowy + CMS",
      subtitle: "Wielostronicowy serwis z panelem treści",
      priceDisplay: "12 900 – 29 900 zł",
      priceHint: "netto · orientacyjny zakres",
      mapsTo: ["Własne komponenty i CMS", "Backend, PHP i Python", "SEO, pozycjonowanie i wizytówka Google"],
      features: [
        "Wielostronicowy serwis (oferta, realizacje, blog, kontakt — zakres do uzgodnienia)",
        "Własny CMS lub komponenty do osadzenia na istniejącej witrynie — edycja treści i układów z panelu",
        "Backend pod formularze, newsletter, integracje lekkie (API / webhooki)",
        "Rozszerzone SEO techniczne + start prac nad wizytówką Google (GBP) i treściami pod frazy",
      ],
    },
    {
      id: "sklep-ecommerce",
      name: "Sklep e-commerce",
      subtitle: "Katalog, koszyk, płatności, wysyłka",
      priceDisplay: "22 900 – 59 000 zł",
      priceHint: "netto · orientacyjny zakres",
      mapsTo: ["E-commerce, social selling i afiliacja", "Backend, PHP i Python"],
      features: [
        "Sklep: UX katalogu, koszyk, checkout, wydajność i SEO pod produkt",
        "Płatności: Stripe, PayPal, IdoSell — integracje kurierskie i magazynowe wg zakresu",
        "Panel zamówień i podstawowe raporty sprzedaży",
        "Przygotowanie pod kampanie produktowe (katalog, feed — bez pełnej obsługi mediów w cenie bazowej)",
      ],
    },
    {
      id: "sklep-social-growth",
      name: "Sklep + social growth",
      subtitle: "Sprzedaż połączona z Facebook i TikTok",
      priceDisplay: "28 900 – 72 000 zł",
      priceHint: "netto · orientacyjny zakres",
      mapsTo: ["E-commerce, social selling i afiliacja", "Marketing i social"],
      features: [
        "Wszystko z pakietu „Sklep e-commerce” w zakresie uzgodnionym w briefie",
        "Integracja katalogów i feedów z Meta oraz TikTok, piksele, zdarzenia e-commerce",
        "Meta Conversions API oraz TikTok Events — wspólna analityka i remarketing",
        "Wsparcie przy checklistach kampanii (po stronie technicznej; media paid opcjonalnie u partnera)",
      ],
    },
    {
      id: "afiliacja-panel",
      name: "Program afiliacyjny",
      subtitle: "Panel partnerów przy sklepie lub serwisie",
      priceDisplay: "od 18 900 zł",
      priceHint: "netto · typowo jako rozszerzenie sklepu",
      mapsTo: ["E-commerce, social selling i afiliacja"],
      features: [
        "Panel afiliacyjny: linki referencyjne, śledzenie sprzedaży, naliczanie prowizji",
        "Interfejs dla afiliantów i administratora, eksporty / raporty pod uzgodniony model",
        "Integracja z istniejącym sklepem lub projektem od zera — wycena zależy od reguł biznesowych",
      ],
    },
    {
      id: "integracje-pro",
      name: "Integracje PRO",
      subtitle: "AI, fiskalizacja, booking, API",
      priceDisplay: "7 900 – 38 000 zł",
      priceHint: "netto · moduły lub całość pod specyfikację",
      mapsTo: [
        "Sztuczna inteligencja i fiskalizacja",
        "Platformy rezerwacyjne",
        "Backend, PHP i Python",
        "Marketing i social",
      ],
      features: [
        "OpenAI / inne API AI (chat, automatyzacje, podsumowania) — zakres i limity wg projektu",
        "Fiskalizacja: wsparcie przy transakcjach, drukarki fiskalne, kasy i POS",
        "Booking.com, Airbnb lub inne API rezerwacji — synchronizacja i widoki na stronie",
        "Integracje z CRM, płatnościami, newsletterem — osobna kalkulacja godzin / etapów",
      ],
    },
    {
      id: "modernizacja-cyfrowa",
      name: "Modernizacja przedsiębiorstwa (IT)",
      subtitle: "Systemy, procesy, refaktor — bez remontu ścian",
      priceDisplay: "16 900 – 72 000 zł",
      priceHint: "netto · od audytu po kilka etapów wdrożenia",
      mapsTo: [
        "Modernizacja przedsiębiorstwa (IT i procesy)",
        "Backend, PHP i Python",
        "Własne komponenty i CMS",
      ],
      features: [
        "Diagnoza: stack, integracje, wąskie gardła — dokument i plan etapów (quick wins + długofal)",
        "Refaktor / migracja frontu lub modułów API pod uzgodniony cel (np. Next.js, headless)",
        "Usprawnienie procesów: formularze, workflow, raporty, role — warsztaty + wdrożenie",
        "Integracje z ERP, CRM, płatnościami; przekazanie wiedzy i szkolenie zespołu",
      ],
    },
    {
      id: "modernizacja-biuro",
      name: "Modernizacja lokalu / biura",
      subtitle: "Remonty i aranżacja — poza stackiem web",
      priceDisplay: "od 18 000 zł",
      priceHint: "netto · w zależności od metrażu i zakresu",
      mapsTo: ["Remont i aranżacja lokalu / biura"],
      features: [
        "Harmonogram, zakres i nadzór nad remontem lokalu usługowego lub biura",
        "Układ stanowisk, stref współpracy, recepcji i zaplecza pod model pracy",
        "Koordynacja wykonawców wykończeń i dostawców mebli — jeden kontakt po stronie projektu",
      ],
    },
  ],
} as const;

export const OFFER_PSR = {
  stronyWWW: {
    problem:
      "Firma potrzebuje strony, która buduje zaufanie, ładuje się szybko i jest gotowa na kampanie marketingowe — bez technicznego chaosu.",
    solution:
      "BARTOSZ WILK DEVELOPMENT dostarcza projekt UI, implementację w Next.js, treści startowe, analitykę i checklistę SEO przed publikacją. W razie potrzeby wdrażamy też nasze komponenty do osadzenia na istniejącej witrynie oraz własny CMS do dalszej pracy z treścią.",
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
    question: "Jaka jest cena za stronę internetową w Rzeszowie?",
    answer:
      "Cena zależy od zakresu: prosty landing, wielostronicowy serwis firmowy, sklep z płatnościami i integracjami czy panel pod zamówienie. Na stronie głównej w sekcji „Ceny i pakiety” znajdziesz orientacyjne widełki netto; po bezpłatnym briefie podajemy stałą wycenę i harmonogram. Dla firm z Rzeszowa i okolic obowiązują te same zasady — spotkanie możliwe po uzgodnieniu, większość prac i tak prowadzimy iteracyjnie z podglądem na stagingu.",
  },
  {
    question: "Ile czasu potrzeba na stworzenie strony internetowej dla firmy z Rzeszowa?",
    answer:
      `Typowo ok. ${GEO_STATS.basicProjectWeeksRange} tygodni produkcji dla projektu podstawowego plus ok. ${GEO_STATS.technicalDiscussionsWeeks} tygodni na doprecyzowanie zakresu przed startem. Sklepy z wieloma integracjami lub aplikacje SaaS trwają dłużej — dokładny czas zapisujemy w ofercie.`,
  },
  {
    question: "Jaki jest koszt utrzymania strony internetowej?",
    answer:
      "Utrzymanie rozliczamy abonamentowo: aktualizacje zależności, kopie zapasowe, monitoring, drobne zmiany treści i ustalony pakiet godzin na rozwój. Kwota zależy od skali serwisu i integracji — po wdrożeniu proponujemy konkretny wariant lub możesz przejąć hosting samodzielnie; przekażemy dokumentację i repozytorium.",
  },
  {
    question: "Strony internetowe Rzeszów — jak wygląda współpraca z klientami?",
    answer:
      "Start od krótkiej konsultacji (telefon / video / spotkanie po uzgodnieniu). Potem brief, propozycja zakresu i kosztu, akceptacja, design i implementacja w sprintach z linkiem do podglądu. Jeden stały kontakt po stronie zespołu — bez gubienia wiedzy między „handlowcem a deweloperem”.",
  },
  {
    question: "Jakie korzyści daje własna strona internetowa dla firm z Rzeszowa?",
    answer:
      "Wiarygodność w Google i Mapach, prezentacja oferty 24/7, formularze i leady, integracja z mediami społecznościowymi oraz analityka — wiesz, skąd przychodzą klienci. W Rzeszowie, jak w każdym większym ośrodku, klienci najpierw szukają online; brak sensownej strony to utracone zapytania na rzecz konkurencji.",
  },
  {
    question: "Projektowanie stron internetowych — czy jest to łatwe?",
    answer:
      "Dla Ciebie tak — my bierzemy na siebie architekturę informacji, UX, wybór stacku, wdrożenie i testy. Od Ciebie potrzebujemy decyzji biznesowych, treści lub feedbacku do treści oraz dostępów do domeny/hostingu. Im lepiej zdefiniujemy cel (konwersja, wizerunek, SEO), tym prostsza jest dalsza droga.",
  },
  {
    question: "Czy tworzycie też sklepy internetowe w Rzeszowie?",
    answer:
      "Tak: katalog, koszyk, płatności (m.in. Stripe, PayPal, IdoSell), integracje kurierskie i magazynowe, SEO pod produkt. Łączymy sklepy z Facebook i TikTok (feedy, piksele, Meta Conversions API, TikTok Events). Lokalizacja zamówienia nie ma znaczenia — obsługujemy firmy z Rzeszowa tak samo jak z reszty Polski.",
  },
  {
    question: "Czy będę mieć możliwość zarządzania swoją stroną?",
    answer:
      "Tak. Stawiamy na własny CMS (panel treści i układów w stylu WordPress / Squarespace) albo headless pod Twój workflow. Możesz edytować teksty, zdjęcia i sekcje bez kodowania; przy bardziej złożonych zmianach jesteśmy w gotowości lub w ramach abonamentu utrzymaniowego.",
  },
  {
    question: "Dlaczego strona internetowa w Rzeszowie jest tak ważna?",
    answer:
      "Rzeszów to stolica Podkarpacia i silny rynek usług i przemysłu — klienci szukają wykonawców w sieci zanim zadzwonią. Profesjonalna strona, wizytówka Google i spójność danych budują zaufanie szybciej niż sam profil w mediach społecznościowych. To inwestycja w widoczność, a nie tylko „wizytówka na półce”.",
  },
  {
    question: "Jak tworzymy strony internetowe w Rzeszowie?",
    answer:
      "Tak samo jak w każdym innym projekcie: Next.js / React, TypeScript, SEO techniczne, szybkie ładowanie, dostępność w zakresie uzgodnionym. Różnica jest organizacyjna — możliwe spotkania w Rzeszowie i okolicach po uzgodnieniu; komunikacja, backlog i podgląd i tak działają online, żebyś miał przejrzystość na każdym etapie.",
  },
  {
    question: "Czy oferujecie osobny projekt UI/UX (makiety, prototyp, design system)?",
    answer:
      "Tak. Możesz zamówić pakiet UI/UX przed kodem: audyt, user flows, wireframes, prototyp klikalny (np. Figma), design system i specyfikacja pod wdrożenie — u nas lub u Twojego zespołu. To osobna linia wyceny w sekcji „Ceny i pakiety”.",
  },
  {
    question: "Czy realizujecie modernizację przedsiębiorstwa pod kątem IT i procesów?",
    answer:
      "Tak — w rozumieniu cyfrowym: inwentaryzacja systemów i integracji, refaktor lub migracja frontu/API, cyfryzacja obiegów (formularze, role, raporty), łączenie z ERP i CRM oraz szkolenia zespołu. Remont fizycznego lokalu / biura prowadzimy osobno jako usługę wykończeniową, nie mylić z modernizacją IT.",
  },
];

export const CONTACT_SNIPPET = {
  phone: "+48 690 884 961",
  email: "bartosz.wilk.tca@gmail.com",
  address: "Polska · praca zdalna i stacjonarnie po uzgodnieniu",
} as const;

/** Nagłówki sekcji realizacji (strona główna) — ton Rzeszów + cała Polska. */
export const PORTFOLIO_SECTION = {
  eyebrow: "Strony internetowe Rzeszów — nasze realizacje",
  title: "Przykładowe realizacje stron internetowych dla klientów z Rzeszowa i całej Polski",
  intro:
    "Kategorie wdrożeń — szczegóły i referencje omawiamy przy NDA. Pracujemy zdalnie w całym kraju; spotkania stacjonarne możliwe po uzgodnieniu.",
  ctaLabel: "Zobacz więcej",
  ctaHref: "/uslugi",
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
  {
    id: "kamieniarstwo",
    title: "Kamieniarstwo — katalog i leady lokalne",
    category: "strony-www",
    description: "Galeria wyrobów, zapytania o wycenę, podstawowe SEO pod frazy lokalne.",
    image_url: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80",
    status: "Ukończone",
  },
  {
    id: "kancelaria-www",
    title: "Kancelaria — witryna i zaufanie online",
    category: "strony-www",
    description: "Zespół, obszary prawa, formularz kontaktowy i treści zgodne z wymogami branży.",
    image_url: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80",
    status: "Ukończone",
  },
];

export const USLUGI: string[] = [
  "Własne komponenty webowe — embed na dowolnej stronie WWW",
  "Własny CMS (panel treści, szablony — jak WordPress / Squarespace)",
  "Modernizacja przedsiębiorstwa (IT i procesy) — audyt, refaktor, integracje",
  "Remont i aranżacja lokalu / biura",
  "Strony firmowe i landing page",
  "Sklepy e-commerce — integracja z Facebook i TikTok (katalog, piksele, API zdarzeń)",
  "Panel afiliacyjny — program poleceń, prowizje, raporty dla partnerów",
  "Aplikacje webowe (SaaS, panele)",
  "Projektowanie UX/UI",
  "Audyty wydajności i Core Web Vitals",
  "SEO techniczne, pozycjonowanie i struktura treści pod Google",
  "Wizytówka Google (Google Business Profile) — profil, posty, opinie, Mapy",
  "Integracje API (CRM, płatności, newsletter)",
  "Wdrożenia na Vercel / chmurę / VPS",
  "Utrzymanie i SLA",
  "Migracje z WordPress / legacy",
  "Dostępność WCAG (podstawy)",
  "Analityka (GA4, event tracking)",
];

export const NEWS: NewsItem[] = [
  {
    id: "strony-internetowe-rzeszow-biznes",
    featured: true,
    category: "business",
    title: "Dlaczego posiadanie strony internetowej jest kluczowe dla biznesu w Rzeszowie?",
    excerpt:
      "Strony internetowe Rzeszów: klucz do sukcesu Twojej firmy — przegląd rynku, korzyści z profesjonalnej witryny i sens inwestycji we właściwego wykonawcę.",
    body: [
      "W dzisiejszym świecie cyfrowym obecność w internecie to już nie dodatek, lecz podstawa działania firmy. Rzeszów jako dynamicznie rozwijające się miasto Podkarpacia przyciąga przedsiębiorców z wielu branż — coraz trudniej wyróżnić się bez przemyślanej witryny. Kluczowe jest nie tylko „mieć stronę”, ale wybrać wykonawcę, który zadba o szybkość, bezpieczeństwo, SEO oraz elementy realnie wspierające sprzedaż i kontakt z klientem.",
      "## Przegląd rynku internetowego w Rzeszowie",
      "Rzeszów jest stolicą województwa podkarpackiego i ważnym ośrodkiem akademickim, start-upów oraz usług dla biznesu. Klienci i kontrahenci najpierw szukają informacji online — strona WWW pełni rolę wizytówki, buduje wiarygodność i ułatwia komunikację: godziny otwarcia, oferta, dane kontaktowe, formularze i integracje z mediami społecznościowymi. Firmy, które ignorują ten kanał, tracą leady na rzecz konkurencji z lepiej widoczną i bardziej aktualną obecnością w sieci.",
      "## Korzyści z posiadania strony internetowej dla firm",
      "Strona to coś więcej niż suchy opis działalności — to platforma prezentacji produktów i usług, materiałów dla klientów oraz narzędzie budowania relacji. Przy poprawnej konfiguracji analityki zyskujesz wgląd w zachowania użytkowników: skąd przychodzą ruch, które podstrony konwertują, gdzie porzucają formularz. Na tej podstawie można iteracyjnie ulepszać treści i ścieżki zakupowe zamiast działać „w ciemno”.",
      "Inwestycja w profesjonalną stronę internetową to jeden z filarów sukcesu firmy działającej w Rzeszowie i okolicach. Warto dbać o spójny wizerunek marki, regularne aktualizacje (bezpieczeństwo, treści, oferta) oraz świadomie wybrać partnera technologicznego — tak, aby witryna nie tylko wyglądała dobrze, ale przynosiła mierzalny zwrot: więcej zapytań, lepsza widoczność w Google i mniej utraconych szans na starcie.",
    ].join("\n"),
    date: "2026-04-24",
    image_url: "https://images.unsplash.com/photo-1477959858617-67f85cf4f290?w=800&q=80&auto=format&fit=crop",
  },
  {
    id: "nextjs-15-praktyka",
    featured: true,
    category: "development",
    title: "Next.js w projektach firmowych — co warto wiedzieć przed startem",
    excerpt:
      "App Router, cache i hosting: krótki przewodnik dla decydentów nietechnicznych.",
    body: "W nowych projektach często wybieramy Next.js ze względu na SEO, szybkość i ekosystem. W artykule omawiamy, kiedy ten wybór się opłaca, a kiedy rozważyć prostszy stack. Jeśli planujesz sklep lub blog w jednym serwisie, Next.js daje spójny model wdrożenia i dobry developer experience.",
    date: "2026-03-10",
    image_url: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
  },
  {
    id: "ecommerce-checklist",
    featured: true,
    category: "ecommerce",
    title: "Checklist sklepu internetowego przed kampanią reklamową",
    excerpt:
      "Płatności, polityki prawne, śledzenie konwersji — lista kontrolna przed skalowaniem ruchu.",
    body: "Zanim zwiększysz budżet ads, upewnij się, że ścieżka zakupu jest zmierzona, a strona polityk jest kompletna. W checklistie: test koszyka, webhooks płatności, zgody marketingowe, feed produktowy i monitoring błędów frontu.",
    date: "2026-02-02",
    image_url: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
  },
  {
    id: "core-web-vitals-seo",
    category: "seo",
    title: "Core Web Vitals a widoczność w Google — co naprawdę ma znaczenie",
    excerpt:
      "LCP, INP i CLS w pigułce: dlaczego metryki wydajności wpływają na SEO, UX i konwersję — bez żargonu developerskiego.",
    body: [
      "Google od lat sygnalizuje, że szybkość i stabilność strony są częścią doświadczenia użytkownika. Core Web Vitals to zestaw metryk mierzonych w polu (u realnych odwiedzających), a nie tylko w narzędziach laboratoryjnych — dlatego warto patrzeć na nie jak na sygnał jakości serwisu, a nie jednorazowy audyt „na zielono”.",
      "## LCP — kiedy strona „jest gotowa”",
      "Largest Contentful Paint odpowiada na pytanie, jak szybko użytkownik widzi główną treść (np. nagłówek, zdjęcie produktu). Długi LCP często oznacza ciężkie obrazy, blokujące skrypty albo wolny hosting — to pierwszy obszar, w którym poprawki dają wymierny efekt wizualny.",
      "## INP i CLS — interakcja i brak „skakania” layoutu",
      "Interaction to Next Paint mierzy responsywność po kliknięciu lub stuknięciu. Cumulative Layout Shift pilnuje, by przyciski i formularze nie przesuwały się pod palcem użytkownika. Te problemy frustrują ludzi częściej niż średnia decydentów sądzi — i podnoszą współczynnik odrzuceń.",
      "## Co robić praktycznie",
      "Zacznij od pomiaru w Search Console (raport Core Web Vitals) oraz próbki w PageSpeed Insights. Priorytetyzuj: optymalizację obrazów, redukcję zbędnych skryptów trzecich, stabilne wymiary mediów i sensowny cache po stronie CDN lub hostingu. Nie chodzi o „idealne 100”, lecz o stabilnie dobre wyniki na urządzeniach docelowych Twoich klientów.",
    ].join("\n"),
    date: "2026-04-18",
    image_url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80&auto=format&fit=crop",
  },
  {
    id: "cookies-i-polityki-strona-firmowa",
    category: "business",
    title: "Cookies, zgody i polityki na stronie firmowej — sensowne minimum",
    excerpt:
      "RODO, baner cookie i polityka prywatności: jak nie przesadzić z dokumentami, a jednocześnie mieć przejrzystą komunikację z użytkownikiem.",
    body: [
      "Każda strona zbierająca dane kontaktowe, newsletter lub statystyki powinna jasno mówić, po co to robi i na jakiej podstawie prawnej. Chaos w zgodach i politykach „skopiowanych z internetu” szkodzi zaufaniu — lepiej krótszy, spójny opis dopasowany do realnych procesów w firmie.",
      "## Baner cookie a faktyczne narzędzia",
      "Jeśli używasz analityki wymagającej zgody marketingowej, baner musi dać realny wybór — nie tylko przycisk „OK”. Warto mapować, które skrypty ładują się przed decyzją użytkownika, bo to częsty powód naruszeń i problemów z danymi w narzędziach reklamowych.",
      "## Polityka prywatności i formularz",
      "Polityka powinna opisywać: kto administratorem jest, jak długo trzymasz maile z formularza, komu je przekazujesz (np. CRM) oraz prawa użytkownika. Im prostszy język, tym mniej pytań od klientów i mniej ryzyka nieporozumień przy kontroli czy audycie.",
    ].join("\n"),
    date: "2026-04-05",
    image_url: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=800&q=80&auto=format&fit=crop",
  },
  {
    id: "domena-hosting-ssl-pierwszy-projekt",
    category: "business",
    title: "Domena, hosting i certyfikat SSL — od czego zacząć przy pierwszym serwisie",
    excerpt:
      "Krótki przewodnik po decyzjach infrastrukturalnych: nazwa, serwer, HTTPS i kopie zapasowe — zanim przejdziemy do designu i kodu.",
    body: [
      "Domena to adres marki — warto sprawdzić dostępność wariantów, unikać mylących zapisów i od razu pomyśleć o skrótach mailowych pod firmą. Hosting powinien być dobrany do ruchu i typu aplikacji: statyczna strona vs. sklep z bazą to różne wymagania co do CPU, pamięci i skalowania.",
      "## HTTPS i certyfikat",
      "Certyfikat SSL (Let’s Encrypt lub komercyjny) jest dziś standardem — bez HTTPS tracisz zaufanie przeglądarki, a część funkcji (np. geolokalizacja, niektóre API) po prostu nie zadziała poprawnie. Konfiguracja przekierowania z HTTP na HTTPS oraz aktualny łańcuch certyfikatów to elementy, które hosting lub wykonawca powinni mieć w checklistie wdrożenia.",
      "## Kopie i środowisko",
      "Ustal z góry, gdzie są kopie zapasowe (pliki + baza jeśli dotyczy) i jak często są testowane. Tanie pakiety często nie obejmują sensownego backupu — to koszt, który zwraca się przy pierwszym incydencie.",
    ].join("\n"),
    date: "2026-03-22",
    image_url: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80&auto=format&fit=crop",
  },
  {
    id: "utrzymanie-strony",
    category: "maintenance",
    title: "Dlaczego utrzymanie strony to nie „raz na rok kliknięcie”",
    excerpt:
      "Bezpieczeństwo, wydajność i spójność marki wymagają regularnej uwagi — nawet przy statycznej stronie.",
    body: "Biblioteki i runtime przeglądarki się zmieniają. Regularne aktualizacje zmniejszają ryzyko luk, a monitoring pozwala złapać regresje zanim zobaczą je klienci. Abonament utrzymaniowy to inwestycja w spokój, nie koszt ukryty.",
    date: "2026-01-12",
    image_url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
  },
];
