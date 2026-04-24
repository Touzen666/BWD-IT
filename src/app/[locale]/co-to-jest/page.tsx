import type { Metadata } from "next";
import { Breadcrumbs } from "~/components/Breadcrumbs";
import { CoToJestClient } from "~/components/CoToJestClient";
import { SITE_NAME } from "~/lib/seo";
import type { AppLocale } from "~/i18n/config";
import { OG_LOCALE } from "~/i18n/config";
import { withLocale } from "~/lib/locale-path";
import { canonicalLocale, languageAlternates } from "~/lib/seo-locale";
import { getUiMessages } from "~/messages/ui";

type PageProps = { params: { locale: string } };

const PATH = "/co-to-jest";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = params.locale as AppLocale;
  return {
    title: "Co to jest? — słownik pojęć",
    description: `Krótki słownik pojęć ze stron www, e-commerce i SEO technicznego. ${SITE_NAME}.`,
    alternates: {
      canonical: canonicalLocale(locale, PATH),
      languages: languageAlternates(PATH),
    },
    openGraph: {
      locale: OG_LOCALE[locale],
      url: canonicalLocale(locale, PATH),
      title: `Co to jest? — słownik pojęć | ${SITE_NAME}`,
      description: "Pojęcia z branży: Next.js, hosting, API, SEO techniczne i więcej.",
    },
  };
}

export default function CoToJestPage({ params }: PageProps) {
  const locale = params.locale as AppLocale;
  const ui = getUiMessages(locale);

  return (
    <div className="section-light" style={{ paddingBlock: "var(--section-py)" }}>
      <div className="wp-section mx-auto max-w-content">
        <Breadcrumbs
          items={[
            { label: ui.breadcrumbHome, href: withLocale(locale, "/") },
            { label: ui.nav.glossary, href: withLocale(locale, PATH) },
          ]}
        />
        <header style={{ marginBottom: "2rem" }}>
          <p className="section-label" style={{ marginBottom: "0.35rem" }}>
            Słownik
          </p>
          <h1 style={{ marginTop: 0 }}>Terminy ze stron, sklepów i marketingu online</h1>
          <p style={{ marginTop: "0.75rem", color: "var(--slate)", maxWidth: "42rem" }}>
            Zwięzłe definicje — od technologii (Next.js, API) po SEO i utrzymanie. Użyj wyszukiwarki lub filtra liter,
            żeby szybciej trafić do hasła.
          </p>
        </header>

        <CoToJestClient />
      </div>
    </div>
  );
}
