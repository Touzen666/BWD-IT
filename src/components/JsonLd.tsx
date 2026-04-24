import { BASE_URL, SITE_NAME, DEFAULT_DESCRIPTION, siteLogoAbsoluteUrl } from "~/lib/seo";
import { CONTACT_SNIPPET } from "~/data/content";
import type { AppLocale } from "~/i18n/config";
import { SCHEMA_LANG } from "~/i18n/config";
import { canonicalLocale } from "~/lib/seo-locale";

export function JsonLd({ locale }: { locale: AppLocale }) {
  const contactUrl = canonicalLocale(locale, "/kontakt");

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${BASE_URL}/#organization`,
    name: SITE_NAME,
    url: BASE_URL,
    description: DEFAULT_DESCRIPTION,
    logo: siteLogoAbsoluteUrl(),
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: BASE_URL,
    description: DEFAULT_DESCRIPTION,
    publisher: { "@id": `${BASE_URL}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", url: contactUrl },
      "query-input": "required name=query",
    },
    inLanguage: [SCHEMA_LANG.pl, SCHEMA_LANG.uk, SCHEMA_LANG.en, SCHEMA_LANG.de],
  };

  const professionalService = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${BASE_URL}/#service`,
    name: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    url: BASE_URL,
    serviceType: [
      "Tworzenie stron internetowych",
      "Sklepy internetowe i e-commerce",
      "Sklepy połączone z Facebook i TikTok (katalogi, piksele, API zdarzeń)",
      "Panel afiliacyjny i programy partnerskie",
      "Aplikacje webowe",
      "Własne komponenty webowe do osadzenia na stronach WWW",
      "Własny system CMS (WordPress / Squarespace — podobny model pracy z treścią)",
      "Projektowanie UI/UX, prototypy i design system",
      "Modernizacja przedsiębiorstwa (IT, procesy, integracje)",
      "Remont i aranżacja lokalu lub biura",
      "SEO techniczne i pozycjonowanie",
      "Wizytówka Google (Google Business Profile) — konfiguracja i optymalizacja",
      "Utrzymanie i rozwój oprogramowania",
    ],
    areaServed: { "@type": "Country", name: "Poland" },
    contactPoint: {
      "@type": "ContactPoint",
      url: contactUrl,
      contactType: "customer service",
      availableLanguage: ["Polish", "Ukrainian", "English", "German"],
      telephone: CONTACT_SNIPPET.phone.replace(/\s/g, ""),
      email: CONTACT_SNIPPET.email,
    },
  };

  const combined = [organization, website, professionalService];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(combined) }}
    />
  );
}
