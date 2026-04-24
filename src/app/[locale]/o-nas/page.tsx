import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Target, Users2, Zap } from "lucide-react";
import { SITE_NAME } from "~/lib/seo";
import { Breadcrumbs } from "~/components/Breadcrumbs";
import { ABOUT_INTRO, STACK_TAGLINE } from "~/data/content";
import type { AppLocale } from "~/i18n/config";
import { OG_LOCALE } from "~/i18n/config";
import { withLocale } from "~/lib/locale-path";
import { canonicalLocale, languageAlternates } from "~/lib/seo-locale";
import { getUiMessages } from "~/messages/ui";

type PageProps = { params: { locale: string } };

const PATH = "/o-nas";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = params.locale as AppLocale;
  return {
    title: "O nas",
    description: `Kim jesteśmy, jak pracujemy i czym różni się ${SITE_NAME} od agencji szablonowych.`,
    alternates: {
      canonical: canonicalLocale(locale, PATH),
      languages: languageAlternates(PATH),
    },
    openGraph: {
      locale: OG_LOCALE[locale],
      url: canonicalLocale(locale, PATH),
      title: `O nas | ${SITE_NAME}`,
      description: `Zespół ${SITE_NAME} — strony i aplikacje webowe z myślą o utrzymaniu.`,
    },
  };
}

export default function ONasPage({ params }: PageProps) {
  const locale = params.locale as AppLocale;
  const ui = getUiMessages(locale);

  return (
    <>
      <div className="section-dark" style={{ paddingBlock: "clamp(3rem, 6vw, 4rem)" }}>
        <div className="wp-section mx-auto max-w-content">
          <Breadcrumbs
            light
            items={[
              { label: ui.breadcrumbHome, href: withLocale(locale, "/") },
              { label: ui.nav.about, href: withLocale(locale, PATH) },
            ]}
          />
          <span className="section-label-dash" style={{ color: "var(--gold)", marginTop: "1rem", display: "inline-flex" }}>
            O nas
          </span>
          <h1
            style={{
              marginTop: "0.5rem",
              color: "var(--white)",
              fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
              fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
              fontWeight: 800,
            }}
          >
            Technologia, która ma sens w biznesie
          </h1>
        </div>
      </div>

      <section className="section-light" style={{ paddingBlock: "var(--section-py)" }}>
        <div className="wp-section mx-auto max-w-content">
          <div className="gold-border-left" style={{ maxWidth: "48rem" }}>
            <p style={{ fontSize: "1.0625rem", lineHeight: 1.78, color: "var(--charcoal-soft)" }}>{ABOUT_INTRO}</p>
          </div>

          <ul
            style={{
              marginTop: "3rem",
              display: "grid",
              gap: "1.5rem",
              listStyle: "none",
              padding: 0,
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 16rem), 1fr))",
            }}
          >
            {[
              {
                icon: Target,
                title: "Cel pierwszy",
                text: "Nie zaczynamy od „ładnej strony”. Zaczynamy od konwersji, kosztu pozyskania leada lub skalowania sprzedaży.",
              },
              {
                icon: Users2,
                title: "Transparentnie",
                text: "Backlog, demo na stagingu, repozytorium. Wiesz, co powstaje i dlaczego.",
              },
              {
                icon: Zap,
                title: "Stack produkcyjny",
                text: `Preferujemy sprawdzone narzędzia: ${STACK_TAGLINE} Żebyś nie został z prototypem na kolanach.`,
              },
            ].map(({ icon: Icon, title, text }) => (
              <li key={title} className="service-card">
                <span className="icon-badge" style={{ marginBottom: "1rem" }}>
                  <Icon size={20} aria-hidden />
                </span>
                <h2 style={{ fontSize: "1.1rem", fontWeight: 700 }}>{title}</h2>
                <p style={{ marginTop: "0.5rem", fontSize: "0.9375rem", color: "var(--slate)", lineHeight: 1.65 }}>{text}</p>
              </li>
            ))}
          </ul>

          <div style={{ marginTop: "3rem", textAlign: "center" }}>
            <Link href={withLocale(locale, "/kontakt")} className="wp-btn-primary">
              Porozmawiajmy <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
