/**
 * Branże / sektory — sekcja marketingowa (inspiracja układem iFila, treści pod BARTOSZ WILK DEVELOPMENT).
 */
export type SectorIconName =
  | "ShoppingCart"
  | "GraduationCap"
  | "Zap"
  | "Heart"
  | "RadioTower"
  | "Truck"
  | "Car"
  | "Building2"
  | "Scale"
  | "Cog"
  | "Plane"
  | "Stethoscope";

export type SectorClient = {
  id: string;
  title: string;
  description: string;
  icon: SectorIconName;
};

export const SEKTORY_KLIENT_SECTION = {
  eyebrow: "Kto jest naszym Klientem",
  titleBefore: "Wspieramy firmy z wielu ",
  titleAccent: "sektorów",
  intro:
    "Do każdej działalności podchodzimy indywidualnie: zbieramy kontekst, wskazujemy ryzyka techniczne i dobieramy stack (np. Next.js, integracje, CMS) pod realny proces sprzedaży lub obsługi.",
  ctaLabel: "dowiedz się więcej",
} as const;

export const SEKTORY_KLIENT: SectorClient[] = [
  {
    id: "ecommerce",
    title: "E-commerce",
    description:
      "Sklepy internetowe, katalogi B2B, koszyk i płatności, integracje z kurierami i ERP — z naciskiem na szybkość, SEO produktowe i stabilny checkout.",
    icon: "ShoppingCart",
  },
  {
    id: "edukacja",
    title: "Edukacja",
    description:
      "Platformy szkoleniowe, podstrony kursów, rejestracje i materiały do pobrania — przejrzyście dla uczestnika i łatwe w utrzymaniu dla zespołu.",
    icon: "GraduationCap",
  },
  {
    id: "energia",
    title: "Energia",
    description:
      "Serwisy informacyjne i narzędzia dla firm z sektora energetycznego: czytelna architektura treści, formularze i integracje z systemami partnerskimi.",
    icon: "Zap",
  },
  {
    id: "fundacje",
    title: "Fundacje",
    description:
      "Strony misji, zbiórek i raportów — transparentność, dostępność (WCAG) i proste ścieżki dla darczyńców bez zbędnej złożoności technicznej.",
    icon: "Heart",
  },
  {
    id: "telekom-it",
    title: "Telekomunikacja i IT",
    description:
      "Panele administracyjne, MVP produktów, dokumentacja API i onboarding w przeglądarce — dla zespołów, które muszą skalować produkt cyfrowy.",
    icon: "RadioTower",
  },
  {
    id: "logistyka",
    title: "Logistyka",
    description:
      "Integracje z operatorami, statusy przesyłek, formularze zgłoszeniowe i widoki dla partnerów — mniej ręcznej pracy, więcej automatyzacji.",
    icon: "Truck",
  },
  {
    id: "motoryzacja",
    title: "Motoryzacja",
    description:
      "Prezentacja oferty, leady z formularzy, katalogi i podstrony dealerskie — szybkie ładowanie i spójny UX na mobile.",
    icon: "Car",
  },
  {
    id: "nieruchomosci",
    title: "Nieruchomości",
    description:
      "Listy ofert, filtry, szablony inwestycji i integracje z CRM — żeby handlowiec nie tracił czasu na ręczne odświeżanie treści.",
    icon: "Building2",
  },
  {
    id: "prawo",
    title: "Prawo i administracja",
    description:
      "Witryny kancelarii, formularze kontaktowe zgodne z RODO, struktura usług i obszary praktyki — przejrzyście dla klienta B2B i B2C.",
    icon: "Scale",
  },
  {
    id: "technika",
    title: "Technika i przemysł",
    description:
      "Katalogi produktów, karty techniczne, strefa dla partnerów i materiały do pobrania — treści techniczne w czytelnym układzie.",
    icon: "Cog",
  },
  {
    id: "turystyka",
    title: "Turystyka i hospitality",
    description:
      "Prezentacja obiektów, galerie, moduły rezerwacji lub linki do systemów bookingowych — podkreślenie atmosfery bez utraty wydajności strony.",
    icon: "Plane",
  },
  {
    id: "zdrowie",
    title: "Zdrowie i uroda",
    description:
      "Strony gabinetów i marek beauty, rezerwacje wizyt, integracja z narzędziami marketingowymi i dbałość o pierwsze wrażenie w Google.",
    icon: "Stethoscope",
  },
];
