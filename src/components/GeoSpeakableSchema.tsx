import { SITE_NAME, DEFAULT_DESCRIPTION } from "~/lib/seo";
import type { AppLocale } from "~/i18n/config";
import { canonicalLocale } from "~/lib/seo-locale";

export function GeoSpeakableSchema({ locale }: { locale: AppLocale }) {
  const pageUrl = canonicalLocale(locale, "/");

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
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
