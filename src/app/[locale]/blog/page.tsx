import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "~/components/Breadcrumbs";
import { BlogPostCard } from "~/components/BlogPostCard";
import { NEWS } from "~/data/content";
import type { AppLocale } from "~/i18n/config";
import { OG_LOCALE } from "~/i18n/config";
import { withLocale } from "~/lib/locale-path";
import { canonicalLocale, languageAlternates } from "~/lib/seo-locale";
import { getUiMessages } from "~/messages/ui";
import { SITE_NAME } from "~/lib/seo";

type PageProps = { params: { locale: string } };

const PATH = "/blog";

function sortedPosts() {
  return [...NEWS].sort((a, b) => b.date.localeCompare(a.date));
}

function featuredAndRest() {
  const sorted = sortedPosts();
  const flagged = sorted.filter((n) => n.featured);
  const displayFeatured = flagged.length > 0 ? flagged : sorted.slice(0, Math.min(3, sorted.length));
  const featuredIds = new Set(displayFeatured.map((n) => n.id));
  const others = sorted.filter((n) => !featuredIds.has(n.id));
  return { displayFeatured, others };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = params.locale as AppLocale;
  const { blogPage: b, nav } = getUiMessages(locale);
  return {
    title: `${nav.blog} | ${SITE_NAME}`,
    description: b.metaDescription,
    alternates: {
      canonical: canonicalLocale(locale, PATH),
      languages: languageAlternates(PATH),
    },
    openGraph: {
      locale: OG_LOCALE[locale],
      url: canonicalLocale(locale, PATH),
      title: `${nav.blog} | ${SITE_NAME}`,
      description: b.ogDescription,
    },
  };
}

export default function BlogPage({ params }: PageProps) {
  const locale = params.locale as AppLocale;
  const ui = getUiMessages(locale);
  const b = ui.blogPage;
  const { displayFeatured, others } = featuredAndRest();

  return (
    <div className="section-light" style={{ paddingBlock: "var(--section-py)" }}>
      <div className="wp-section mx-auto max-w-content">
        <Breadcrumbs
          items={[
            { label: ui.breadcrumbHome, href: withLocale(locale, "/") },
            { label: ui.breadcrumbBlog, href: withLocale(locale, PATH) },
          ]}
        />

        <header className="mx-auto max-w-3xl text-center" style={{ marginBottom: "2.5rem" }}>
          <span className="section-label">{ui.nav.blog}</span>
          <h1
            className="mt-2 text-[clamp(2rem,5vw,2.75rem)] font-extrabold text-[var(--charcoal)]"
            style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
          >
            {ui.nav.blog}
          </h1>
          <p
            className="mt-3 text-lg font-bold text-[var(--charcoal)] sm:text-xl"
            style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
          >
            {b.subtitle}
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-[var(--slate)] sm:text-base">{b.intro}</p>
        </header>

        <section aria-labelledby="blog-featured-heading" className="mb-14 sm:mb-16">
          <h2
            id="blog-featured-heading"
            className="mb-6 text-xl font-extrabold text-[var(--charcoal)] sm:text-2xl"
            style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
          >
            {b.featuredHeading}
          </h2>
          <ul className="grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3" style={{ margin: 0 }}>
            {displayFeatured.map((item) => (
              <li key={item.id} className="min-w-0">
                <BlogPostCard
                  item={item}
                  locale={locale}
                  readMoreLabel={b.readMore}
                  categoryLabel={item.category ? b.categories[item.category] : undefined}
                  layout="featured"
                />
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="blog-all-heading">
          <h2
            id="blog-all-heading"
            className="mb-6 text-xl font-extrabold text-[var(--charcoal)] sm:text-2xl"
            style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
          >
            {b.allPostsHeading}
          </h2>
          <ul className="grid list-none gap-6 p-0 md:gap-7" style={{ margin: 0 }}>
            {others.map((item) => (
              <li key={item.id} className="min-w-0">
                <BlogPostCard
                  item={item}
                  locale={locale}
                  readMoreLabel={b.readMore}
                  categoryLabel={item.category ? b.categories[item.category] : undefined}
                  layout="default"
                />
              </li>
            ))}
          </ul>
        </section>

        <aside
          className="mx-auto mt-16 max-w-2xl rounded-2xl border border-[var(--border)] bg-[var(--white)] px-6 py-8 text-center shadow-sm sm:px-10"
          style={{ boxShadow: "var(--shadow-md)" }}
        >
          <h2
            className="text-xl font-extrabold text-[var(--charcoal)] sm:text-2xl"
            style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
          >
            {b.bottomTitle}
          </h2>
          <p className="mt-3 text-[0.9375rem] leading-relaxed text-[var(--slate)]">{b.bottomBody}</p>
          <Link href={withLocale(locale, "/kontakt#formularz-kontaktowy")} className="wp-btn-primary mt-6 inline-flex items-center gap-2">
            {ui.nav.consultation}
            <ArrowRight size={16} aria-hidden />
          </Link>
        </aside>
      </div>
    </div>
  );
}
