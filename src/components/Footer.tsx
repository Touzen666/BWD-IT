import Link from "next/link";
import { Phone, Mail } from "lucide-react";
import { CONTACT_SNIPPET } from "~/data/content";
import { FOOTER_TOPIC_LINKS } from "~/lib/seo";

const footerNav = [
  { href: "/uslugi", label: "Strony firmowe" },
  { href: "/uslugi", label: "Sklepy internetowe" },
  { href: "/uslugi", label: "Aplikacje webowe" },
  { href: "/uslugi", label: "UX/UI i prototypy" },
  { href: "/uslugi", label: "Utrzymanie i SLA" },
  { href: "/uslugi", label: "Audyty wydajności" },
] as const;

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      style={{
        background: "var(--navy)",
        color: "var(--white)",
        borderTop: "3px solid var(--gold)",
      }}
    >
      <div className="wp-section mx-auto max-w-content" style={{ paddingBlock: "clamp(3rem, 6vw, 5rem)" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 14rem), 1fr))",
            gap: "2.5rem 3rem",
          }}
        >
          <div>
            <p
              style={{
                fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
                fontSize: "clamp(1.1rem, 2vw, 1.35rem)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "var(--white)",
              }}
            >
              BWD IT
            </p>
            <p
              style={{
                fontSize: "0.6875rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--gold)",
                marginTop: "0.2rem",
              }}
            >
              Strony WWW · aplikacje web
            </p>
            <p style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.65)", marginTop: "1rem", lineHeight: 1.65 }}>
              Projektujemy i wdrażamy nowoczesne serwisy internetowe. Przejrzysty proces, szybka komunikacja i kod gotowy
              na rozwój.
            </p>
            <div style={{ marginTop: "1.25rem", display: "flex", flexDirection: "column", gap: "0.55rem" }}>
              <a
                href={`tel:${CONTACT_SNIPPET.phone.replace(/\s/g, "")}`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.6rem",
                  fontSize: "0.9rem",
                  color: "var(--gold)",
                  fontWeight: 600,
                  transition: "opacity var(--transition)",
                }}
                className="hover:opacity-80"
              >
                <Phone size={15} aria-hidden /> {CONTACT_SNIPPET.phone}
              </a>
              <a
                href={`mailto:${CONTACT_SNIPPET.email}`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.6rem",
                  fontSize: "0.9rem",
                  color: "var(--gold)",
                  fontWeight: 600,
                  transition: "opacity var(--transition)",
                }}
                className="hover:opacity-80"
              >
                <Mail size={15} aria-hidden /> {CONTACT_SNIPPET.email}
              </a>
            </div>
          </div>

          <nav aria-label="Usługi — stopka">
            <p
              style={{
                fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
                fontSize: "0.6875rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--gold)",
                marginBottom: "1rem",
              }}
            >
              Zakres prac
            </p>
            <ul style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {footerNav.map(({ href, label }) => (
                <li key={label}>
                  <Link
                    href={href}
                    style={{
                      fontSize: "0.875rem",
                      color: "rgba(255,255,255,0.65)",
                      transition: "color var(--transition)",
                    }}
                    className="hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Firma — stopka">
            <p
              style={{
                fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
                fontSize: "0.6875rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--gold)",
                marginBottom: "1rem",
              }}
            >
              Nawigacja
            </p>
            <ul style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {[
                { href: "/", label: "Strona główna" },
                { href: "/blog", label: "Blog" },
                { href: "/o-nas", label: "O nas" },
                { href: "/kontakt", label: "Kontakt" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    style={{
                      fontSize: "0.875rem",
                      color: "rgba(255,255,255,0.65)",
                      transition: "color var(--transition)",
                    }}
                    className="hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Tematy — stopka">
            <p
              style={{
                fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
                fontSize: "0.6875rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--gold)",
                marginBottom: "1rem",
              }}
            >
              Zobacz także
            </p>
            <ul style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {FOOTER_TOPIC_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    style={{
                      fontSize: "0.875rem",
                      color: "rgba(255,255,255,0.65)",
                      transition: "color var(--transition)",
                    }}
                    className="hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div
          style={{
            marginTop: "clamp(2rem, 4vw, 3rem)",
            paddingTop: "2rem",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          <p style={{ fontSize: "0.9375rem", color: "rgba(255,255,255,0.75)", maxWidth: "32rem" }}>
            Masz brief lub stary serwis do przejęcia? Napisz — umówimy krótką rozmowę.
          </p>
          <Link href="/kontakt" className="wp-btn-primary">
            Bezpłatna konsultacja
          </Link>
        </div>

        <p
          style={{
            marginTop: "2rem",
            paddingTop: "1.5rem",
            borderTop: "1px solid rgba(255,255,255,0.08)",
            textAlign: "center",
            fontSize: "0.8125rem",
            color: "rgba(255,255,255,0.35)",
          }}
        >
          © {year} BWD IT. Wszelkie prawa zastrzeżone.
        </p>
      </div>
    </footer>
  );
}
