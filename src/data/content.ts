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
  sources?: { label: string; url: string }[];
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
  "WILK DEVELOPMENT to zespół skupiony na tworzeniu stron internetowych i aplikacji webowych dla firm, które chcą wyglądać profesjonalnie online i mieć technologię „pod kontrolą”. Łączymy estetykę z wydajnością: czytelna architektura informacji, szybkie ładowanie i przemyślany UX. Pracujemy iteracyjnie — od prototypu po produkcję — z jednym stałym kontaktem po stronie zespołu. Posiadamy własne komponenty, które można osadzić na dowolnej stronie WWW, oraz własny system CMS — w podobnym duchu co WordPress czy Squarespace: wygodna edycja treści i szablonów przy pełnej kontroli nad wdrożeniem.";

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
        "Sklep w autorskim stacku React + Next.js + autorski CMS — mniej wtyczek i niższe koszty utrzymania niż typowy WordPress",
        "UX katalogu, koszyk, checkout, wydajność i SEO pod produkt",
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
      "WILK DEVELOPMENT dostarcza projekt UI, implementację w Next.js, treści startowe, analitykę i checklistę SEO przed publikacją. W razie potrzeby wdrażamy też nasze komponenty do osadzenia na istniejącej witrynie oraz własny CMS do dalszej pracy z treścią.",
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
    image_url: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80&auto=format&fit=crop",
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
  {
    id: "google-business-profile-lokalne-seo",
    category: "seo",
    title: "Google Business Profile i lokalne SEO — co ustawić przed pierwszą kampanią",
    excerpt:
      "Profil firmy w Google, spójne dane NAP i opinie: fundament widoczności lokalnej zanim zaczniesz inwestować w reklamy.",
    body: [
      "Dla wielu firm lokalnych pierwszym punktem kontaktu nie jest strona główna, tylko wynik w Mapach Google. Dlatego profil Google Business Profile powinien być traktowany jak element serwisu: wymaga aktualnych danych, dobrych kategorii, zdjęć, usług i procesu zbierania opinii.",
      "## Co sprawdzić w profilu",
      "Podstawą są spójne dane NAP: nazwa, adres i telefon powinny zgadzać się ze stroną, stopką, formularzem i katalogami branżowymi. Warto uzupełnić godziny otwarcia, atrybuty, link do kontaktu oraz opisy usług napisane językiem klienta, nie wewnętrznym żargonem firmy.",
      "## Jak połączyć GBP ze stroną",
      "Strona powinna wzmacniać profil: osobna podstrona kontaktowa, jasne dane firmy, schema.org LocalBusiness tam, gdzie ma to sens, oraz treści odpowiadające na lokalne zapytania. Dopiero na takim fundamencie reklamy i pozycjonowanie mają sensowny punkt startu.",
    ].join("\n"),
    date: "2026-04-23",
    image_url: "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80&auto=format&fit=crop",
    sources: [
      { label: "Google Business Profile — pomoc dla właścicieli firm", url: "https://support.google.com/business/" },
      { label: "Google Search Central — SEO Starter Guide", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
      { label: "Schema.org — LocalBusiness", url: "https://schema.org/LocalBusiness" },
    ],
  },
  {
    id: "structured-data-schema-org-w-praktyce",
    category: "seo",
    title: "Dane strukturalne schema.org — kiedy pomagają stronie firmowej",
    excerpt:
      "LocalBusiness, FAQ, Article i Product: jak używać danych strukturalnych bez sztucznego upychania znaczników.",
    body: [
      "Dane strukturalne pomagają wyszukiwarkom zrozumieć, czym jest podstrona: artykułem, produktem, firmą lokalną, FAQ albo wydarzeniem. Nie zastępują dobrej treści, ale porządkują informacje i zmniejszają ryzyko, że robot wyszukiwarki odczyta stronę niezgodnie z intencją.",
      "## Najczęstsze typy dla stron firmowych",
      "W praktyce najczęściej spotykamy Article dla bloga, Product dla kart produktów, FAQPage dla sekcji pytań oraz LocalBusiness przy firmach lokalnych. Ważne, aby znaczniki odzwierciedlały realną treść widoczną na stronie.",
      "## Jak wdrażać bez chaosu",
      "Najbezpieczniej traktować schema.org jako część checklisty publikacji: generować JSON-LD w komponencie strony, walidować go i aktualizować razem z treścią. Ręczne kopiowanie losowych snippetów zwykle kończy się rozjazdem między kodem a treścią.",
    ].join("\n"),
    date: "2026-04-21",
    image_url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80&auto=format&fit=crop",
    sources: [
      { label: "Schema.org — dokumentacja", url: "https://schema.org/" },
      { label: "Google Search Central — Structured data", url: "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data" },
      { label: "Rich Results Test", url: "https://search.google.com/test/rich-results" },
    ],
  },
  {
    id: "page-speed-insights-jak-czytac-raport",
    category: "seo",
    title: "PageSpeed Insights — jak czytać raport bez paniki",
    excerpt:
      "Dlaczego wynik 100/100 nie zawsze jest celem i które metryki są ważniejsze dla biznesu.",
    body: [
      "PageSpeed Insights miesza dane laboratoryjne z danymi od realnych użytkowników. To bardzo przydatne narzędzie, ale łatwo wyciągnąć z niego zły wniosek: sam wynik punktowy nie mówi, czy strona dobrze sprzedaje ani czy użytkownik rozumie ofertę.",
      "## Field data kontra lab data",
      "Dane terenowe pokazują doświadczenie prawdziwych odwiedzających, ale pojawiają się tylko wtedy, gdy strona ma wystarczający ruch. Dane laboratoryjne są natychmiastowe, więc dobrze nadają się do regresji po zmianach, lecz nie oddają wszystkich urządzeń i sieci klientów.",
      "## Priorytety poprawek",
      "Najpierw szukamy elementów widocznych dla użytkownika: duże zdjęcia hero, fonty, skrypty śledzące i niestabilne komponenty. Dopiero potem optymalizujemy detale. Celem jest stabilnie szybka strona, nie jednorazowy screenshot z idealnym wynikiem.",
    ].join("\n"),
    date: "2026-04-19",
    image_url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80&auto=format&fit=crop",
    sources: [
      { label: "PageSpeed Insights", url: "https://pagespeed.web.dev/" },
      { label: "web.dev — Core Web Vitals", url: "https://web.dev/vitals/" },
      { label: "Chrome for Developers — Lighthouse", url: "https://developer.chrome.com/docs/lighthouse/overview" },
    ],
  },
  {
    id: "wcag-dostepnosc-strony-firmowej",
    category: "development",
    title: "Dostępność WCAG na stronie firmowej — praktyczne minimum",
    excerpt:
      "Kontrast, klawiatura, tekst alternatywny i formularze: obszary, które warto sprawdzić w każdym wdrożeniu.",
    body: [
      "Dostępność nie jest dodatkiem dla dużych instytucji. To sposób projektowania, dzięki któremu strona działa lepiej dla osób z różnymi urządzeniami, ograniczeniami i sytuacjami: od czytnika ekranu po korzystanie z telefonu w słabym świetle.",
      "## Minimum, które daje szybki efekt",
      "Najczęstsze problemy to za słaby kontrast, brak widocznego focusu, nieopisane przyciski ikonowe, formularze bez etykiet i obrazy bez sensownego altu. Wiele z tych rzeczy da się poprawić bez przebudowy całego serwisu.",
      "## Dostępność a jakość kodu",
      "Semantyczny HTML, poprawne nagłówki i przewidywalne formularze pomagają także SEO i utrzymaniu kodu. Jeżeli komponent jest zrozumiały dla technologii wspomagających, zwykle jest też łatwiejszy do testowania.",
    ].join("\n"),
    date: "2026-04-16",
    image_url: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&q=80&auto=format&fit=crop",
    sources: [
      { label: "W3C — WCAG Overview", url: "https://www.w3.org/WAI/standards-guidelines/wcag/" },
      { label: "MDN — Accessibility", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility" },
      { label: "WAI — Easy Checks", url: "https://www.w3.org/WAI/test-evaluate/preliminary/" },
    ],
  },
  {
    id: "bezpieczenstwo-formularzy-kontaktowych",
    category: "development",
    title: "Bezpieczeństwo formularzy kontaktowych — spam, walidacja i prywatność",
    excerpt:
      "Co musi mieć formularz, żeby nie stał się źródłem spamu, wycieku danych albo fałszywych leadów.",
    body: [
      "Formularz kontaktowy wydaje się prosty, ale łączy kilka ryzyk: spam, wstrzyknięcia treści, niepoprawne dane, brak zgód i chaotyczne przechowywanie zapytań. Dlatego warto projektować go jak mały proces biznesowy, nie tylko kilka pól w HTML.",
      "## Walidacja i ograniczenie nadużyć",
      "Podstawą jest walidacja po stronie klienta i serwera, limitowanie liczby wysyłek, ochrona przed botami oraz kontrola załączników, jeśli formularz je obsługuje. Same komunikaty błędów powinny pomagać użytkownikowi, ale nie zdradzać niepotrzebnych szczegółów technicznych.",
      "## Dane osobowe",
      "Wiadomości z formularza powinny trafiać do ustalonego miejsca: skrzynki, CRM albo systemu zgłoszeń. Trzeba wiedzieć, kto ma dostęp do danych, jak długo są przechowywane i jak użytkownik może skorzystać ze swoich praw.",
    ].join("\n"),
    date: "2026-04-14",
    image_url: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=800&q=80&auto=format&fit=crop",
    sources: [
      { label: "OWASP — Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { label: "OWASP — Automated Threats to Web Applications", url: "https://owasp.org/www-project-automated-threats-to-web-applications/" },
      { label: "UODO — poradniki i materiały", url: "https://uodo.gov.pl/pl/p/poradniki" },
    ],
  },
  {
    id: "headless-cms-czy-wordpress",
    category: "development",
    title: "Headless CMS czy WordPress — jak wybrać panel treści",
    excerpt:
      "Porównanie decyzji: łatwość edycji, bezpieczeństwo, koszt utrzymania i elastyczność frontendu.",
    body: [
      "Panel CMS powinien pasować do procesu firmy. Dla jednych najlepszy będzie WordPress z gotowym ekosystemem, dla innych headless CMS z osobnym frontendem, a czasem własny panel dopasowany do konkretnych typów treści.",
      "## Pytania przed wyborem",
      "Ile osób będzie edytować treści? Czy potrzebne są role i workflow akceptacji? Czy strona ma mieć blog, katalog produktów, wiele języków albo integracje? Odpowiedzi na te pytania są ważniejsze niż moda na konkretną technologię.",
      "## Ryzyko utrzymania",
      "WordPress przyspiesza start, ale wymaga dbałości o aktualizacje, wtyczki i bezpieczeństwo. Headless CMS daje większą kontrolę nad frontendem, lecz wymaga lepszego procesu wdrożeniowego. Własny CMS ma sens wtedy, gdy powtarzalność projektów lub nietypowy workflow uzasadniają inwestycję.",
    ].join("\n"),
    date: "2026-04-12",
    image_url: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80&auto=format&fit=crop",
    sources: [
      { label: "WordPress — Developer Resources", url: "https://developer.wordpress.org/" },
      { label: "MDN — Client-side web APIs", url: "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Client-side_web_APIs" },
      { label: "Next.js Docs", url: "https://nextjs.org/docs" },
    ],
  },
  {
    id: "platnosci-online-w-sklepie",
    category: "ecommerce",
    title: "Płatności online w sklepie — Stripe, PayPal i operatorzy lokalni",
    excerpt:
      "Jak zaplanować płatności, webhooks, statusy zamówień i testy przed uruchomieniem kampanii.",
    body: [
      "Płatności to jeden z najbardziej wrażliwych elementów sklepu. Nie wystarczy wkleić przycisku operatora: trzeba obsłużyć statusy, błędy, ponowienia, zwroty i sytuacje, w których klient zapłacił, ale przeglądarka nie wróciła poprawnie do sklepu.",
      "## Webhooks i status zamówienia",
      "Sklep powinien aktualizować zamówienie na podstawie zdarzeń serwerowych od operatora płatności, a nie wyłącznie po przekierowaniu użytkownika. To ogranicza liczbę błędnych statusów i ręcznej obsługi.",
      "## Testy przed startem",
      "Przed kampanią warto przejść pełny scenariusz: udana płatność, odmowa karty, przerwana sesja, zwrot, email potwierdzający i faktura lub dokument sprzedaży. Dopiero wtedy reklamy nie przepalają budżetu przez problemy techniczne.",
    ].join("\n"),
    date: "2026-04-10",
    image_url: "https://images.unsplash.com/photo-1556742111-a301076d9d18?w=800&q=80&auto=format&fit=crop",
    sources: [
      { label: "Stripe Docs — Payments", url: "https://docs.stripe.com/payments" },
      { label: "Stripe Docs — Webhooks", url: "https://docs.stripe.com/webhooks" },
      { label: "PayPal Developer — Checkout", url: "https://developer.paypal.com/docs/checkout/" },
    ],
  },
  {
    id: "feed-produktowy-meta-tiktok",
    category: "ecommerce",
    title: "Feed produktowy dla Meta i TikTok — co przygotować w sklepie",
    excerpt:
      "Nazwy, opisy, zdjęcia, warianty i zdarzenia zakupowe: techniczny fundament kampanii produktowych.",
    body: [
      "Kampanie produktowe działają dobrze wtedy, gdy sklep ma uporządkowany katalog. Feed produktowy powinien zawierać aktualne ceny, dostępność, warianty, zdjęcia i identyfikatory, które nie zmieniają się przy każdej aktualizacji.",
      "## Jakość danych produktowych",
      "Najczęstsze problemy to zbyt krótkie nazwy, brak kategorii, zdjęcia w różnych proporcjach i opisy bez informacji zakupowych. Feed nie powinien być zrzutem przypadkowych danych z panelu, tylko warstwą przygotowaną pod kanały reklamowe.",
      "## Zdarzenia i pomiar",
      "Katalog to połowa pracy. Druga połowa to zdarzenia: view content, add to cart, initiate checkout i purchase. Bez nich algorytmy reklamowe mają mniej sygnałów, a raportowanie sprzedaży jest mniej wiarygodne.",
    ].join("\n"),
    date: "2026-04-08",
    image_url: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=800&q=80&auto=format&fit=crop",
    sources: [
      { label: "Meta Business Help — katalogi", url: "https://www.facebook.com/business/help/1275400645914358" },
      { label: "TikTok Business Help Center — Catalog", url: "https://ads.tiktok.com/help/category/catalog" },
      { label: "Google Merchant Center Help", url: "https://support.google.com/merchants/" },
    ],
  },
  {
    id: "google-analytics-4-zdarzenia",
    category: "seo",
    title: "GA4: zdarzenia, konwersje i sensowny pomiar strony firmowej",
    excerpt:
      "Jak mierzyć formularze, kliknięcia telefonu i pobrania bez zalewania raportów śmieciowymi eventami.",
    body: [
      "Analityka powinna odpowiadać na pytania biznesowe: które kanały przynoszą zapytania, które podstrony pomagają w decyzji i gdzie użytkownicy odpadają. GA4 daje duże możliwości, ale bez planu zdarzeń szybko robi się szum.",
      "## Plan pomiaru",
      "Zanim wdrożysz tagi, wypisz najważniejsze akcje: wysłanie formularza, kliknięcie telefonu, mail, pobranie PDF, przejście do koszyka. Każde zdarzenie powinno mieć nazwę, parametry i decyzję, czy jest konwersją.",
      "## Jakość danych",
      "Trzeba odfiltrować ruch wewnętrzny, uważać na duplikację tagów i sprawdzać, czy zgody cookie nie blokują pomiaru w nieprzewidziany sposób. Lepiej mieć mniej zdarzeń, ale wiarygodnych.",
    ].join("\n"),
    date: "2026-04-06",
    image_url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80&auto=format&fit=crop",
    sources: [
      { label: "Google Analytics Help — GA4 events", url: "https://support.google.com/analytics/answer/9322688" },
      { label: "Google Analytics Help — conversions", url: "https://support.google.com/analytics/answer/9267568" },
      { label: "Google Tag Manager Help", url: "https://support.google.com/tagmanager/" },
    ],
  },
  {
    id: "content-security-policy-dla-strony",
    category: "maintenance",
    title: "Content Security Policy — czy ma sens na stronie firmowej",
    excerpt:
      "CSP jako dodatkowa warstwa bezpieczeństwa: kiedy pomaga, a kiedy blokuje źle opisane integracje.",
    body: [
      "Content Security Policy pozwala ograniczyć, skąd strona może ładować skrypty, style, obrazy i ramki. To nie zastępuje bezpiecznego kodu, ale może zmniejszyć skutki niektórych ataków XSS i przypadkowego dołączenia niechcianych zasobów.",
      "## Dlaczego CSP bywa trudne",
      "Nowoczesne strony korzystają z wielu narzędzi: analityki, czatów, map, płatności, osadzonych filmów. Każde z nich wymaga jawnego wpisania domen. Zbyt agresywna polityka potrafi zepsuć produkcję, dlatego wdrożenie zwykle zaczyna się od trybu raportowania.",
      "## Praktyczny start",
      "Najpierw zinwentaryzuj zewnętrzne skrypty, usuń niepotrzebne i dopiero potem projektuj politykę. Warto też dodać nagłówki bezpieczeństwa konsekwentnie w konfiguracji hostingu lub aplikacji.",
    ].join("\n"),
    date: "2026-04-03",
    image_url: "https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=800&q=80&auto=format&fit=crop",
    sources: [
      { label: "MDN — Content Security Policy", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP" },
      { label: "web.dev — CSP", url: "https://web.dev/articles/csp" },
      { label: "OWASP — Content Security Policy Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html" },
    ],
  },
  {
    id: "backupy-i-plan-odtworzeniowy",
    category: "maintenance",
    title: "Backup strony i plan odtworzeniowy — czego wymagać od wykonawcy",
    excerpt:
      "Kopie plików, bazy, test przywracania i odpowiedzialność: minimum dla strony, sklepu lub aplikacji.",
    body: [
      "Backup nie istnieje, dopóki nie został przetestowany. Sam folder z kopiami na tym samym serwerze nie wystarczy, jeśli awaria obejmie hosting, błąd wdrożenia albo przypadkowe usunięcie danych.",
      "## Co powinno być kopiowane",
      "Dla prostej strony często wystarczy repozytorium i konfiguracja hostingu. Dla CMS lub sklepu potrzebna jest baza danych, pliki użytkowników, media, konfiguracje integracji i dokumentacja sposobu odtworzenia.",
      "## RTO i RPO po ludzku",
      "RTO mówi, jak szybko trzeba przywrócić usługę, a RPO ile danych maksymalnie można stracić. Sklep z zamówieniami ma inne wymagania niż statyczny landing, dlatego plan backupu powinien wynikać z ryzyka biznesowego.",
    ].join("\n"),
    date: "2026-03-30",
    image_url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80&auto=format&fit=crop",
    sources: [
      { label: "NIST — Contingency Planning Guide", url: "https://csrc.nist.gov/publications/detail/sp/800-34/rev-1/final" },
      { label: "OWASP — Logging Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html" },
      { label: "MDN — HTTP caching", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching" },
    ],
  },
  {
    id: "regulamin-sklepu-i-polityka-prywatnosci",
    category: "business",
    title: "Regulamin sklepu i polityka prywatności — co przygotować przed wdrożeniem",
    excerpt:
      "Dokumenty prawne nie powinny być ostatnim zadaniem przed publikacją sklepu. Wpływają na checkout, zgody i obsługę zamówień.",
    body: [
      "Dokumenty prawne w sklepie nie są tylko plikami w stopce. Ich treść wpływa na proces zakupowy: zgody, zwroty, reklamacje, płatności, dostawę, newsletter i obsługę danych osobowych.",
      "## Dlaczego warto zacząć wcześnie",
      "Jeśli regulamin powstaje na końcu, często okazuje się, że checkout nie zbiera właściwych zgód albo formularze nie informują o przetwarzaniu danych. To powoduje poprawki w UI i opóźnia start kampanii.",
      "## Technologia a proces prawny",
      "Wykonawca techniczny powinien wiedzieć, jakie zgody mają być wymagane, które checkboxy są opcjonalne, jakie dokumenty linkować oraz jak długo przechowywać dane. Treść dokumentów najlepiej przygotować z prawnikiem, ale wdrożenie musi odzwierciedlać realny proces.",
    ].join("\n"),
    date: "2026-03-26",
    image_url: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80&auto=format&fit=crop",
    sources: [
      { label: "UODO — obowiązek informacyjny", url: "https://uodo.gov.pl/pl/138/1228" },
      { label: "UOKiK — prawa konsumenta", url: "https://uokik.gov.pl/prawa-konsumenta" },
      { label: "EUR-Lex — RODO/GDPR", url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj" },
    ],
  },
  {
    id: "migracja-z-wordpress-na-nextjs",
    category: "development",
    title: "Migracja z WordPress na Next.js — kiedy to ma sens",
    excerpt:
      "Wydajność, bezpieczeństwo i kontrola frontendu kontra koszt przebudowy oraz utrzymania CMS.",
    body: [
      "Migracja z WordPress na Next.js nie powinna być decyzją estetyczną. Ma sens wtedy, gdy obecny serwis ogranicza wydajność, bezpieczeństwo, rozwój frontendu albo integracje, których firma realnie potrzebuje.",
      "## Co zostawić, co przepisać",
      "Często najlepszy model to etapowanie: najpierw audyt treści i URL, potem nowy frontend, przekierowania, migracja danych i dopiero na końcu porządki w panelu redakcyjnym. Nie wszystko trzeba przepisywać naraz.",
      "## SEO przy migracji",
      "Największe ryzyko to utrata widoczności przez błędne przekierowania, zmianę struktury nagłówków lub brak metadanych. Przed wdrożeniem warto przygotować mapę URL, listę najważniejszych podstron i plan monitorowania w Search Console.",
    ].join("\n"),
    date: "2026-03-18",
    image_url: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&q=80&auto=format&fit=crop",
    sources: [
      { label: "Next.js Docs", url: "https://nextjs.org/docs" },
      { label: "WordPress REST API Handbook", url: "https://developer.wordpress.org/rest-api/" },
      { label: "Google Search Central — Site moves", url: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" },
    ],
  },
  {
    id: "monitoring-uptime-i-bledow-frontu",
    category: "maintenance",
    title: "Monitoring uptime i błędów frontu — co warto mierzyć po publikacji",
    excerpt:
      "Dlaczego sama informacja „strona działa” nie wystarcza i jak wykrywać błędy zanim zgłosi je klient.",
    body: [
      "Po publikacji zaczyna się normalne życie serwisu: zmieniają się przeglądarki, integracje, treści i zachowania użytkowników. Monitoring pozwala zauważyć regresje wcześniej niż klient, który nie może wysłać formularza albo dokończyć zakupu.",
      "## Uptime to za mało",
      "Ping HTTP może zwracać 200, a formularz nadal może nie działać. Dlatego poza dostępnością warto mierzyć błędy JavaScript, odpowiedzi API, czas ładowania kluczowych stron i konwersje techniczne.",
      "## Alerty i odpowiedzialność",
      "Monitoring ma sens wtedy, gdy ktoś reaguje na alerty. Warto ustalić progi, kanał powiadomień, priorytety i godziny obsługi, bo nie każdy komunikat wymaga reakcji o drugiej w nocy.",
    ].join("\n"),
    date: "2026-03-14",
    image_url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80&auto=format&fit=crop",
    sources: [
      { label: "MDN — Performance API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Performance_API" },
      { label: "web.dev — Measure performance", url: "https://web.dev/learn/performance/measure" },
      { label: "Google Search Console", url: "https://search.google.com/search-console/about" },
    ],
  },
  {
    id: "ai-w-obsludze-leadow-na-stronie",
    category: "business",
    title: "AI w obsłudze leadów na stronie — gdzie pomaga, a gdzie szkodzi",
    excerpt:
      "Chatbot, podsumowania zapytań i kwalifikacja leadów: praktyczne zastosowania AI bez obiecywania magii.",
    body: [
      "AI może skrócić czas reakcji na zapytania, porządkować zgłoszenia i pomagać w kwalifikacji leadów. Nie zastąpi jednak jasnej oferty, dobrego formularza i procesu sprzedażowego po stronie firmy.",
      "## Dobre zastosowania",
      "Najbezpieczniejsze scenariusze to podsumowanie treści formularza, klasyfikacja tematu, sugestia odpowiedzi dla człowieka albo chatbot odpowiadający na bazie zatwierdzonych materiałów. W każdym przypadku trzeba kontrolować, jakie dane trafiają do modelu.",
      "## Ryzyka",
      "Największe ryzyka to halucynacje, nieaktualne informacje i niepotrzebne przesyłanie danych osobowych. Dlatego wdrożenie AI powinno mieć logi, ograniczenia, jasne komunikaty dla użytkownika i możliwość przejęcia rozmowy przez człowieka.",
    ].join("\n"),
    date: "2026-03-08",
    image_url: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80&auto=format&fit=crop",
    sources: [
      { label: "OpenAI — API documentation", url: "https://platform.openai.com/docs" },
      { label: "NIST — AI Risk Management Framework", url: "https://www.nist.gov/itl/ai-risk-management-framework" },
      { label: "UODO — ochrona danych osobowych", url: "https://uodo.gov.pl/" },
    ],
  },
];
