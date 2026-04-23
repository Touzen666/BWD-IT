import { BASE_URL, SITE_NAME, DEFAULT_DESCRIPTION } from "~/lib/seo";

export function GeoSpeakableSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${BASE_URL}/#webpage`,
    url: BASE_URL,
    name: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["#geo-about", "#geo-offer-www", "#geo-offer-support", "#geo-faq"],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
