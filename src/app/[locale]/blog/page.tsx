import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Mail, Phone } from "lucide-react";
import { Breadcrumbs } from "~/components/Breadcrumbs";
import { BlogPostCard } from "~/components/BlogPostCard";
import { CONTACT_SNIPPET, NEWS, type BlogPostCategory } from "~/data/content";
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

const CATEGORY_DESCRIPTIONS: Record<BlogPostCategory, string> = {
  seo: "Widoczność, Core Web Vitals, struktura treści i techniczne fundamenty Google.",
  ecommerce: "Checklisty sprzedaży, płatności, analityka konwersji i przygotowanie sklepu do kampanii.",
  development: "Decyzje technologiczne przed startem strony, sklepu lub aplikacji webowej.",
  business: "Proces, ryzyka, prawo i praktyczne decyzje po stronie firmy.",
  maintenance: "Bezpieczeństwo, aktualizacje, monitoring i rozwój po publikacji.",
};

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
  const categories = Object.entries(b.categories) as [BlogPostCategory, string][];
  const postCountByCategory = NEWS.reduce(
    (acc, item) => {
      if (item.category) acc[item.category] += 1;
      return acc;
    },
    { seo: 0, ecommerce: 0, development: 0, business: 0, maintenance: 0 } satisfies Record<BlogPostCategory, number>,
  );

  return (
    <div className="section-light" style={{ paddingBlock: "clamp(2.25rem, 5vw, 4.5rem)" }}>
      <div className="wp-section mx-auto max-w-content">
        <Breadcrumbs
          items={[
            { label: ui.breadcrumbHome, href: withLocale(locale, "/") },
            { label: ui.breadcrumbBlog, href: withLocale(locale, PATH) },
          ]}
        />

        <header
          className="relative overflow-hidden rounded-[var(--radius-2xl)] border border-white/10 bg-[var(--navy)] px-6 py-8 text-white shadow-[var(--shadow-xl)] sm:px-10 lg:grid lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-center lg:gap-10 lg:px-12 lg:py-12"
          style={{
            background:
              "radial-gradient(circle at 8% 18%, rgba(240,165,0,0.28), transparent 24%), linear-gradient(135deg, #07111d 0%, var(--navy) 52%, #13283a 100%)",
          }}
        >
          <div className="relative z-10 max-w-3xl">
            <span className="section-label-dash" style={{ color: "var(--gold)" }}>
              Przewodniki i checklisty
            </span>
            <h1
              className="mt-3 text-[clamp(2.1rem,5vw,3.5rem)] font-extrabold leading-[1.02] text-white"
              style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
            >
              Zanim wydasz budżet na stronę, sklep albo aplikację
            </h1>
            <p
              className="mt-5 max-w-2xl text-lg font-bold text-white/90 sm:text-xl"
              style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
            >
              Sprawdź decyzje, które najczęściej ratują projekt przed przepaleniem czasu i pieniędzy.
            </p>
            <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-white/70 sm:text-base">
              Autorskie artykuły WILK DEVELOPMENT: checklisty wdrożeniowe, SEO, e-commerce, bezpieczeństwo, utrzymanie i linki do dokumentacji producentów oraz instytucji.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="#blog-featured-heading" className="inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-5 py-3 text-sm font-extrabold text-[var(--navy)] transition hover:bg-[var(--gold-hover)]">
                Zobacz polecane
                <ArrowRight size={16} aria-hidden />
              </Link>
              <Link href={withLocale(locale, "/kontakt#formularz-kontaktowy")} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-extrabold text-white transition hover:border-[var(--gold)] hover:text-[var(--gold)]">
                Zapytaj o projekt
              </Link>
            </div>
          </div>

          <div className="relative z-10 mt-8 grid gap-3 sm:grid-cols-2 lg:mt-0 lg:grid-cols-1">
            <div className="rounded-2xl border border-white/15 bg-white/[0.08] p-5 backdrop-blur">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--gold)]">Materiały decyzyjne</span>
              <strong className="mt-2 block text-3xl font-extrabold text-white" style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}>
                {NEWS.length}
              </strong>
              <span className="text-sm text-white/70">wpisy bez lania wody</span>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/[0.08] p-5 backdrop-blur">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--gold)]">Źródła zewnętrzne</span>
              <strong className="mt-2 block text-3xl font-extrabold text-white" style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}>
                {categories.length}
              </strong>
              <span className="text-sm text-white/70">obszarów: SEO, sklep, prawo, kod, utrzymanie</span>
            </div>
          </div>
        </header>

        <section aria-labelledby="blog-topics-heading" className="mt-10 sm:mt-12">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="section-label">Baza wiedzy</span>
              <h2
                id="blog-topics-heading"
                className="mt-2 text-2xl font-extrabold text-[var(--charcoal)] sm:text-3xl"
                style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
              >
                Najważniejsze obszary publikacji
              </h2>
            </div>
            <Link href={withLocale(locale, "/baza-wiedzy")} className="inline-flex items-center gap-2 text-sm font-bold text-[var(--gold-hover)]">
              Przejdź do bazy wiedzy
              <ArrowRight size={15} aria-hidden />
            </Link>
          </div>

          <ul className="grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-5" style={{ margin: 0 }}>
            {categories.map(([key, label]) => (
              <li key={key}>
                <div className="h-full rounded-2xl border border-[var(--border)] bg-[var(--white)] p-5 shadow-sm transition hover:border-[var(--gold)] hover:shadow-md">
                  <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--gold)] text-white">
                    <BookOpen size={18} aria-hidden />
                  </span>
                  <h3 className="text-base font-extrabold text-[var(--navy)]" style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}>
                    {label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--slate)]">{CATEGORY_DESCRIPTIONS[key]}</p>
                  <span className="mt-4 block text-xs font-bold uppercase tracking-[0.14em] text-[var(--gold-hover)]">
                    {postCountByCategory[key]} wpisy
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="blog-featured-heading" className="mt-14 sm:mt-16">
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

        <section aria-labelledby="blog-all-heading" className="mt-14 sm:mt-16">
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
          className="relative mt-16 overflow-hidden rounded-[var(--radius-2xl)] border border-white/10 bg-[var(--navy)] shadow-[var(--shadow-xl)] lg:grid lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-center"
          style={{
            background:
              "radial-gradient(circle at 12% 20%, rgba(240,165,0,0.22), transparent 28%), linear-gradient(135deg, #07111d 0%, var(--navy) 58%, #13283a 100%)",
          }}
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-[var(--gold)]" aria-hidden />
          <div className="px-6 py-8 sm:px-10 lg:px-12 lg:py-10">
            <span className="section-label-dash" style={{ color: "var(--gold)" }}>
              Kontakt
            </span>
            <h2
              className="mt-3 max-w-2xl text-2xl font-extrabold leading-tight text-white sm:text-3xl"
              style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
            >
              {b.bottomTitle}
            </h2>
            <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-white/72">{b.bottomBody}</p>
            <Link
              href={withLocale(locale, "/kontakt#formularz-kontaktowy")}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-5 py-3 text-sm font-extrabold text-[var(--navy)] shadow-[var(--shadow-gold)] transition hover:bg-[var(--gold-hover)]"
            >
              {ui.nav.consultation}
              <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
          <div className="grid gap-3 border-t border-white/10 bg-white/[0.04] px-6 py-6 sm:px-10 lg:border-l lg:border-t-0 lg:px-6 lg:py-8">
            <a
              href={`mailto:${CONTACT_SNIPPET.email}`}
              className="group flex min-w-0 items-center gap-3 rounded-2xl border border-white/12 bg-white/[0.08] p-4 text-white no-underline backdrop-blur transition hover:border-[var(--gold)] hover:bg-white/[0.12]"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--gold)] text-[var(--navy)]">
                <Mail size={18} aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-bold uppercase tracking-[0.14em] text-white/55">Email</span>
                <span className="block truncate font-bold">{CONTACT_SNIPPET.email}</span>
              </span>
            </a>
            <a
              href={`tel:${CONTACT_SNIPPET.phone.replace(/\s/g, "")}`}
              className="group flex min-w-0 items-center gap-3 rounded-2xl border border-white/12 bg-white/[0.08] p-4 text-white no-underline backdrop-blur transition hover:border-[var(--gold)] hover:bg-white/[0.12]"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--gold)] text-[var(--navy)]">
                <Phone size={18} aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-bold uppercase tracking-[0.14em] text-white/55">Telefon</span>
                <span className="block truncate font-bold">{CONTACT_SNIPPET.phone}</span>
              </span>
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
