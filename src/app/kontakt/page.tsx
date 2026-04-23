import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ArrowRight } from "lucide-react";
import { ContactForm } from "~/components/ContactForm";
import { canonical } from "~/lib/seo";
import { CONTACT_SNIPPET } from "~/data/content";
import { Breadcrumbs } from "~/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Kontakt — Bezpłatna konsultacja | BWD IT",
  description:
    "Skontaktuj się z BWD IT: konsultacja stron WWW, sklepów i aplikacji webowych. Odpowiadamy w 24 godziny robocze.",
  alternates: { canonical: canonical("/kontakt") },
  openGraph: {
    url: canonical("/kontakt"),
    title: "Kontakt | BWD IT",
    description: "Formularz kontaktowy i dane teleadresowe BWD IT.",
  },
};

export default function KontaktPage() {
  return (
    <>
      <div className="section-dark" style={{ paddingBlock: "clamp(3rem, 6vw, 5rem)" }}>
        <div className="wp-section mx-auto max-w-content">
          <Breadcrumbs
            light
            items={[
              { label: "Strona główna", href: "/" },
              { label: "Kontakt", href: "/kontakt" },
            ]}
          />
          <span className="section-label-dash" style={{ color: "var(--gold)", marginTop: "1rem", display: "inline-flex" }}>
            Kontakt
          </span>
          <h1
            style={{
              marginTop: "0.5rem",
              fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
              color: "var(--white)",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              fontWeight: 800,
            }}
          >
            Bezpłatna konsultacja
          </h1>
          <p style={{ marginTop: "0.75rem", color: "rgba(255,255,255,0.6)", maxWidth: "38rem", lineHeight: 1.72 }}>
            Opisz cel biznesowy — zaproponujemy zakres, stack i orientacyjny harmonogram.
          </p>
        </div>
      </div>

      <section className="section-light" style={{ paddingBlock: "var(--section-py)" }}>
        <div className="wp-section mx-auto grid max-w-content gap-10 md:grid-cols-[2fr_3fr] md:items-start">
          <aside>
            <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
              {[
                {
                  icon: Phone,
                  label: "Telefon",
                  value: CONTACT_SNIPPET.phone,
                  sub: "Pon–Pt 9:00–17:00",
                  href: `tel:${CONTACT_SNIPPET.phone.replace(/\s/g, "")}`,
                },
                {
                  icon: Mail,
                  label: "E-mail",
                  value: CONTACT_SNIPPET.email,
                  sub: "Odpowiedź w 24h roboczych",
                  href: `mailto:${CONTACT_SNIPPET.email}`,
                },
                {
                  icon: MapPin,
                  label: "Lokalizacja",
                  value: "Praca zdalna + spotkania",
                  sub: CONTACT_SNIPPET.address,
                  href: undefined,
                },
                {
                  icon: Clock,
                  label: "Godziny",
                  value: "Elastyczne sloty",
                  sub: "Ustalamy call po mailu",
                  href: undefined,
                },
              ].map(({ icon: Icon, label, value, sub, href }) => {
                const Inner = (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "1rem",
                      padding: "1.5rem",
                      borderBottom: "1px solid var(--border)",
                      background: "var(--white)",
                      transition: "background var(--transition)",
                    }}
                  >
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "2.75rem",
                        height: "2.75rem",
                        flexShrink: 0,
                        background: "var(--gold)",
                        color: "var(--navy)",
                      }}
                    >
                      <Icon size={17} aria-hidden />
                    </span>
                    <div>
                      <p
                        style={{
                          fontSize: "0.75rem",
                          fontWeight: 700,
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                          color: "var(--slate)",
                        }}
                      >
                        {label}
                      </p>
                      <p
                        style={{
                          fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
                          fontWeight: 700,
                          fontSize: "0.9375rem",
                          color: "var(--charcoal)",
                          marginTop: "0.2rem",
                        }}
                      >
                        {value}
                      </p>
                      <p style={{ fontSize: "0.8125rem", color: "var(--slate)", marginTop: "0.15rem" }}>{sub}</p>
                    </div>
                  </div>
                );

                return href ? (
                  <a key={label} href={href} style={{ textDecoration: "none", display: "block" }} className="hover:bg-gold-muted">
                    {Inner}
                  </a>
                ) : (
                  <div key={label}>{Inner}</div>
                );
              })}
            </div>

            <div
              style={{
                marginTop: "2rem",
                background: "var(--navy)",
                padding: "2rem",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
                  fontWeight: 700,
                  fontSize: "1rem",
                  color: "var(--white)",
                }}
              >
                Krótki brief?
              </p>
              <p style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.65 }}>
                Wyślij link do obecnej strony lub makiet — wrócimy z pytaniami doprecyzowującymi.
              </p>
              <a
                href={`mailto:${CONTACT_SNIPPET.email}?subject=Brief%20projektu`}
                className="wp-btn-primary"
                style={{ justifyContent: "center" }}
              >
                <Mail size={15} aria-hidden /> Napisz e-mail
              </a>
            </div>
          </aside>

          <div
            style={{
              background: "var(--white)",
              border: "1px solid var(--border)",
              padding: "clamp(1.5rem, 4vw, 2.5rem)",
              boxShadow: "var(--shadow-md)",
            }}
          >
            <h2
              style={{
                fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
                fontSize: "clamp(1.25rem, 2.5vw, 1.6rem)",
                fontWeight: 800,
                color: "var(--charcoal)",
                marginBottom: "0.5rem",
              }}
            >
              Wyślij zapytanie
            </h2>
            <p style={{ fontSize: "0.875rem", color: "var(--slate)", marginBottom: "1.75rem", lineHeight: 1.6 }}>
              Pola oznaczone gwiazdką są wymagane. Wersja demonstracyjna formularza — podłącz API w produkcji.
            </p>
            <ContactForm />
            <p style={{ marginTop: "1.5rem", fontSize: "0.8125rem", color: "var(--slate)" }}>
              <Link href="/uslugi" className="text-[--gold] hover:underline" style={{ fontWeight: 600 }}>
                Zobacz usługi <ArrowRight size={12} className="inline" aria-hidden />
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
