export type GlossaryEntry = {
  id: string;
  term: string;
  definition: string;
};

/** Krótkie definicje — rozszerzaj według potrzeb (kolejność i tak jest sortowana po `term`). */
const RAW: GlossaryEntry[] = [
  {
    id: "api",
    term: "API",
    definition:
      "Interfejs programistyczny aplikacji — sposób, w jaki serwisy i aplikacje wymieniają się danymi (np. sklep ↔ system kurierski lub płatności). Zwykle opisany dokumentacją i adresami URL.",
  },
  {
    id: "audyt-seo",
    term: "Audyt SEO",
    definition:
      "Przegląd strony pod kątem widoczności w wyszukiwarkach: technika (szybkość, indeksacja, błędy), treści, linkowanie wewnętrzne i często profil linków zewnętrznych. Wynikiem jest lista rekomendacji do wdrożenia.",
  },
  {
    id: "backend",
    term: "Backend",
    definition:
      "Warstwa „pod spodem” serwisu: logika biznesowa, bazy danych, autoryzacja, integracje. Użytkownik jej nie widzi bezpośrednio, ale od niej zależy bezpieczeństwo, skalowalność i stabilność.",
  },
  {
    id: "cdn",
    term: "CDN (Content Delivery Network)",
    definition:
      "Sieć serwerów rozsiewających kopie statycznych plików (obrazy, skrypty) bliżej użytkownika. Skraca czas ładowania strony i odciąża główny hosting.",
  },
  {
    id: "cms",
    term: "CMS",
    definition:
      "System zarządzania treścią — panel, w którym bez programisty można edytować teksty, zdjęcia czy strukturę podstron. Może być „klasyczny” (np. WordPress) albo headless (treść przez API).",
  },
  {
    id: "ci-cd",
    term: "CI/CD",
    definition:
      "Ciągła integracja i wdrażanie: automatyczne testy i budowanie projektu po każdej zmianie oraz bezpieczne wypuszczanie wersji na serwer. Zmniejsza ryzyko regresji i przyspiesza iteracje.",
  },
  {
    id: "core-web-vitals",
    term: "Core Web Vitals",
    definition:
      "Zestaw metryk Google oceniających doświadczenie użytkownika: m.in. LCP (szybkość wyświetlenia głównej treści), INP (reakcja na interakcje), CLS (stabilność layoutu). Wpływają na SEO i konwersję.",
  },
  {
    id: "csr",
    term: "CSR (Client-Side Rendering)",
    definition:
      "Renderowanie interfejsu w przeglądarce po pobraniu JavaScriptu. Daje bogate interakcje; przy słabej optymalizacji bywa wolniejsze przy pierwszym wejściu niż SSR lub SSG.",
  },
  {
    id: "dns",
    term: "DNS",
    definition:
      "System tłumaczący nazwę domeny na adres IP serwera. Poprawna konfiguracja rekordów (A, CNAME, TXT itd.) jest kluczowa dla maili, subdomen i certyfikatów.",
  },
  {
    id: "domena",
    term: "Domena",
    definition:
      "Adres internetowy witryny (np. example.pl). Wymaga rejestracji u operatora i powiązania z DNS oraz hostingiem.",
  },
  {
    id: "front-end",
    term: "Front-end",
    definition:
      "To, co widać w przeglądarce: układ, animacje, formularze. Buduje się go zwykle w HTML/CSS/JavaScript, często w React lub podobnych bibliotekach.",
  },
  {
    id: "framework",
    term: "Framework",
    definition:
      "Szkielet narzędzi i konwencji przyspieszający budowę aplikacji (routing, budowanie, często integracja z hostingiem). Next.js to przykład frameworka na React.",
  },
  {
    id: "ga4",
    term: "Google Analytics 4 (GA4)",
    definition:
      "Narzędzie analityczne mierzące ruch, źródła wejść i zdarzenia (np. wysłanie formularza). Wymaga zgodnego wdrożenia z polityką prywatności i ewentualnym banerem cookies.",
  },
  {
    id: "google-search-console",
    term: "Google Search Console",
    definition:
      "Bezpłatny panel Google do monitorowania indeksacji, zapytań i błędów technicznych strony. Podstawowe narzędzie przy SEO.",
  },
  {
    id: "headless-cms",
    term: "Headless CMS",
    definition:
      "System treści oddzielony od warstwy wizualnej: treść jest serwowana przez API, a front (np. Next.js) sam decyduje o wyglądzie i wydajności. Wygodne przy większych serwisach i wielu kanałach.",
  },
  {
    id: "hosting",
    term: "Hosting",
    definition:
      "Serwer lub usługa chmurowa, na której działa strona lub API. Od wyboru hostingu zależy szybkość, skalowanie i koszty utrzymania.",
  },
  {
    id: "https",
    term: "HTTPS / certyfikat SSL",
    definition:
      "Szyfrowane połączenie przeglądarki z serwerem. Certyfikat SSL/TLS potwierdza tożsamość domeny. Dziś jest standardem i sygnałem zaufania dla użytkowników i wyszukiwarek.",
  },
  {
    id: "hydracja",
    term: "Hydracja (React)",
    definition:
      "Proces, w którym React „przejmuje” statyczny HTML wygenerowany na serwerze i podpina interakcje po stronie klienta. Ważna przy SSR/SSG w Next.js.",
  },
  {
    id: "indeksowanie",
    term: "Indeksowanie (wyszukiwarki)",
    definition:
      "Etap, w którym robot Google odkrywa stronę, analizuje ją i może dodać do indeksu wyników. Blokady w robots.txt, błędy serwera lub słaba treść mogą to utrudniać.",
  },
  {
    id: "isr",
    term: "ISR (Incremental Static Regeneration)",
    definition:
      "W Next.js: statyczna strona odświeżana w tle po czasie lub na żądanie — łączy szybkość SSG z aktualnością danych bez pełnego SSR przy każdym wejściu.",
  },
  {
    id: "json-ld",
    term: "JSON-LD",
    definition:
      "Format danych strukturalnych osadzanych w HTML (np. Organization, Product, FAQ). Ułatwia wyszukiwarkom zrozumienie treści i może wpływać na bogatsze wyniki (rich results).",
  },
  {
    id: "lighthouse",
    term: "Lighthouse",
    definition:
      "Narzędzie Chrome do audytu wydajności, dostępności, SEO i best practices. Dobry punkt odniesienia przy optymalizacji przed startem kampanii.",
  },
  {
    id: "metadata-seo",
    term: "Metadata (SEO)",
    definition:
      "Elementy jak tytuł strony, opis meta, Open Graph — opisują dokument dla przeglądarki i mediów społecznościowych. Powinny być unikalne i zgodne z treścią podstrony.",
  },
  {
    id: "next-js",
    term: "Next.js",
    definition:
      "Framework React z routingiem, SSR/SSG, optymalizacją obrazów i integracją z hostingiem (np. Vercel). Często wybierany do szybkich, SEO-friendly stron i sklepów.",
  },
  {
    id: "node-js",
    term: "Node.js",
    definition:
      "Środowisko uruchomieniowe JavaScript po stronie serwera. Używane do API, skryptów budowania i wielu narzędzi developerskich.",
  },
  {
    id: "open-graph",
    term: "Open Graph",
    definition:
      "Znaczniki meta opisujące podgląd linku (tytuł, obraz, opis) przy udostępnianiu w social mediach. Uzupełniają klasyczny meta description.",
  },
  {
    id: "react",
    term: "React",
    definition:
      "Biblioteka JavaScript do budowy interfejsów z komponentów. Stanowi bazę dla Next.js i wielu nowoczesnych aplikacji webowych.",
  },
  {
    id: "rest-api",
    term: "REST API",
    definition:
      "Popularny styl API oparty na metodach HTTP i zasobach (adresy URL + JSON). Prosty w integracji z zewnętrznymi systemami.",
  },
  {
    id: "responsywnosc",
    term: "Responsywność (RWD)",
    definition:
      "Dostosowanie layoutu do szerokości ekranu (telefon, tablet, desktop). Dziś to standard — Google indeksuje głównie wersję mobilną.",
  },
  {
    id: "robots-txt",
    term: "robots.txt",
    definition:
      "Plik w katalogu głównym witryny z instrukcjami dla robotów (co crawlować). Nie zastępuje zabezpieczeń — wrażliwe ścieżki i tak trzeba chronić serwerowo.",
  },
  {
    id: "seo-techniczne",
    term: "SEO techniczne",
    definition:
      "Optymalizacja pod roboty i Core Web Vitals: poprawne nagłówki, mapa strony, przekierowania, kanoniczne URL, błędy 404, struktura danych, szybkość ładowania.",
  },
  {
    id: "sitemap-xml",
    term: "Mapa strony (sitemap.xml)",
    definition:
      "Lista adresów URL w formacie XML ułatwiająca wyszukiwarkom odkrywanie podstron. Warto ją aktualizować przy większych serwisach.",
  },
  {
    id: "ssg",
    term: "SSG (Static Site Generation)",
    definition:
      "Generowanie gotowego HTML w czasie budowania lub rewalidacji. Bardzo szybkie serwowanie i dobre pod SEO dla treści, które nie muszą być świeże co sekundę.",
  },
  {
    id: "ssr",
    term: "SSR (Server-Side Rendering)",
    definition:
      "HTML budowany przy każdym żądaniu na serwerze. Przydatne przy spersonalizowanych lub często zmiennych danych; wymaga wydajnego hostingu.",
  },
  {
    id: "staging",
    term: "Staging (środowisko testowe)",
    definition:
      "Kopia produkcyjnej aplikacji do testów przed publikacją. Pozwala sprawdzić zmiany bez ryzyka dla klientów końcowych.",
  },
  {
    id: "typescript",
    term: "TypeScript",
    definition:
      "JavaScript z typami statycznymi. Ułatwia utrzymanie większych projektów i ogranicza błędy już na etapie pisania kodu.",
  },
  {
    id: "ui-ux",
    term: "UI / UX",
    definition:
      "UI to wygląd i elementy interfejsu; UX to całościowe doświadczenie użytkownika (jasność ścieżek, formularze, komunikaty błędów). Oba wpływają na konwersję i postrzeganą jakość marki.",
  },
  {
    id: "utrzymanie-strony",
    term: "Utrzymanie strony",
    definition:
      "Aktualizacje bezpieczeństwa, bibliotek, kopie zapasowe, monitoring i drobne poprawki po starcie. Zapobiega „zepsuciu się” serwisu po miesiącach bez opieki.",
  },
  {
    id: "wcag",
    term: "WCAG (dostępność)",
    definition:
      "Wytyczne dostępności treści internetowych: kontrast, klawiatura, opisy alternatywne, semantyka HTML. Część wymagań wynika też z przepisów (np. ustawa o dostępności cyfrowej).",
  },
  {
    id: "webhook",
    term: "Webhook",
    definition:
      "Automatyczne powiadomienie HTTP wysyłane przez jeden system do drugiego po zdarzeniu (np. opłacone zamówienie → magazyn). Używane w integracjach e-commerce i SaaS.",
  },
];

function sortPl(a: GlossaryEntry, b: GlossaryEntry) {
  return a.term.localeCompare(b.term, "pl", { sensitivity: "base" });
}

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [...RAW].sort(sortPl);
