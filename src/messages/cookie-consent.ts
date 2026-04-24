import type { AppLocale } from "~/i18n/config";

export type CookieConsentMessages = {
  title: string;
  body: string;
  acceptAll: string;
  reject: string;
  customize: string;
  save: string;
  back: string;
  panelTitle: string;
  necessaryTitle: string;
  necessaryDesc: string;
  necessaryAlways: string;
  analyticsTitle: string;
  analyticsDesc: string;
  marketingTitle: string;
  marketingDesc: string;
  footerNote: string;
  reopen: string;
};

const pl: CookieConsentMessages = {
  title: "Cenimy prywatność użytkowników",
  body:
    "Używamy plików cookie i podobnych technologii, aby poprawić jakość przeglądania, mierzyć ruch na stronie oraz — za Twoją zgodą — dopasowywać treści i reklamy. Kliknięcie „Akceptuj wszystkie” oznacza zgodę na wykorzystanie plików cookie zgodnie z wybranymi kategoriami.",
  acceptAll: "Akceptuj wszystkie",
  reject: "Odrzuć",
  customize: "Dostosuj",
  save: "Zapisz wybór",
  back: "Wróć",
  panelTitle: "Preferencje plików cookie",
  necessaryTitle: "Niezbędne",
  necessaryDesc: "Zapewniają podstawowe działanie strony i nie mogą być wyłączone.",
  necessaryAlways: "Zawsze aktywne",
  analyticsTitle: "Analityka",
  analyticsDesc: "Pomagają zrozumieć, jak korzystasz ze strony (np. Google Analytics w ramach GTM).",
  marketingTitle: "Marketing / reklamy",
  marketingDesc: "Umożliwiają remarketing i pomiar skuteczności kampanii (np. Meta Pixel).",
  footerNote: "Ustawienia możesz zmienić w dowolnym momencie.",
  reopen: "Ustawienia cookies",
};

const uk: CookieConsentMessages = {
  title: "Ми цінуємо вашу приватність",
  body:
    "Ми використовуємо файли cookie та подібні технології, щоб покращити роботу сайту, аналізувати трафік і — за вашою згодою — персоналізувати контент і рекламу. Натискання «Прийняти все» означає згоду на використання cookie відповідно до обраних категорій.",
  acceptAll: "Прийняти все",
  reject: "Відхилити",
  customize: "Налаштувати",
  save: "Зберегти вибір",
  back: "Назад",
  panelTitle: "Налаштування файлів cookie",
  necessaryTitle: "Обов’язкові",
  necessaryDesc: "Забезпечують базову роботу сайту; їх не можна вимкнути.",
  necessaryAlways: "Завжди увімкнено",
  analyticsTitle: "Аналітика",
  analyticsDesc: "Допомагають зрозуміти, як ви користуєтеся сайтом (наприклад, Google Analytics через GTM).",
  marketingTitle: "Маркетинг / реклама",
  marketingDesc: "Дозволяють ремаркетинг і вимірювання ефективності кампаній (наприклад, Meta Pixel).",
  footerNote: "Ви можете змінити налаштування будь-коли.",
  reopen: "Налаштування cookie",
};

const en: CookieConsentMessages = {
  title: "We respect your privacy",
  body:
    "We use cookies and similar technologies to improve your experience, measure traffic, and — if you agree — personalize content and ads. Clicking “Accept all” means you consent to cookies according to the categories you choose.",
  acceptAll: "Accept all",
  reject: "Reject",
  customize: "Customize",
  save: "Save choices",
  back: "Back",
  panelTitle: "Cookie preferences",
  necessaryTitle: "Strictly necessary",
  necessaryDesc: "Required for the site to function; they cannot be switched off.",
  necessaryAlways: "Always on",
  analyticsTitle: "Analytics",
  analyticsDesc: "Help us understand how you use the site (e.g. Google Analytics via GTM).",
  marketingTitle: "Marketing / ads",
  marketingDesc: "Enable remarketing and campaign measurement (e.g. Meta Pixel).",
  footerNote: "You can change your preferences at any time.",
  reopen: "Cookie settings",
};

const de: CookieConsentMessages = {
  title: "Wir schätzen Ihre Privatsphäre",
  body:
    "Wir verwenden Cookies und ähnliche Technologien, um die Nutzung zu verbessern, Zugriffe zu messen und — mit Ihrer Einwilligung — Inhalte und Werbung anzupassen. Mit „Alle akzeptieren“ willigen Sie in die Nutzung der Cookies gemäß den gewählten Kategorien ein.",
  acceptAll: "Alle akzeptieren",
  reject: "Ablehnen",
  customize: "Anpassen",
  save: "Auswahl speichern",
  back: "Zurück",
  panelTitle: "Cookie-Einstellungen",
  necessaryTitle: "Unbedingt erforderlich",
  necessaryDesc: "Erforderlich für den Betrieb der Website; können nicht deaktiviert werden.",
  necessaryAlways: "Immer aktiv",
  analyticsTitle: "Statistik",
  analyticsDesc: "Helfen uns zu verstehen, wie die Website genutzt wird (z. B. Google Analytics über GTM).",
  marketingTitle: "Marketing / Werbung",
  marketingDesc: "Ermöglichen Remarketing und Kampagnenmessung (z. B. Meta Pixel).",
  footerNote: "Sie können Ihre Einstellungen jederzeit ändern.",
  reopen: "Cookie-Einstellungen",
};

export const COOKIE_CONSENT_UI: Record<AppLocale, CookieConsentMessages> = {
  pl,
  uk,
  en,
  de,
};

export function getCookieConsentMessages(locale: AppLocale): CookieConsentMessages {
  return COOKIE_CONSENT_UI[locale] ?? COOKIE_CONSENT_UI.pl;
}
