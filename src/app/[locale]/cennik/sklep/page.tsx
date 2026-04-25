import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_NAME } from "~/lib/seo";
import { Breadcrumbs } from "~/components/Breadcrumbs";
import { SklepCennikClient } from "~/components/SklepCennikClient";
import { SklepDlaczegoSection } from "~/components/SklepDlaczegoSection";
import { SklepKrokiSection } from "~/components/SklepKrokiSection";
import { CennikSubnav } from "~/components/CennikSubnav";
import type { AppLocale } from "~/i18n/config";
import { OG_LOCALE } from "~/i18n/config";
import { withLocale } from "~/lib/locale-path";
import { canonicalLocale, languageAlternates } from "~/lib/seo-locale";
import { getUiMessages } from "~/messages/ui";

type PageProps = { params: { locale: string } };

const PATH = "/cennik/sklep";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = params.locale as AppLocale;
  return {
    title: `Cennik sklepu internetowego — pakiety | ${SITE_NAME}`,
    description:
      "Porównanie pakietów Standard, Biznes i Premium dla sklepu online: ceny netto/brutto, zakres funkcji i dodatki. Zapytanie z formularza — wycena po briefie.",
    alternates: {
      canonical: canonicalLocale(locale, PATH),
      languages: languageAlternates(PATH),
    },
    openGraph: {
      locale: OG_LOCALE[locale],
      url: canonicalLocale(locale, PATH),
      title: `Cennik sklepu internetowego | ${SITE_NAME}`,
      description: "Tabela pakietów sklepu, przełącznik netto/brutto, dodatki i formularz zapytania.",
    },
  };
}

export default function CennikSklepPage({ params }: PageProps) {
  const locale = params.locale as AppLocale;
  const ui = getUiMessages(locale);

  return (
    <div className="section-light" style={{ paddingBlock: "var(--section-py)" }}>
      <div className="wp-section mx-auto max-w-content">
        <Breadcrumbs
          items={[
            { label: ui.breadcrumbHome, href: withLocale(locale, "/") },
            { label: ui.nav.pricing, href: withLocale(locale, "/cennik") },
            { label: ui.nav.shopPricing, href: withLocale(locale, PATH) },
          ]}
        />

        <CennikSubnav active="sklep" locale={locale} />

        <header className="mx-auto max-w-3xl text-center" style={{ marginTop: "1.75rem" }}>
          <span className="section-label-dash" style={{ justifyContent: "center" }}>
            Pakiety i ceny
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
            Cennik <span style={{ color: "var(--gold)" }}>wykonania sklepu internetowego</span>
          </h1>
          <p style={{ marginTop: "1rem", color: "var(--slate)", lineHeight: 1.75 }}>
            Orientacyjne pakiety dla sklepu opartego o autorski system React + Next.js oraz autorski CMS, który ogranicza
            koszty utrzymania względem typowego WordPressa. WooCommerce wdrażamy tylko wtedy, gdy wynika to z briefu.
            Ostateczna wycena zależy od liczby produktów, integracji (kurier, ERP, płatności) i designu.
          </p>
        </header>

        <SklepDlaczegoSection locale={locale} />

        <SklepKrokiSection />

        <div style={{ marginTop: "2.5rem" }}>
          <SklepCennikClient />
        </div>

        <p
          style={{
            marginTop: "2.5rem",
            textAlign: "center",
            fontSize: "0.875rem",
            color: "var(--slate)",
            lineHeight: 1.65,
          }}
        >
          Witryna firmowa bez sklepu — zobacz{" "}
          <Link href={withLocale(locale, "/cennik")} className="font-semibold text-[var(--gold)] hover:underline">
            cennik witryny
          </Link>
          . Inne widełki:{" "}
          <Link href={withLocale(locale, "/#ceny-i-pakiety")} className="font-semibold text-[var(--gold)] hover:underline">
            Ceny i pakiety
          </Link>{" "}
          lub{" "}
          <Link
            href={withLocale(locale, "/kontakt")}
            className="inline-flex items-center gap-1 font-semibold text-[var(--gold)] hover:underline"
          >
            kontakt <ArrowRight size={14} aria-hidden />
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
