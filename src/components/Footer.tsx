import Link from "next/link";
import { Phone, Mail } from "lucide-react";
import { CONTACT_SNIPPET, NEWS } from "~/data/content";
import {
  FOOTER_BLOG_HIGHLIGHT_IDS,
  FOOTER_COLUMN_COMPANY,
  FOOTER_COLUMN_SERVICES,
  FOOTER_COLUMN_USEFUL,
} from "~/data/footer-columns";
import { footerPageTitle, getUiMessages, type FooterPageTitleKey, type SiteMessages } from "~/messages/ui";
import { CookieSettingsFooterButton } from "~/components/CookieSettingsFooterButton";
import { SiteLogoLink } from "~/components/SiteLogoLink";
import { getCookieConsentMessages } from "~/messages/cookie-consent";
import type { AppLocale } from "~/i18n/config";
import { withLocale } from "~/lib/locale-path";

type Props = { locale: AppLocale };

const colHeadingStyle: React.CSSProperties = {
  fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
  fontSize: "0.6875rem",
  fontWeight: 700,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: "var(--gold)",
  marginBottom: "1rem",
};

const linkStyle: React.CSSProperties = {
  fontSize: "0.875rem",
  color: "rgba(255,255,255,0.65)",
  transition: "color var(--transition)",
};

function FooterNavColumn({
  title,
  items,
  locale,
  messages,
}: {
  title: string;
  items: { path: string; titleKey: FooterPageTitleKey }[];
  locale: AppLocale;
  messages: SiteMessages;
}) {
  return (
    <nav aria-label={title}>
      <p style={colHeadingStyle}>{title}</p>
      <ul style={{ display: "flex", flexDirection: "column", gap: "0.5rem", listStyle: "none", margin: 0, padding: 0 }}>
        {items.map(({ path, titleKey }) => (
          <li key={`${path}-${titleKey}`}>
            <Link href={withLocale(locale, path)} style={linkStyle} className="hover:text-white">
              {footerPageTitle(messages, titleKey)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer({ locale }: Props) {
  const year = new Date().getFullYear();
  const m = getUiMessages(locale);
  const cookieLabels = getCookieConsentMessages(locale);

  const blogHighlights = FOOTER_BLOG_HIGHLIGHT_IDS.map((id) => NEWS.find((n) => n.id === id)).filter(
    (n): n is NonNullable<typeof n> => Boolean(n),
  );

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
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 11.5rem), 1fr))",
            gap: "clamp(1.75rem, 4vw, 2.75rem) clamp(1.5rem, 3vw, 2.5rem)",
            alignItems: "start",
          }}
        >
          <div style={{ gridColumn: "span 1", minWidth: 0 }}>
            <SiteLogoLink context="footer" locale={locale} />
            <p style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.65)", marginTop: "1rem", lineHeight: 1.65 }}>
              {m.footer.blurb}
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
            <div style={{ marginTop: "1.5rem" }}>
              <Link href={withLocale(locale, "/kontakt")} className="wp-btn-outline" style={{ display: "inline-flex" }}>
                {m.footer.consultation}
              </Link>
            </div>
          </div>

          <FooterNavColumn title={m.footer.colUsefulTitle} items={FOOTER_COLUMN_USEFUL} locale={locale} messages={m} />
          <FooterNavColumn title={m.footer.colServicesTitle} items={FOOTER_COLUMN_SERVICES} locale={locale} messages={m} />
          <nav aria-label={m.footer.colBlogTitle}>
            <p style={colHeadingStyle}>{m.footer.colBlogTitle}</p>
            <ul style={{ display: "flex", flexDirection: "column", gap: "0.5rem", listStyle: "none", margin: 0, padding: 0 }}>
              {blogHighlights.map((post) => (
                <li key={post.id}>
                  <Link href={withLocale(locale, `/blog/${post.id}`)} style={linkStyle} className="hover:text-white leading-snug">
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <FooterNavColumn title={m.footer.colCompanyTitle} items={FOOTER_COLUMN_COMPANY} locale={locale} messages={m} />
        </div>

        <div
          className="mt-10 flex flex-col gap-3 rounded-xl border border-[rgba(255,255,255,0.08)] px-4 py-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4 sm:px-5"
          style={{
            background: "linear-gradient(135deg, var(--navy-soft) 0%, rgba(15,31,46,0.92) 100%)",
            borderLeft: "4px solid var(--gold)",
            boxShadow: "0 4px 24px -8px rgba(0,0,0,0.35)",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
              fontSize: "0.8125rem",
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.9)",
            }}
          >
            {m.footer.directContactTitle}
          </span>
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2">
            <a
              href={`mailto:${CONTACT_SNIPPET.email}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--gold)] transition-opacity hover:opacity-85"
            >
              <Mail size={16} aria-hidden />
              {CONTACT_SNIPPET.email}
            </a>
            <a
              href={`tel:${CONTACT_SNIPPET.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--gold)] transition-opacity hover:opacity-85"
            >
              <Phone size={16} aria-hidden />
              {CONTACT_SNIPPET.phone}
            </a>
          </div>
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
          <p style={{ fontSize: "0.9375rem", color: "rgba(255,255,255,0.75)", maxWidth: "32rem" }}>{m.footer.ctaLine}</p>
          <Link href={withLocale(locale, "/kontakt")} className="wp-btn-primary">
            {m.footer.consultation}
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
          {m.footer.copyrightTemplate.replace("{year}", String(year))}
        </p>
        <div className="mt-3 flex justify-center">
          <CookieSettingsFooterButton label={cookieLabels.reopen} />
        </div>
      </div>
    </footer>
  );
}
