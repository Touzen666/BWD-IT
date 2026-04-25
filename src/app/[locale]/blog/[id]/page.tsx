import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "~/components/Breadcrumbs";
import { NEWS } from "~/data/content";
import type { AppLocale } from "~/i18n/config";
import { LOCALES } from "~/i18n/config";
import { OG_LOCALE } from "~/i18n/config";
import { withLocale } from "~/lib/locale-path";
import { canonicalLocale, languageAlternates } from "~/lib/seo-locale";
import { getUiMessages } from "~/messages/ui";

type Props = { params: { locale: string; id: string } };

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => NEWS.map((n) => ({ locale, id: n.id })));
}

export function generateMetadata({ params }: Props): Metadata {
  const locale = params.locale as AppLocale;
  const item = NEWS.find((n) => n.id === params.id);
  if (!item) return { title: "Artykuł" };
  const path = `/blog/${item.id}`;
  return {
    title: item.title,
    description: item.excerpt,
    alternates: {
      canonical: canonicalLocale(locale, path),
      languages: languageAlternates(path),
    },
    openGraph: {
      locale: OG_LOCALE[locale],
      url: canonicalLocale(locale, path),
      title: item.title,
      description: item.excerpt,
    },
  };
}

export default function BlogPostPage({ params }: Props) {
  const locale = params.locale as AppLocale;
  const ui = getUiMessages(locale);
  const item = NEWS.find((n) => n.id === params.id);
  if (!item) notFound();

  const postPath = `/blog/${item.id}`;
  const b = ui.blogPage;
  const categoryLabel = item.category ? b.categories[item.category] : undefined;

  return (
    <article className="section-white" style={{ paddingBlock: "var(--section-py)" }}>
      <div className="wp-section mx-auto max-w-prose">
        <Breadcrumbs
          items={[
            { label: ui.breadcrumbHome, href: withLocale(locale, "/") },
            { label: ui.breadcrumbBlog, href: withLocale(locale, "/blog") },
            { label: item.title, href: withLocale(locale, postPath) },
          ]}
        />
        <header>
          {categoryLabel ? (
            <span className="mb-2 inline-block rounded-full bg-[var(--gold-soft)] px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-[var(--charcoal)]">
              {categoryLabel}
            </span>
          ) : null}
          <time dateTime={item.date} className="wp-meta block">
            {item.date}
          </time>
          <h1 style={{ marginTop: "0.75rem" }}>{item.title}</h1>
        </header>
        <div style={{ position: "relative", aspectRatio: "16/9", marginTop: "1.75rem", borderRadius: "var(--radius-xl)", overflow: "hidden" }}>
          <Image src={item.image_url} alt="" fill className="object-cover" priority sizes="(max-width:768px) 100vw, 65ch" />
        </div>
        <div style={{ marginTop: "2rem", fontSize: "1.0625rem", lineHeight: 1.78, color: "var(--charcoal-soft)" }}>
          {item.body.split("\n").map((raw, i) => {
            const para = raw.trim();
            if (!para) return null;
            if (para.startsWith("## ")) {
              const heading = para.slice(3).trim();
              return (
                <h2
                  key={i}
                  style={{
                    marginTop: i > 0 ? "2rem" : 0,
                    marginBottom: "0.75rem",
                    fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
                    fontSize: "clamp(1.15rem, 2.5vw, 1.35rem)",
                    fontWeight: 700,
                    color: "var(--charcoal)",
                    lineHeight: 1.3,
                  }}
                >
                  {heading}
                </h2>
              );
            }
            return (
              <p key={i} style={{ marginBottom: "1rem" }}>
                {para}
              </p>
            );
          })}
        </div>
        {item.sources && item.sources.length > 0 ? (
          <aside
            className="mt-10 rounded-2xl border border-[var(--border)] bg-[var(--offwhite-warm)] p-5 sm:p-6"
            aria-label="Źródła i dokumentacja"
          >
            <h2
              className="text-base font-extrabold text-[var(--charcoal)]"
              style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
            >
              Źródła i dokumentacja
            </h2>
            <ul className="mt-3 grid list-none gap-2 p-0" style={{ marginBottom: 0 }}>
              {item.sources.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-start gap-2 text-sm font-semibold text-[var(--gold-hover)] underline decoration-[var(--gold)]/40 underline-offset-4 hover:text-[var(--navy)]"
                  >
                    <span aria-hidden>↗</span>
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        ) : null}
        <p style={{ marginTop: "2.5rem" }}>
          <Link href={withLocale(locale, "/blog")} className="wp-btn-secondary">
            ← {b.backToBlog}
          </Link>
        </p>
      </div>
    </article>
  );
}
