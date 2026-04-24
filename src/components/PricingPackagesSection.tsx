import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRICING_PACKAGES } from "~/data/content";
import type { AppLocale } from "~/i18n/config";
import { withLocale } from "~/lib/locale-path";

type Props = {
  locale: AppLocale;
  /** Kotwica na stronie głównej (np. `ceny-i-pakiety` → `#ceny-i-pakiety`) */
  sectionId?: string;
};

export function PricingPackagesSection({ locale, sectionId }: Props) {
  return (
    <section
      id={sectionId}
      className="section-white"
      aria-labelledby="pricing-packages-heading"
      style={{
        paddingBlock: "var(--section-py)",
        ...(sectionId ? { scrollMarginTop: "5.5rem" } : {}),
      }}
    >
      <div className="wp-section mx-auto max-w-content">
        <div style={{ textAlign: "center", maxWidth: "46rem", margin: "0 auto" }}>
          <span className="section-label">{PRICING_PACKAGES.sectionLabel}</span>
          <h2 id="pricing-packages-heading" style={{ marginTop: "0.5rem" }}>
            {PRICING_PACKAGES.title}
          </h2>
          <p style={{ marginTop: "1rem", color: "var(--charcoal-soft)", lineHeight: 1.75 }}>{PRICING_PACKAGES.intro}</p>
          <p style={{ marginTop: "0.75rem", fontSize: "0.8125rem", color: "var(--slate)", lineHeight: 1.65 }}>
            {PRICING_PACKAGES.disclaimer}
          </p>
          <p style={{ marginTop: "0.75rem", fontSize: "0.875rem", color: "var(--charcoal-soft)" }}>
            Porównanie pakietów <strong>Mini / Medium / Premium</strong> dla klasycznej witryny informacyjnej (z
            przełącznikiem netto/brutto):{" "}
            <Link href={withLocale(locale, "/cennik")} className="font-bold text-[var(--gold)] hover:underline">
              Cennik stron WWW — Rzeszów
            </Link>
            {" · "}
            <Link href={withLocale(locale, "/cennik/sklep")} className="font-bold text-[var(--gold)] hover:underline">
              Cennik sklepu internetowego
            </Link>
            .
          </p>
        </div>

        <div className="tech-groups-grid" style={{ marginTop: "2.25rem" }}>
          {PRICING_PACKAGES.packages.map((pkg) => (
            <article key={pkg.id} className="tech-group-card">
              <h3>{pkg.name}</h3>
              <p style={{ fontSize: "0.8125rem", color: "var(--charcoal-soft)", marginTop: "-0.35rem", marginBottom: "0.65rem" }}>
                {pkg.subtitle}
              </p>
              <p
                style={{
                  fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
                  fontWeight: 800,
                  fontSize: "clamp(1.05rem, 2vw, 1.2rem)",
                  color: "var(--gold)",
                  marginBottom: "0.2rem",
                }}
              >
                {pkg.priceDisplay}
              </p>
              <p style={{ fontSize: "0.75rem", color: "var(--slate)", marginBottom: "0.85rem" }}>{pkg.priceHint}</p>
              <p style={{ fontSize: "0.75rem", color: "var(--charcoal-soft)", lineHeight: 1.5, marginBottom: "0.75rem" }}>
                <span style={{ fontWeight: 700, color: "var(--navy)" }}>Powiązane obszary: </span>
                {pkg.mapsTo.join(" · ")}
              </p>
              <ul className="tech-group-list">
                {pkg.features.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div style={{ marginTop: "2.5rem", textAlign: "center" }}>
          <Link
            href={withLocale(locale, "/kontakt#formularz-kontaktowy")}
            className="wp-btn-primary"
            style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}
          >
            Wyceń mój projekt <ArrowRight size={16} aria-hidden />
          </Link>
          <p style={{ marginTop: "1rem", fontSize: "0.8125rem", color: "var(--slate)" }}>
            Pełny opis technologii:{" "}
            <Link href={withLocale(locale, "/uslugi")} className="font-semibold text-[--gold] hover:underline">
              Usługi
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
