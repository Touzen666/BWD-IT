/** Cennik abonamentowy IT / utrzymanie — orientacyjnie (wycena po inwentaryzacji). */

export type ItSupportBilling = "monthly" | "yearly";

export type ItSupportFeature = { text: string; included: boolean };

export type ItSupportPlan = {
  id: "low" | "standard" | "medium";
  name: string;
  subtitle: string;
  /** Kwota netto „od” — wyświetlanie PLN w komponencie. */
  priceMonthlyFrom: number;
  priceYearlyFrom: number;
  features: ItSupportFeature[];
};

export const IT_SUPPORT_PRICING = {
  eyebrow: "Świadczymy pełny zakres usług IT dla biznesu — pomoc 24/7 hardware & software",
  title: "Support IT dla firm",
  intro:
    "Abonamentowe pakiety wsparcia: reakcja na zgłoszenia, limity urządzeń i pomoc zdalna (wg pakietu). Ceny netto — ostateczna oferta po rozmowie i inwentaryzacji.",
  explanationTitle: "Czym jest Support IT?",
  explanation:
    "Support IT to stała opieka techniczna nad komputerami, kontami, pocztą, oprogramowaniem i bieżącymi problemami pracowników. Klient płaci za gotowość do reakcji, diagnozę, zdalną pomoc, ustalony limit godzin oraz uporządkowany proces zgłoszeń — nie tylko za jednorazową naprawę.",
  paidForTitle: "Za co płacisz w abonamencie?",
  paidFor: [
    "czas reakcji na zgłoszenia i priorytet w kolejce",
    "zdalną diagnozę oraz usuwanie typowych problemów z komputerem, pocztą i aplikacjami",
    "limit obsługiwanych urządzeń oraz miesięczny limit godzin wsparcia",
    "doradztwo przy zakupie sprzętu, konfiguracji kont i podstawowych narzędzi firmowych",
    "mniejszy chaos po stronie firmy: jeden kontakt, historia zgłoszeń i przewidywalny koszt",
  ],
  monthlyLabel: "Pakiet miesięczny",
  yearlyLabel: "Pakiet roczny",
  priceHintMonthly: "netto / miesiąc",
  priceHintYearly: "netto / rok",
  ctaCall: "Zadzwoń",
  ctaContactSuffix: "lub napisz —",
  ctaContact: "formularz kontaktowy",
  plans: [
    {
      id: "low",
      name: "Low",
      subtitle: "Pakiet minimalny — do 3 urządzeń",
      priceMonthlyFrom: 200,
      priceYearlyFrom: 2400,
      features: [
        { text: "Czas reakcji do 72 godzin", included: true },
        { text: "Obsługa do 3 urządzeń", included: true },
        { text: "Pomoc zdalna do 4h / msc.", included: true },
        { text: "Przyjazd do klienta / msc.", included: false },
        { text: "Obsługa serwera", included: false },
      ],
    },
    {
      id: "standard",
      name: "Standard",
      subtitle: "Pakiet standardowy — do 6 urządzeń",
      priceMonthlyFrom: 400,
      priceYearlyFrom: 4800,
      features: [
        { text: "Czas reakcji do 48 godzin", included: true },
        { text: "Obsługa do 6 urządzeń", included: true },
        { text: "Pomoc zdalna do 6h / msc.", included: true },
        { text: "Przyjazd do klienta / msc.", included: false },
        { text: "Obsługa serwera", included: false },
      ],
    },
    {
      id: "medium",
      name: "Medium",
      subtitle: "Pakiet średni dla małej firmy — do 10 urządzeń",
      priceMonthlyFrom: 800,
      priceYearlyFrom: 9600,
      features: [
        { text: "Czas reakcji do 48 godzin", included: true },
        { text: "Obsługa do 10 urządzeń", included: true },
        { text: "Pomoc zdalna do 10h / msc.", included: true },
        { text: "Przyjazd do klienta / msc.", included: false },
        { text: "Obsługa serwera", included: false },
      ],
    },
  ] satisfies ItSupportPlan[],
} as const;
