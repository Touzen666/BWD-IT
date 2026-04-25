/** Pakiety „witryna informacyjna” — cennik porównawczy (orientacyjny, Rzeszów / cała Polska). */
export const RZESZOW_CENNIK_VAT_RATE = 0.23;

export const RZESZOW_CENNIK_TIERS = [
  { id: "mini", name: "Mini", priceNet: 1900, recommended: false },
  { id: "medium", name: "Medium", priceNet: 2800, recommended: true },
  { id: "premium", name: "Premium", priceNet: 3900, recommended: false },
] as const;

export type RzeszowTierId = (typeof RZESZOW_CENNIK_TIERS)[number]["id"];

/** Wiersze tabeli: treść komórki — „tak” | „nie” | dowolny string. */
export const RZESZOW_CENNIK_ROWS: {
  label: string;
  mini: string;
  medium: string;
  premium: string;
}[] = [
  { label: "Liczba podstron (szacunkowo)", mini: "do 5", medium: "do 10", premium: "do 15" },
  { label: "Makieta strony (Figma / Adobe XD)", mini: "podstawowa", medium: "rozszerzona", premium: "rozszerzona" },
  { label: "Layout responsywny (RWD)", mini: "tak", medium: "tak", premium: "tak" },
  { label: "Panel CMS (edycja treści)", mini: "tak", medium: "tak", premium: "tak" },
  { label: "Pomoc przy hostingu i domenie", mini: "tak", medium: "tak", premium: "tak" },
  { label: "Konfiguracja skrzynek e-mail", mini: "tak", medium: "tak", premium: "tak" },
  { label: "Osadzenie grafiki / wideo", mini: "tak", medium: "tak", premium: "tak" },
  { label: "Dobór kolorystyki", mini: "tak", medium: "tak", premium: "tak" },
  { label: "Mapa Google", mini: "tak", medium: "tak", premium: "tak" },
  { label: "Konfiguracja social media", mini: "tak", medium: "tak", premium: "tak" },
  { label: "Formularz kontaktowy", mini: "tak", medium: "tak", premium: "tak" },
  { label: "Skrypty analityki (np. GA4)", mini: "tak", medium: "tak", premium: "tak" },
  { label: "Film w tle", mini: "nie", medium: "tak", premium: "tak" },
  { label: "Wdrożenie newslettera", mini: "nie", medium: "tak", premium: "tak" },
  { label: "Pop-up (zgody / CTA)", mini: "nie", medium: "tak", premium: "tak" },
  { label: "Optymalizacja SEO on-site", mini: "podstawowa", medium: "rozbudowana", premium: "rozbudowana" },
  {
    label: "Liczba sprintów (2-3 tygodniowych)",
    mini: "bez limitu w 2 sprintach",
    medium: "bez limitu w 3 sprintach",
    premium: "bez limitu w 3 sprintach",
  },
];

export const RZESZOW_CENNIK_ADDONS: { title: string; priceHint: string }[] = [
  { title: "Dodatkowa podstrona", priceHint: "od 300 zł netto" },
  { title: "Dodatkowe teksty (copywriting)", priceHint: "od 80 zł / 1000 zzs" },
  { title: "Dodatkowy język wersji językowej", priceHint: "od 500 zł netto" },
];
