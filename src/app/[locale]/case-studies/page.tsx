import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "~/components/Breadcrumbs";
import { CaseStudiesGrid } from "~/components/CaseStudiesGrid";
import { CASE_STUDIES_PAGE } from "~/data/case-studies";
import type { AppLocale } from "~/i18n/config";
import { OG_LOCALE } from "~/i18n/config";
import { withLocale } from "~/lib/locale-path";
import { canonicalLocale, languageAlternates } from "~/lib/seo-locale";
import { getUiMessages } from "~/messages/ui";
import { SITE_NAME } from "~/lib/seo";

type PageProps = { params: { locale: string } };

const PATH = "/case-studies";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = params.locale as AppLocale;
  return {
    title: CASE_STUDIES_PAGE.title,
    description: CASE_STUDIES_PAGE.intro.slice(0, 158),
    alternates: {
      canonical: canonicalLocale(locale, PATH),
      languages: languageAlternates(PATH),
    },
    openGraph: {
      locale: OG_LOCALE[locale],
      url: canonicalLocale(locale, PATH),
      title: `${CASE_STUDIES_PAGE.title} | ${SITE_NAME}`,
      description: CASE_STUDIES_PAGE.intro.slice(0, 180),
    },
  };
}

export default function CaseStudiesPage({ params }: PageProps) {
  const locale = params.locale as AppLocale;
  const ui = getUiMessages(locale);

  return (
    <div className="section-light" style={{ paddingBlock: "var(--section-py)" }}>
      <div className="wp-section mx-auto max-w-content">
        <Breadcrumbs
          items={[
            { label: ui.breadcrumbHome, href: withLocale(locale, "/") },
            { label: ui.nav.caseStudies, href: withLocale(locale, PATH) },
          ]}
        />

        <header className="mx-auto max-w-3xl text-center" style={{ marginBottom: "0.5rem" }}>
          <h1 style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)", fontWeight: 800, fontSize: "clamp(2rem, 5vw, 2.75rem)" }}>
            {CASE_STUDIES_PAGE.title}
          </h1>
          <p
            className="mt-3 text-lg font-bold text-[var(--charcoal)] sm:text-xl"
            style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
          >
            {CASE_STUDIES_PAGE.subtitle}
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-[var(--slate)] sm:text-base">{CASE_STUDIES_PAGE.intro}</p>
          <div className="mt-8">
            <Link href={withLocale(locale, "/kontakt")} className="wp-btn-primary inline-flex items-center gap-2">
              {CASE_STUDIES_PAGE.ctaPrimary}
              <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </header>

        <CaseStudiesGrid />

        <aside
          className="mx-auto mt-16 max-w-2xl rounded-2xl border border-[var(--border)] bg-[var(--white)] px-6 py-8 text-center shadow-sm sm:px-10"
          style={{ boxShadow: "var(--shadow-md)" }}
        >
          <h2 className="text-xl font-extrabold text-[var(--charcoal)] sm:text-2xl" style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}>
            {CASE_STUDIES_PAGE.bottomTitle}
          </h2>
          <p className="mt-3 text-[0.9375rem] leading-relaxed text-[var(--slate)]">{CASE_STUDIES_PAGE.bottomBody}</p>
          <Link href={withLocale(locale, "/kontakt#formularz-kontaktowy")} className="wp-btn-primary mt-6 inline-flex items-center gap-2">
            {ui.nav.consultation}
            <ArrowRight size={16} aria-hidden />
          </Link>
        </aside>
      </div>
    </div>
  );
}
