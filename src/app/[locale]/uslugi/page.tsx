import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME } from "~/lib/seo";
import { Breadcrumbs } from "~/components/Breadcrumbs";
import { TechIntegrationsGrid } from "~/components/TechIntegrationsGrid";
import type { AppLocale } from "~/i18n/config";
import { OG_LOCALE } from "~/i18n/config";
import { withLocale } from "~/lib/locale-path";
import { canonicalLocale, languageAlternates } from "~/lib/seo-locale";
import { getUiMessages } from "~/messages/ui";

type PageProps = { params: { locale: string } };

const PATH = "/uslugi";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = params.locale as AppLocale;
  return {
    title: "Usługi",
    description: `${SITE_NAME}: stack, technologie i integracje — komponenty, CMS, frontend, backend, AI i fiskalizacja, social, SEO, e-commerce, booking, modernizacja biur.`,
    alternates: {
      canonical: canonicalLocale(locale, PATH),
      languages: languageAlternates(PATH),
    },
    openGraph: {
      locale: OG_LOCALE[locale],
      url: canonicalLocale(locale, PATH),
      title: `Usługi | ${SITE_NAME}`,
      description: "Pełny opis usług i integracji — ten sam zakres co w sekcji na stronie głównej.",
    },
  };
}

export default function UslugiPage({ params }: PageProps) {
  const locale = params.locale as AppLocale;
  const ui = getUiMessages(locale);

  return (
    <>
      <div className="wp-section mx-auto max-w-content px-4 py-12">
        <Breadcrumbs
          items={[
            { label: ui.breadcrumbHome, href: withLocale(locale, "/") },
            { label: ui.nav.services, href: withLocale(locale, PATH) },
          ]}
        />
        <header>
          <h1 className="text-3xl font-bold text-charcoal">Usługi</h1>
          <p className="mt-2 max-w-2xl text-charcoal/80">
            Dobieramy stack i zakres do etapu Twojej firmy: landing, rozbudowany serwis, sklep lub aplikacja z logowaniem.
          </p>
        </header>
      </div>

      <section
        className="section-light"
        aria-labelledby="uslugi-tech-heading"
        style={{ paddingBlock: "var(--section-py)" }}
      >
        <div className="wp-section mx-auto max-w-content px-4">
          <TechIntegrationsGrid headingId="uslugi-tech-heading" />
        </div>
      </section>

      <div className="wp-section mx-auto max-w-content px-4 pb-16">
        <section className="mt-4" aria-labelledby="powiazane-heading">
          <h2 id="powiazane-heading" className="mb-4 text-lg font-semibold text-charcoal">
            Następny krok
          </h2>
          <p className="mb-3 text-sm text-charcoal-soft">
            Jeśli nie wiesz, czy zacząć od strony czy od MVP produktu —{" "}
            <Link href={withLocale(locale, "/kontakt")} className="text-amber hover:underline">
              napisz kilka zdań o celu
            </Link>
            . Zaproponujemy najprostszy pierwszy krok.
          </p>
        </section>

        <p className="mt-10 text-center">
          <Link
            href={withLocale(locale, "/kontakt")}
            className="inline-block rounded-lg bg-amber px-6 py-3 font-medium text-white transition hover:bg-amber/90"
          >
            Bezpłatna konsultacja
          </Link>
        </p>
      </div>
    </>
  );
}
