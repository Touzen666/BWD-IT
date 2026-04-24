/** Sekcja „problemy klientów” — inspiracja układem iFila, treści pod BWD. */

export type ProblemItem = {
  id: string;
  title: string;
  body: string;
  /** Pierwszy akcent w kolorze marki (fiolet). */
  accentTitle?: boolean;
};

export const PROBLEMY_KLIENT_SECTION = {
  eyebrow: "Jakie problemy rozwiązujemy",
  titleBefore: "Z jakimi wyzwaniami mierzą się nasi ",
  titleAccent: "przyszli",
  titleAfter: " Klienci?",
  ctaLabel: "Poznaj więcej przykładów",
} as const;

export const PROBLEMY_KLIENT: ProblemItem[] = [
  {
    id: "ui",
    title: "Nieatrakcyjny interfejs",
    accentTitle: true,
    body:
      "Projektujemy widoki, które nie tylko wyglądają nowocześnie, ale prowadzą użytkownika po ścieżce zakupowej lub kontaktu — z jasną hierarchią, CTA i treścią pod konwersję.",
  },
  {
    id: "wydajnosc",
    title: "Niska wydajność",
    body:
      "Wdrożenia w Next.js i na CDN, porządek w assetach i obrazach oraz audyt Core Web Vitals — szybsza strona to lepsze SEO i mniej porzuceń w koszyku.",
  },
  {
    id: "automatyzacja",
    title: "Brak automatyzacji",
    body:
      "Łączymy formularze, CRM, płatności i kurierów tak, żeby zespół nie dublował pracy w arkuszach. Automatyzacja tam, gdzie ma realny zwrot z inwestycji.",
  },
];
