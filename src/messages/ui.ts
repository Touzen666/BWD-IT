import type { BlogPostCategory } from "~/data/content";
import type { KnowledgeTopicId } from "~/data/knowledge-base";
import type { AppLocale } from "~/i18n/config";

export type NavMessages = {
  home: string;
  services: string;
  pricingAnchor: string;
  pricing: string;
  shopPricing: string;
  blog: string;
  caseStudies: string;
  knowledgeBase: string;
  glossary: string;
  /** Etykieta przycisku rozwijanego z linkami do bazy, case studies i słownika */
  readMoreMenu: string;
  about: string;
  contact: string;
  consultation: string;
};

export type FooterMessages = {
  blurb: string;
  ctaLine: string;
  consultation: string;
  colUsefulTitle: string;
  colServicesTitle: string;
  colBlogTitle: string;
  colCompanyTitle: string;
  directContactTitle: string;
  /** Tekst zastępczy `{year}` — wstawiany runtime. */
  copyrightTemplate: string;
};

export type BlogPageMessages = {
  metaDescription: string;
  ogDescription: string;
  subtitle: string;
  intro: string;
  featuredHeading: string;
  allPostsHeading: string;
  readMore: string;
  backToBlog: string;
  bottomTitle: string;
  bottomBody: string;
  categories: Record<BlogPostCategory, string>;
};

export type KnowledgeBasePageMessages = {
  metaDescription: string;
  ogDescription: string;
  subtitle: string;
  intro: string;
  categoriesHeading: string;
  topicCta: string;
  bottomTitle: string;
  bottomBody: string;
  topics: Record<KnowledgeTopicId, { title: string; description: string }>;
};

export type SiteMessages = {
  nav: NavMessages;
  footer: FooterMessages;
  blogPage: BlogPageMessages;
  knowledgeBasePage: KnowledgeBasePageMessages;
  languageMenu: string;
  logoHome: string;
  breadcrumbHome: string;
  breadcrumbBlog: string;
};

const pl: SiteMessages = {
  nav: {
    home: "Strona główna",
    services: "Usługi",
    pricingAnchor: "Ceny i pakiety",
    pricing: "Cennik",
    shopPricing: "Cennik sklepu",
    blog: "Blog",
    caseStudies: "Case studies",
    knowledgeBase: "Baza wiedzy",
    glossary: "Słownik trudnych pojęć",
    readMoreMenu: "Czytaj więcej",
    about: "O nas",
    contact: "Kontakt",
    consultation: "Bezpłatna konsultacja",
  },
  footer: {
    blurb:
      "Projektujemy i wdrażamy nowoczesne serwisy internetowe. Przejrzysty proces, szybka komunikacja i kod gotowy na rozwój.",
    ctaLine: "Masz brief lub stary serwis do przejęcia? Napisz — umówimy krótką rozmowę.",
    consultation: "Bezpłatna konsultacja",
    colUsefulTitle: "Przydatne linki",
    colServicesTitle: "Usługi i ceny",
    colBlogTitle: "Na blogu",
    colCompanyTitle: "Firma",
    directContactTitle: "Skontaktuj się z nami bezpośrednio",
    copyrightTemplate: "© {year} BARTOSZ WILK DEVELOPMENT. Wszelkie prawa zastrzeżone.",
  },
  blogPage: {
    metaDescription:
      "Artykuły o Next.js, e-commerce, SEO, wydajności i utrzymaniu stron — praktyczna wiedza dla firm planujących serwis lub sklep.",
    ogDescription: "Wpisy z praktyki wdrożeń stron i aplikacji webowych.",
    subtitle: "Wpisy ze świata technologii i wdrożeń webowych",
    intro:
      "Dzielimy się doświadczeniem z projektów firmowych: od checklisty sklepu po Core Web Vitals i decyzje przy pierwszym hostingu.",
    featuredHeading: "Polecane wpisy",
    allPostsHeading: "Wszystkie artykuły",
    readMore: "Czytaj",
    backToBlog: "Wróć do bloga",
    bottomTitle: "Rozwiejmy wątpliwości dotyczące Twojego projektu",
    bottomBody:
      "Napisz, czego potrzebujesz — umówimy krótką rozmowę i przygotujemy propozycję dopasowaną do zakresu i budżetu.",
    categories: {
      seo: "SEO i widoczność",
      ecommerce: "E-commerce",
      development: "Development",
      business: "Biznes i prawo",
      maintenance: "Utrzymanie",
    },
  },
  knowledgeBasePage: {
    metaDescription:
      "Baza wiedzy: blog, case studies, słownik pojęć, usługi i cennik — zebrane linki do materiałów dla firm planujących stronę lub sklep.",
    ogDescription: "Kategorie wiedzy i zasoby z praktyki wdrożeń webowych.",
    subtitle: "Dzielimy się wiedzą",
    intro:
      "Poniżej znajdziesz szybkie ścieżki do artykułów, realizacji, słownika oraz informacji o usługach i wycenie — w jednym miejscu, jak w sekcji Pomoc.",
    categoriesHeading: "Kategorie",
    topicCta: "Przejdź",
    bottomTitle: "Rozwiejmy wątpliwości dotyczące Twojego projektu",
    bottomBody:
      "Jeśli nie wiesz, od czego zacząć — napisz. Umówimy krótką rozmowę i zaproponujemy zakres dopasowany do Twojego celu.",
    topics: {
      blog: {
        title: "Blog",
        description:
          "Wpisy o Next.js, e-commerce, SEO, utrzymaniu stron i decyzjach infrastrukturalnych — materiały z naszej praktyki.",
      },
      caseStudies: {
        title: "Case studies",
        description: "Opisy projektów z metadanymi: zakres, technologie, branża — w formie anonimizowanej.",
      },
      glossary: {
        title: "Słownik trudnych pojęć",
        description: "Skrótowe definicje z IT, SEO i hostingu — dla osób nietechnicznych planujących serwis.",
      },
      services: {
        title: "Usługi",
        description: "Strony, sklepy, aplikacje webowe — czym się zajmujemy i jak wygląda współpraca krok po kroku.",
      },
      pricing: {
        title: "Cennik stron",
        description: "Pakiety dla witryn i serwisów firmowych — przejrzysty zakres i możliwość dopasowania.",
      },
      shopPricing: {
        title: "Cennik sklepu",
        description: "E-commerce: etapy wdrożenia, technologie i utrzymanie — orientacyjne ramy kosztów.",
      },
      contact: {
        title: "Kontakt",
        description: "Bezpłatna konsultacja, formularz i bezpośrednie dane — zacznijmy od krótkiej rozmowy.",
      },
    },
  },
  languageMenu: "Język strony",
  logoHome: "— strona główna",
  breadcrumbHome: "Strona główna",
  breadcrumbBlog: "Blog",
};

const uk: SiteMessages = {
  nav: {
    home: "Головна",
    services: "Послуги",
    pricingAnchor: "Ціни та пакети",
    pricing: "Прайс",
    shopPricing: "Прайс інтернет-магазину",
    blog: "Блог",
    caseStudies: "Кейси",
    knowledgeBase: "База знань",
    glossary: "Що це таке?",
    readMoreMenu: "Дізнатися більше",
    about: "Про нас",
    contact: "Контакти",
    consultation: "Безкоштовна консультація",
  },
  footer: {
    blurb:
      "Проєктуємо та впроваджуємо сучасні вебсервіси. Прозорий процес, швидка комунікація та код, готовий до масштабування.",
    ctaLine: "Є бриф або потрібно підхопити старий сайт? Напишіть — домовимось про коротку розмову.",
    consultation: "Безкоштовна консультація",
    colUsefulTitle: "Корисні посилання",
    colServicesTitle: "Послуги та ціни",
    colBlogTitle: "У блозі",
    colCompanyTitle: "Компанія",
    directContactTitle: "Звʼяжіться з нами напряму",
    copyrightTemplate: "© {year} BARTOSZ WILK DEVELOPMENT. Усі права захищено.",
  },
  blogPage: {
    metaDescription:
      "Статті про Next.js, e-commerce, SEO, швидкість і підтримку сайтів — практичні матеріали для бізнесу.",
    ogDescription: "Матеріали з досвіду веброзробки та запуску сервісів.",
    subtitle: "Нотатки зі світу технологій і вебзапусків",
    intro:
      "Ділимось досвідом корпоративних проєктів: від чеклиста інтернет-магазину до Core Web Vitals і вибору хостингу.",
    featuredHeading: "Рекомендовані статті",
    allPostsHeading: "Усі статті",
    readMore: "Читати",
    backToBlog: "Назад до блогу",
    bottomTitle: "Розвімо сумніви щодо вашого проєкту",
    bottomBody:
      "Опишіть задачу — домовимось про коротку розмову й запропонуємо рішення під ваш обсяг і бюджет.",
    categories: {
      seo: "SEO та видимість",
      ecommerce: "E-commerce",
      development: "Розробка",
      business: "Бізнес і право",
      maintenance: "Підтримка",
    },
  },
  knowledgeBasePage: {
    metaDescription:
      "База знань: блог, кейси, глосарій, послуги та прайс — зібрані посилання для бізнесу, що планує сайт чи магазин.",
    ogDescription: "Категорії матеріалів і ресурси з практики веброзробки.",
    subtitle: "Ділимось знаннями",
    intro:
      "Швидкі переходи до статей, кейсів, глосарію та інформації про послуги й вартість — все в одному розділі.",
    categoriesHeading: "Категорії",
    topicCta: "Перейти",
    bottomTitle: "Розвімо сумніви щодо вашого проєкту",
    bottomBody:
      "Не знаєте, з чого почати — напишіть. Домовимось про коротку розмову й запропонуємо обсяг під вашу мету.",
    topics: {
      blog: {
        title: "Блог",
        description: "Статті про Next.js, e-commerce, SEO, підтримку сайтів і інфраструктуру — з нашого досвіду.",
      },
      caseStudies: {
        title: "Кейси",
        description: "Описи проєктів із метаданими: зміст, технології, галузь — у знеособленій формі.",
      },
      glossary: {
        title: "Глосарій",
        description: "Короткі визначення з IT, SEO та хостингу — для нетехнічних замовників.",
      },
      services: {
        title: "Послуги",
        description: "Сайти, магазини, вебзастосунки — що робимо і як виглядає співпраця крок за кроком.",
      },
      pricing: {
        title: "Прайс сайтів",
        description: "Пакети для корпоративних сайтів і сервісів — зрозумілий зміст і гнучке узгодження.",
      },
      shopPricing: {
        title: "Прайс магазину",
        description: "E-commerce: етапи, технології та підтримка — орієнтовні рамки вартості.",
      },
      contact: {
        title: "Контакти",
        description: "Безкоштовна консультація, форма й прямі контакти — почнімо з короткої розмови.",
      },
    },
  },
  languageMenu: "Мова сайту",
  logoHome: "— головна сторінка",
  breadcrumbHome: "Головна",
  breadcrumbBlog: "Блог",
};

const en: SiteMessages = {
  nav: {
    home: "Home",
    services: "Services",
    pricingAnchor: "Pricing & packages",
    pricing: "Pricing",
    shopPricing: "Shop pricing",
    blog: "Blog",
    caseStudies: "Case studies",
    knowledgeBase: "Knowledge base",
    glossary: "Glossary",
    readMoreMenu: "Read more",
    about: "About",
    contact: "Contact",
    consultation: "Free consultation",
  },
  footer: {
    blurb:
      "We design and ship modern web experiences. Clear process, fast communication, and code built to grow with you.",
    ctaLine: "Have a brief or an existing site to take over? Message us — we’ll set up a short call.",
    consultation: "Free consultation",
    colUsefulTitle: "Useful links",
    colServicesTitle: "Services & pricing",
    colBlogTitle: "On the blog",
    colCompanyTitle: "Company",
    directContactTitle: "Contact us directly",
    copyrightTemplate: "© {year} BARTOSZ WILK DEVELOPMENT. All rights reserved.",
  },
  blogPage: {
    metaDescription:
      "Articles on Next.js, e-commerce, SEO, performance, and site operations — practical notes for teams planning a new web presence.",
    ogDescription: "Field notes from shipping websites and web apps.",
    subtitle: "Notes from the world of tech and web delivery",
    intro:
      "We share lessons from client work: shop launch checklists, Core Web Vitals, cookies policies, and first-time hosting choices.",
    featuredHeading: "Featured posts",
    allPostsHeading: "All articles",
    readMore: "Read article",
    backToBlog: "Back to blog",
    bottomTitle: "Let’s clarify what your project needs",
    bottomBody:
      "Tell us what you’re aiming for — we’ll book a short call and propose a scope that fits your timeline and budget.",
    categories: {
      seo: "SEO & visibility",
      ecommerce: "E-commerce",
      development: "Development",
      business: "Business & legal",
      maintenance: "Maintenance",
    },
  },
  knowledgeBasePage: {
    metaDescription:
      "Knowledge base: blog, case studies, glossary, services, and pricing — curated links for teams planning a site or store.",
    ogDescription: "Topic hubs and resources from our web delivery practice.",
    subtitle: "We share what we know",
    intro:
      "Jump straight to articles, case write-ups, glossary entries, and service or pricing pages — one hub, similar to a help center.",
    categoriesHeading: "Categories",
    topicCta: "View",
    bottomTitle: "Let’s clarify what your project needs",
    bottomBody:
      "Unsure where to start? Message us for a short call and a scope proposal aligned with your goals.",
    topics: {
      blog: {
        title: "Blog",
        description: "Posts on Next.js, e-commerce, SEO, operations, and hosting decisions — notes from the field.",
      },
      caseStudies: {
        title: "Case studies",
        description: "Project snapshots with scope, stack, and industry context — anonymised where needed.",
      },
      glossary: {
        title: "Glossary",
        description: "Plain-language definitions for IT, SEO, and hosting terms you’ll see in proposals.",
      },
      services: {
        title: "Services",
        description: "Websites, shops, and web apps — what we deliver and how collaboration typically flows.",
      },
      pricing: {
        title: "Website pricing",
        description: "Packages for marketing sites and company portals — transparent scope with room to tailor.",
      },
      shopPricing: {
        title: "Shop pricing",
        description: "E-commerce delivery phases, tech choices, and ongoing care — indicative cost framing.",
      },
      contact: {
        title: "Contact",
        description: "Free consultation, contact form, and direct details — start with a short conversation.",
      },
    },
  },
  languageMenu: "Site language",
  logoHome: "— home",
  breadcrumbHome: "Home",
  breadcrumbBlog: "Blog",
};

const de: SiteMessages = {
  nav: {
    home: "Startseite",
    services: "Leistungen",
    pricingAnchor: "Preise & Pakete",
    pricing: "Preisliste",
    shopPricing: "Shop-Preise",
    blog: "Blog",
    caseStudies: "Case Studies",
    knowledgeBase: "Wissensdatenbank",
    glossary: "Was ist das?",
    readMoreMenu: "Mehr lesen",
    about: "Über uns",
    contact: "Kontakt",
    consultation: "Kostenlose Beratung",
  },
  footer: {
    blurb:
      "Wir entwickeln und implementieren moderne Webauftritte. Transparenter Ablauf, schnelle Kommunikation und wartbarer Code.",
    ctaLine: "Briefing vorhanden oder eine bestehende Seite zu übernehmen? Schreiben Sie uns — wir vereinbaren ein kurzes Gespräch.",
    consultation: "Kostenlose Beratung",
    colUsefulTitle: "Nützliche Links",
    colServicesTitle: "Leistungen & Preise",
    colBlogTitle: "Im Blog",
    colCompanyTitle: "Unternehmen",
    directContactTitle: "Direkt kontaktieren",
    copyrightTemplate: "© {year} BARTOSZ WILK DEVELOPMENT. Alle Rechte vorbehalten.",
  },
  blogPage: {
    metaDescription:
      "Artikel zu Next.js, E-Commerce, SEO, Performance und Betrieb — Praxiswissen für Unternehmen, die eine Website oder einen Shop planen.",
    ogDescription: "Erfahrungsberichte aus Webprojekten und Launch-Alltag.",
    subtitle: "Einblicke in Technologie und Webprojekte",
    intro:
      "Wir teilen Erfahrungen aus Kundenprojekten: Shop-Checklisten, Core Web Vitals, Cookie-Hinweise und erste Hosting-Entscheidungen.",
    featuredHeading: "Empfohlene Beiträge",
    allPostsHeading: "Alle Artikel",
    readMore: "Weiterlesen",
    backToBlog: "Zurück zum Blog",
    bottomTitle: "Gemeinsam klären wir offene Fragen zu Ihrem Projekt",
    bottomBody:
      "Schreiben Sie uns Ihr Ziel — wir melden uns mit einem kurzen Terminvorschlag und einem passenden Leistungsvorschlag.",
    categories: {
      seo: "SEO & Sichtbarkeit",
      ecommerce: "E-Commerce",
      development: "Entwicklung",
      business: "Business & Recht",
      maintenance: "Betrieb",
    },
  },
  knowledgeBasePage: {
    metaDescription:
      "Wissensdatenbank: Blog, Case Studies, Glossar, Leistungen und Preise — gebündelte Einstiege für Website- und Shopprojekte.",
    ogDescription: "Themenbereiche und Ressourcen aus der Webprojekt-Praxis.",
    subtitle: "Wissen, das wir teilen",
    intro:
      "Schnelle Wege zu Artikeln, Referenzen, Begriffen sowie Service- und Preisseiten — alles gebündelt wie in einem Hilfebereich.",
    categoriesHeading: "Kategorien",
    topicCta: "Weiter",
    bottomTitle: "Gemeinsam klären wir offene Fragen zu Ihrem Projekt",
    bottomBody:
      "Sie wissen nicht, wo anfangen? Schreiben Sie uns — wir vereinbaren ein kurzes Gespräch und schlagen einen passenden Umfang vor.",
    topics: {
      blog: {
        title: "Blog",
        description: "Beiträge zu Next.js, E-Commerce, SEO, Betrieb und Hosting — Erfahrungen aus Projekten.",
      },
      caseStudies: {
        title: "Case Studies",
        description: "Projekteinblicke mit Umfang, Technologie und Branche — wo nötig anonymisiert.",
      },
      glossary: {
        title: "Glossar",
        description: "Kurz erklärt: IT-, SEO- und Hosting-Begriffe für nicht-technische Ansprechpartner.",
      },
      services: {
        title: "Leistungen",
        description: "Websites, Shops, Webanwendungen — was wir liefern und wie die Zusammenarbeit typischerweise abläuft.",
      },
      pricing: {
        title: "Preise Websites",
        description: "Pakete für Firmenauftritte und Portale — nachvollziehbarer Umfang mit Anpassungsoptionen.",
      },
      shopPricing: {
        title: "Shop-Preise",
        description: "E-Commerce: Phasen, Technologien und Betreuung — Orientierung zu Kostenrahmen.",
      },
      contact: {
        title: "Kontakt",
        description: "Kostenlose Erstberatung, Formular und Direktkontakt — wir starten mit einem kurzen Gespräch.",
      },
    },
  },
  languageMenu: "Sprache",
  logoHome: "— Startseite",
  breadcrumbHome: "Startseite",
  breadcrumbBlog: "Blog",
};

export const UI_MESSAGES: Record<AppLocale, SiteMessages> = {
  pl,
  uk,
  en,
  de,
};

export function getUiMessages(locale: AppLocale): SiteMessages {
  return UI_MESSAGES[locale] ?? UI_MESSAGES.pl;
}

export type FooterPageTitleKey =
  | "home"
  | "services"
  | "pricingAnchor"
  | "pricing"
  | "shopPricing"
  | "blog"
  | "caseStudies"
  | "knowledgeBase"
  | "glossary"
  | "about"
  | "contact";

/** Tytuły linków w stopce (ścieżki bez locale — prefiks dodaje komponent). */
export const FOOTER_PAGE_DEFS: { path: string; titleKey: FooterPageTitleKey }[] = [
  { path: "/", titleKey: "home" },
  { path: "/uslugi", titleKey: "services" },
  { path: "/#ceny-i-pakiety", titleKey: "pricingAnchor" },
  { path: "/cennik", titleKey: "pricing" },
  { path: "/cennik/sklep", titleKey: "shopPricing" },
  { path: "/blog", titleKey: "blog" },
  { path: "/case-studies", titleKey: "caseStudies" },
  { path: "/baza-wiedzy", titleKey: "knowledgeBase" },
  { path: "/co-to-jest", titleKey: "glossary" },
  { path: "/o-nas", titleKey: "about" },
  { path: "/kontakt", titleKey: "contact" },
];

export function footerPageTitle(messages: SiteMessages, key: FooterPageTitleKey): string {
  const n = messages.nav;
  switch (key) {
    case "home":
      return n.home;
    case "services":
      return n.services;
    case "pricingAnchor":
      return n.pricingAnchor;
    case "pricing":
      return n.pricing;
    case "shopPricing":
      return n.shopPricing;
    case "blog":
      return n.blog;
    case "caseStudies":
      return n.caseStudies;
    case "knowledgeBase":
      return n.knowledgeBase;
    case "glossary":
      return n.glossary;
    case "about":
      return n.about;
    case "contact":
      return n.contact;
    default:
      return n.home;
  }
}
