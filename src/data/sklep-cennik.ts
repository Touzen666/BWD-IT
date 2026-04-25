/** Cennik wykonania sklepu internetowego — pakiety porównawcze (orientacyjne). */
export const SKLEP_CENNIK_VAT_RATE = 0.23;

export const SKLEP_CENNIK_TIERS = [
  {
    id: "standard",
    name: "Standard",
    subtitle: "Najlepszy na start",
    priceNet: 4200,
    recommended: false,
  },
  {
    id: "biznes",
    name: "Biznes",
    subtitle: "Dla małych firm",
    priceNet: 5400,
    recommended: true,
  },
  {
    id: "premium",
    name: "Premium",
    subtitle: "Indywidualne rozwiązania",
    priceNet: 7800,
    recommended: false,
  },
] as const;

export type SklepTierId = (typeof SKLEP_CENNIK_TIERS)[number]["id"];

export const SKLEP_CENNIK_ROWS: {
  label: string;
  standard: string;
  biznes: string;
  premium: string;
}[] = [
  { label: "Liczba podstron (szacunkowo)", standard: "do 5", biznes: "do 10", premium: "indywidualnie" },
  {
    label: "System sklepu i CMS",
    standard: "autorski system React + Next.js + autorski CMS (niższe koszty utrzymania niż WordPress) lub WooCommerce wg briefu",
    biznes: "jak Standard + rozszerzony katalog i wygodniejsza edycja treści w CMS",
    premium: "jak Biznes + integracje pod zamówienie i dedykowane moduły panelu",
  },
  {
    label: "Indywidualny projekt graficzny",
    standard: "szablon premium + dopasowanie brandu",
    biznes: "tak",
    premium: "pełna personalizacja UI",
  },
  { label: "Integracja z kurierem / etykiety", standard: "podstawowa", biznes: "rozszerzona", premium: "rozszerzona + ERP (wg zakresu)" },
  { label: "Blog / aktualności", standard: "nie", biznes: "tak", premium: "tak" },
  { label: "Filtry w katalogu", standard: "podstawowe", biznes: "zaawansowane", premium: "zaawansowane + faceted (wg potrzeb)" },
  { label: "Chat / widget kontaktu", standard: "nie", biznes: "opcjonalnie", premium: "tak" },
  { label: "Optymalizacja SEO pod produkt", standard: "podstawowa", biznes: "rozbudowana", premium: "rozbudowana + plan treści" },
  { label: "Liczba sprintów (2-3 tygodniowych)", standard: "2 sprinty", biznes: "3 sprinty", premium: "3 sprinty" },
  { label: "Płatności online", standard: "tak (1 operator)", biznes: "tak (+ dodatkowe wg integracji)", premium: "tak (+ wiele bramek / subskrypcje wg zakresu)" },
];

export const SKLEP_CENNIK_ADDONS: { title: string; priceHint: string }[] = [
  { title: "Dodatkowa podstrona", priceHint: "300 zł netto" },
  { title: "Copywriting", priceHint: "80 zł / 1000 zzs" },
  { title: "Dodatkowy język wersji sklepu", priceHint: "od 1000 zł netto" },
  { title: "Integracja dropshipping", priceHint: "od 600 zł netto" },
  { title: "Integracja Baselinker", priceHint: "od 600 zł netto" },
];
