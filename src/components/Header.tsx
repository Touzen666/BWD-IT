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
    "inline-flex max-w-[4.35rem] flex-col items-center justify-center text-center text-[0.7rem] font-semibold leading-[1.15] text-[var(--charcoal-soft)] transition-colors hover:bg-[var(--offwhite-warm)] hover:text-[var(--navy)] sm:min-h-[2.85rem] sm:max-w-[5rem] sm:px-1.5 sm:text-[0.8125rem] md:max-w-[5.35rem] md:px-2 md:text-[0.8125rem] lg:max-w-[6rem] lg:text-[0.875rem] xl:max-w-[6.75rem]";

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
      <div className="wp-section mx-auto flex max-w-content items-center gap-2 py-4 sm:gap-3 sm:py-5 md:gap-4 md:py-6">
        <div className="shrink-0">
          <SiteLogoLink context="header" locale={locale} />
        </div>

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
              <li className="mt-2 border-t pt-2" style={{ borderColor: "var(--border)" }}>
                <Link href={withLocale(locale, "/kontakt")} className="wp-btn-primary w-full justify-center">
                  {t.consultation}
                </Link>
              </li>
            </ul>
          </nav>
        </details>

        <nav
          aria-label="Główna nawigacja"
          className="hidden min-w-0 flex-1 items-center justify-center gap-0 px-1 sm:flex md:gap-0.5 md:px-2 lg:gap-1"
        >
          {nav.map(({ href, label }) => (
            <Link
              key={href}
              href={withLocale(locale, href)}
              className={`${navLinkClass} rounded-[var(--radius-md)] py-1.5`}
              style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
            >
              <span className="hyphens-auto break-words [overflow-wrap:anywhere]">{label}</span>
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 sm:flex md:gap-3">
          <LocaleSwitcher currentLocale={locale} />
          <Link href={withLocale(locale, "/kontakt")} className="wp-btn-primary whitespace-nowrap px-3 py-2.5 text-sm md:px-4 md:py-3 md:text-[0.9375rem]">
            {t.consultation}
          </Link>
        </div>
      </div>
    </header>
  );
}
