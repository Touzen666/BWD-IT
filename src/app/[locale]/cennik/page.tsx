import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_NAME } from "~/lib/seo";
import { Breadcrumbs } from "~/components/Breadcrumbs";
import { ItSupportPricingSection } from "~/components/ItSupportPricingSection";
import { RzeszowCennikClient } from "~/components/RzeszowCennikClient";
import { CennikSubnav } from "~/components/CennikSubnav";
import type { AppLocale } from "~/i18n/config";
import { OG_LOCALE } from "~/i18n/config";
import { withLocale } from "~/lib/locale-path";
import { canonicalLocale, languageAlternates } from "~/lib/seo-locale";
import { getUiMessages } from "~/messages/ui";

type PageProps = { params: { locale: string } };

const PATH = "/cennik";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = params.locale as AppLocale;
  return {
    title: `Strony internetowe Rzeszów — cennik pakietów | ${SITE_NAME}`,
    description:
      "Porównanie pakietów Mini, Medium i Premium dla witryn informacyjnych oraz orientacyjny cennik Support IT dla firm (abonament). Zapytanie z formularza — odpowiedź po briefie.",
    alternates: {
      canonical: canonicalLocale(locale, PATH),
      languages: languageAlternates(PATH),
    },
    openGraph: {
      locale: OG_LOCALE[locale],
      url: canonicalLocale(locale, PATH),
      title: `Cennik stron WWW (Rzeszów) | ${SITE_NAME}`,
      description: "Tabela pakietów, przełącznik netto/brutto i formularz zapytania.",
    },
  };
}

export default function CennikPage({ params }: PageProps) {
  const locale = params.locale as AppLocale;
  const ui = getUiMessages(locale);

  return (
    <div className="section-light" style={{ paddingBlock: "var(--section-py)" }}>
      <div className="wp-section mx-auto max-w-content">
        <Breadcrumbs
          items={[
            { label: ui.breadcrumbHome, href: withLocale(locale, "/") },
            { label: ui.nav.pricing, href: withLocale(locale, PATH) },
          ]}
        />

        <CennikSubnav active="www" locale={locale} />

        <header className="mx-auto max-w-3xl text-center" style={{ marginTop: "1.5rem" }}>
          <span className="section-label-dash" style={{ justifyContent: "center" }}>
            Witryna informacyjna
          </span>
          <h1
            style={{
              marginTop: "0.5rem",
              fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
              fontSize: "clamp(1.65rem, 4vw, 2.35rem)",
              fontWeight: 800,
              color: "var(--charcoal)",
              lineHeight: 1.2,
            }}
          >
            Strony internetowe Rzeszów — <span style={{ color: "var(--gold)" }}>cennik</span>
          </h1>
          <p style={{ marginTop: "1rem", color: "var(--slate)", lineHeight: 1.75 }}>
            Jaki jest koszt stworzenia strony internetowej w Rzeszowie? Poniżej przykładowe pakiety dla typowej witryny
            firmowej — ceny orientacyjne; ostateczna wycena po krótkim briefie. Obsługujemy firmy z Rzeszowa, całego
            Podkarpacia i zdalnie w całej Polsce.
          </p>
        </header>

        <div style={{ marginTop: "2.75rem" }}>
          <RzeszowCennikClient />
        </div>

        <ItSupportPricingSection />

        <p
          style={{
            marginTop: "2.5rem",
            textAlign: "center",
            fontSize: "0.875rem",
            color: "var(--slate)",
            lineHeight: 1.65,
          }}
        >
          Sklep internetowy — osobna{" "}
          <Link href={withLocale(locale, "/cennik/sklep")} className="font-semibold text-[var(--gold)] hover:underline">
            tabela pakietów sklepu
          </Link>
          .{" "}
          <a href="#support-it-dla-firm" className="font-semibold text-[var(--gold)] hover:underline">
            Support IT dla firm
          </a>{" "}
          — pakiety abonamentowe powyżej. Aplikacje SaaS i integracje — zobacz{" "}
          <Link href={withLocale(locale, "/#ceny-i-pakiety")} className="font-semibold text-[var(--gold)] hover:underline">
            Ceny i pakiety
          </Link>{" "}
          na stronie głównej lub{" "}
          <Link
            href={withLocale(locale, "/kontakt")}
            className="inline-flex items-center gap-1 font-semibold text-[var(--gold)] hover:underline"
          >
            napisz do nas <ArrowRight size={14} aria-hidden />
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
