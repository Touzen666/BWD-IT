import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "~/components/Breadcrumbs";
import { KnowledgeBaseTopics } from "~/components/KnowledgeBaseTopics";
import type { AppLocale } from "~/i18n/config";
import { OG_LOCALE } from "~/i18n/config";
import { withLocale } from "~/lib/locale-path";
import { canonicalLocale, languageAlternates } from "~/lib/seo-locale";
import { getUiMessages } from "~/messages/ui";
import { SITE_NAME } from "~/lib/seo";

type PageProps = { params: { locale: string } };

const PATH = "/baza-wiedzy";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = params.locale as AppLocale;
  const { nav, knowledgeBasePage: k } = getUiMessages(locale);
  return {
    title: `${nav.knowledgeBase} | ${SITE_NAME}`,
    description: k.metaDescription,
    alternates: {
      canonical: canonicalLocale(locale, PATH),
      languages: languageAlternates(PATH),
    },
    openGraph: {
      locale: OG_LOCALE[locale],
      url: canonicalLocale(locale, PATH),
      title: `${nav.knowledgeBase} | ${SITE_NAME}`,
      description: k.ogDescription,
    },
  };
}

export default function KnowledgeBasePage({ params }: PageProps) {
  const locale = params.locale as AppLocale;
  const ui = getUiMessages(locale);
  const k = ui.knowledgeBasePage;

  return (
    <div className="section-light" style={{ paddingBlock: "var(--section-py)" }}>
      <div className="wp-section mx-auto max-w-content">
        <Breadcrumbs
          items={[
            { label: ui.breadcrumbHome, href: withLocale(locale, "/") },
            { label: ui.nav.knowledgeBase, href: withLocale(locale, PATH) },
          ]}
        />

        <header className="mx-auto max-w-3xl text-center" style={{ marginBottom: "2.5rem" }}>
          <span className="section-label">{ui.nav.knowledgeBase}</span>
          <h1
            className="mt-2 text-[clamp(2rem,5vw,2.75rem)] font-extrabold text-[var(--charcoal)]"
            style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
          >
            {ui.nav.knowledgeBase}
          </h1>
          <p
            className="mt-3 text-lg font-bold text-[var(--charcoal)] sm:text-xl"
            style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
          >
            {k.subtitle}
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-[var(--slate)] sm:text-base">{k.intro}</p>
        </header>

        <section aria-labelledby="kb-categories-heading" className="mb-4 sm:mb-6">
          <h2
            id="kb-categories-heading"
            className="mb-6 text-xl font-extrabold text-[var(--charcoal)] sm:text-2xl"
            style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
          >
            {k.categoriesHeading}
          </h2>
          <KnowledgeBaseTopics locale={locale} copy={k} />
        </section>

        <aside
          className="mx-auto mt-16 max-w-2xl rounded-2xl border border-[var(--border)] bg-[var(--white)] px-6 py-8 text-center shadow-sm sm:px-10"
          style={{ boxShadow: "var(--shadow-md)" }}
        >
          <h2
            className="text-xl font-extrabold text-[var(--charcoal)] sm:text-2xl"
            style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
          >
            {k.bottomTitle}
          </h2>
          <p className="mt-3 text-[0.9375rem] leading-relaxed text-[var(--slate)]">{k.bottomBody}</p>
          <Link href={withLocale(locale, "/kontakt#formularz-kontaktowy")} className="wp-btn-primary mt-6 inline-flex items-center gap-2">
            {ui.nav.consultation}
            <ArrowRight size={16} aria-hidden />
          </Link>
        </aside>
      </div>
    </div>
  );
}
