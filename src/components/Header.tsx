import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { SiteLogoLink } from "~/components/SiteLogoLink";
import { LocaleSwitcher } from "~/components/LocaleSwitcher";
import type { AppLocale } from "~/i18n/config";
import { getUiMessages } from "~/messages/ui";
import { withLocale } from "~/lib/locale-path";

type Props = { locale: AppLocale };

export function Header({ locale }: Props) {
  const t = getUiMessages(locale).nav;

  const navPrimary = [
    { href: "/uslugi", label: t.services },
    { href: "/cennik", label: t.pricing },
    { href: "/#ceny-i-pakiety", label: t.pricingAnchor },
    { href: "/blog", label: t.blog },
    { href: "/o-nas", label: t.about },
    { href: "/kontakt", label: t.contact },
  ] as const;

  /** Kolejność: Baza wiedzy → Case studies → Słownik (wg briefu) */
  const navReadMore = [
    { href: "/baza-wiedzy", label: t.knowledgeBase },
    { href: "/case-studies", label: t.caseStudies },
    { href: "/co-to-jest", label: t.glossary },
  ] as const;

  const navLinkClass =
    "shrink-0 whitespace-nowrap rounded-[var(--radius-md)] px-2 py-2 text-[0.8125rem] font-semibold text-[var(--charcoal-soft)] transition-colors hover:bg-[var(--offwhite-warm)] hover:text-[var(--navy)] md:px-2.5 md:text-[0.875rem] lg:px-3";

  const readMorePanelLinkClass =
    "block rounded-[var(--radius-lg)] px-3 py-2 text-[0.875rem] font-semibold text-[var(--charcoal)] transition-colors hover:bg-[var(--gold-muted)] hover:text-[var(--gold-hover)]";

  const headingFont = { fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" } as const;

  return (
    <header
      className="sticky top-0 z-50"
      style={{
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "2px solid var(--gold)",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      <div className="wp-section mx-auto max-w-content">
        <div className="flex w-full flex-wrap items-center gap-2 py-3 sm:gap-3 sm:py-4 md:gap-4 md:py-4">
          <SiteLogoLink context="header" locale={locale} />

          <nav
            aria-label="Główna nawigacja"
            className="hidden min-w-0 flex-1 flex-wrap items-center justify-center gap-0.5 sm:flex md:gap-1"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            {navPrimary.map(({ href, label }) => (
              <Link
                key={href}
                href={withLocale(locale, href)}
                className={navLinkClass}
                style={headingFont}
              >
                {label}
              </Link>
            ))}

            <details className="group relative shrink-0">
              <summary
                className={`${navLinkClass} inline-flex cursor-pointer list-none items-center gap-0.5 [&::-webkit-details-marker]:hidden`}
                style={headingFont}
                aria-haspopup="menu"
              >
                {t.readMoreMenu}
                <ChevronDown
                  className="h-3.5 w-3.5 shrink-0 opacity-70 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <div
                className="absolute left-0 top-[calc(100%+0.35rem)] z-[60] min-w-[13.5rem] rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--white)] py-1 shadow-[var(--shadow-lg)]"
                role="menu"
                aria-label={t.readMoreMenu}
              >
                {navReadMore.map(({ href, label: itemLabel }) => (
                  <Link
                    key={href}
                    href={withLocale(locale, href)}
                    className={readMorePanelLinkClass}
                    style={headingFont}
                    role="menuitem"
                  >
                    {itemLabel}
                  </Link>
                ))}
              </div>
            </details>
          </nav>

          <div className="flex flex-1 items-center justify-end gap-2 sm:flex-initial sm:shrink-0 sm:gap-3">
            <LocaleSwitcher currentLocale={locale} compact />

            <details className="relative shrink-0 sm:hidden">
              <summary
                className="flex h-11 w-11 cursor-pointer list-none items-center justify-center [&::-webkit-details-marker]:hidden"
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
                <ul className="m-0 flex list-none flex-col gap-0.5 p-0">
                  {navPrimary.map(({ href, label }) => (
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
                        className="hover:bg-[var(--gold-muted)] hover:text-[var(--gold-hover)]"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <details className="group/mobile-readmore rounded-[var(--radius-lg)]">
                      <summary
                        className="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-2.5 text-[0.9375rem] font-semibold text-[var(--charcoal)] [&::-webkit-details-marker]:hidden"
                        style={headingFont}
                      >
                        {t.readMoreMenu}
                        <ChevronDown
                          className="h-4 w-4 shrink-0 opacity-60 transition-transform group-open/mobile-readmore:rotate-180"
                          aria-hidden
                        />
                      </summary>
                      <ul className="m-0 mt-0.5 flex list-none flex-col gap-0.5 border-l-2 border-[var(--gold)]/40 py-1 pl-3 pr-1">
                        {navReadMore.map(({ href, label: itemLabel }) => (
                          <li key={href}>
                            <Link
                              href={withLocale(locale, href)}
                              className="block rounded-[var(--radius-md)] px-2 py-2 text-[0.875rem] font-semibold text-[var(--charcoal-soft)] transition-colors hover:bg-[var(--gold-muted)] hover:text-[var(--gold-hover)]"
                              style={headingFont}
                            >
                              {itemLabel}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  </li>
                </ul>
              </nav>
            </details>
          </div>
        </div>
      </div>
    </header>
  );
}
