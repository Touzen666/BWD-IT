import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Target, Users2, Zap } from "lucide-react";
import { canonical } from "~/lib/seo";
import { Breadcrumbs } from "~/components/Breadcrumbs";
import { ABOUT_INTRO, GEO_STATS } from "~/data/content";

export const metadata: Metadata = {
  title: "O nas",
  description: "Kim jesteśmy, jak pracujemy i czym różni się BWD IT od agencji szablonowych.",
  alternates: { canonical: canonical("/o-nas") },
  openGraph: {
    url: canonical("/o-nas"),
    title: "O nas | BWD IT",
    description: "Zespół BWD IT — strony i aplikacje webowe z myślą o utrzymaniu.",
  },
};

export default function ONasPage() {
  return (
    <>
      <div className="section-dark" style={{ paddingBlock: "clamp(3rem, 6vw, 4rem)" }}>
        <div className="wp-section mx-auto max-w-content">
          <Breadcrumbs
            light
            items={[
              { label: "Strona główna", href: "/" },
              { label: "O nas", href: "/o-nas" },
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
                text: `Preferujemy sprawdzone narzędzia — m.in. ${GEO_STATS.stack} — żebyś nie został z prototypem na kolanach.`,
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
            <Link href="/kontakt" className="wp-btn-primary">
              Porozmawiajmy <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
