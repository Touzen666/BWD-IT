import Link from "next/link";
import { SiteLogoLink } from "~/components/SiteLogoLink";
import { LocaleSwitcher } from "~/components/LocaleSwitcher";
import type { AppLocale } from "~/i18n/config";
import { getUiMessages } from "~/messages/ui";
import { withLocale } from "~/lib/locale-path";

type Props = { locale: AppLocale };

export function Header({ locale }: Props) {
  const t = getUiMessages(locale).nav;

  const nav = [
    { href: "/", label: t.home },
    { href: "/uslugi", label: t.services },
    { href: "/#ceny-i-pakiety", label: t.pricingAnchor },
    { href: "/cennik", label: t.pricing },
    { href: "/blog", label: t.blog },
    { href: "/case-studies", label: t.caseStudies },
    { href: "/baza-wiedzy", label: t.knowledgeBase },
    { href: "/co-to-jest", label: t.glossary },
    { href: "/o-nas", label: t.about },
    { href: "/kontakt", label: t.contact },
  ] as const;

  const navLinkClass =
    "shrink-0 whitespace-nowrap rounded-[var(--radius-md)] px-2 py-2 text-[0.8125rem] font-semibold text-[var(--charcoal-soft)] transition-colors hover:bg-[var(--offwhite-warm)] hover:text-[var(--navy)] md:px-2.5 md:text-[0.875rem] lg:px-3";

  const consultationHref = withLocale(locale, "/kontakt");

  return (
    <header
      className="sticky top-0 z-50"
      style={{
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border)",
        boxShadow: "0 1px 0 0 var(--border), var(--shadow-sm)",
      }}
    >
      <div className="wp-section mx-auto max-w-content">
        {/* Wiersz 1: logo + nawigacja */}
        <div className="flex items-center gap-3 py-3 sm:gap-4 sm:py-4 md:py-4">
          <SiteLogoLink context="header" locale={locale} />

          <details className="relative ml-auto sm:hidden">
            <summary
              className="flex h-12 w-12 cursor-pointer list-none items-center justify-center"
              style={{
                borderRadius: "var(--radius-md)",
                border: "1.5px solid var(--border)",
                background: "var(--offwhite-warm)",
                color: "var(--charcoal-soft)",
                transition: "border-color var(--transition), color var(--transition)",
              }}
            >
              <span className="sr-only">Otwórz menu</span>
              <span className="flex h-4 w-5 flex-col justify-between" aria-hidden>
                <span style={{ display: "block", height: "2px", background: "currentColor", borderRadius: "2px" }} />
                <span style={{ display: "block", height: "2px", background: "currentColor", borderRadius: "2px" }} />
                <span style={{ display: "block", height: "2px", background: "currentColor", borderRadius: "2px" }} />
              </span>
            </summary>
            <nav
              aria-label="Główna nawigacja mobilna"
              style={{
                position: "absolute",
                right: 0,
                top: "calc(100% + 0.5rem)",
                minWidth: "16rem",
                background: "var(--white)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-xl)",
                boxShadow: "var(--shadow-lg)",
                padding: "0.5rem",
                zIndex: 100,
              }}
            >
              <ul className="flex flex-col">
                {nav.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={withLocale(locale, href)}
                      style={{
                        display: "block",
                        padding: "0.7rem 1rem",
                        borderRadius: "var(--radius-lg)",
                        fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
                        fontSize: "0.9375rem",
                        fontWeight: 600,
                        color: "var(--charcoal)",
                        transition: "background var(--transition), color var(--transition)",
                      }}
                      className="hover:bg-[--gold-muted] hover:text-[--gold-hover]"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </details>

          <nav
            aria-label="Główna nawigacja"
            className="hidden min-w-0 flex-1 sm:block"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            <div className="mx-auto flex max-w-full justify-center overflow-x-auto overscroll-x-contain [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <div className="flex min-w-min flex-nowrap items-center justify-center gap-0.5 px-1 md:gap-1">
                {nav.map(({ href, label }) => (
                  <Link
                    key={href}
                    href={withLocale(locale, href)}
                    className={navLinkClass}
                    style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </nav>
        </div>

        {/* Wiersz 2: język + konsultacja (niższy przycisk) */}
        <div
          className="flex items-center justify-end gap-3 border-t border-[var(--border)] py-2 sm:gap-4 sm:py-2.5"
          style={{ borderColor: "var(--border)" }}
        >
          <LocaleSwitcher currentLocale={locale} compact />
          <Link
            href={consultationHref}
            className="inline-flex shrink-0 items-center justify-center rounded-full border-2 border-transparent bg-[var(--gold)] px-4 py-1.5 text-xs font-bold leading-none text-[var(--navy)] shadow-sm transition hover:bg-[var(--gold-hover)] sm:px-5 sm:text-[0.8125rem] sm:py-2"
            style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)", boxShadow: "var(--shadow-xs)" }}
          >
            {t.consultation}
          </Link>
        </div>
      </div>
    </header>
  );
}
