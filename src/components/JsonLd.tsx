import { BASE_URL, SITE_NAME, DEFAULT_DESCRIPTION } from "~/lib/seo";

export function JsonLd() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${BASE_URL}/#organization`,
    name: SITE_NAME,
    url: BASE_URL,
    description: DEFAULT_DESCRIPTION,
    logo: `${BASE_URL}/logo.png`,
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
      target: { "@type": "EntryPoint", url: `${BASE_URL}/kontakt` },
      "query-input": "required name=query",
    },
    inLanguage: "pl-PL",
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
      "Sklepy internetowe",
      "Aplikacje webowe",
      "Utrzymanie i rozwój oprogramowania",
    ],
    areaServed: { "@type": "Country", name: "Poland" },
    contactPoint: {
      "@type": "ContactPoint",
      url: `${BASE_URL}/kontakt`,
      contactType: "customer service",
      availableLanguage: "Polish",
      telephone: "+48 690 000 000",
      email: "kontakt@bwd-it.pl",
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
