/** Sekcja „Sklep krok po kroku” — treści (strona cennika sklepu). */
export const SKLEP_KROKI = {
  eyebrow: "Jak działa nasza usługa tworzenia sklepów internetowych?",
  title: "Sklep internetowy krok po kroku",
  intro:
    "Typowy sklep internetowy realizujemy w autorskim stacku React + Next.js z własnym CMS, dzięki czemu ograniczamy liczbę wtyczek i koszty utrzymania względem WordPressa. Pracujemy po zamknięciu briefu i akceptacji makiety — z jednym opiekunem projektu, podglądem na stagingu i krótkimi sprintami konsultacji.",
  steps: [
    { id: "01", label: "Poznajmy się!", subline: "Kontakt i potrzeby" },
    { id: "02", label: "Wybierz pakiet", subline: "Dopasowanie ceny i zakresu" },
    { id: "03", label: "Realizacja projektu", subline: "Design, sklep, integracje" },
    { id: "04", label: "Czas podbić internet", subline: "Wdrożenie i start" },
  ],
} as const;
