import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import type { AppLocale } from "~/i18n/config";
import { OG_LOCALE } from "~/i18n/config";
import { withLocale } from "~/lib/locale-path";
import { canonicalLocale, languageAlternates } from "~/lib/seo-locale";
import {
  Code2,
  Globe,
  Cpu,
  Phone,
  Mail,
  ShieldCheck,
  Star,
  Layers,
  Briefcase,
  CheckCircle2,
  ArrowRight,
  Server,
  ShoppingCart,
  LineChart,
  TrendingUp,
  Users,
  Calendar,
  Timer,
  Palette,
  Building2,
} from "lucide-react";
import { SITE_NAME } from "~/lib/seo";
import {
  CONTACT_SNIPPET,
  HERO_IMAGES,
  GEO_STATS,
  OFFER_PSR,
  FAQ_ITEMS,
  OFFER,
  USLUGI,
  PROJECTS,
} from "~/data/content";
import { TechIntegrationsGrid } from "~/components/TechIntegrationsGrid";
import { PricingPackagesSection } from "~/components/PricingPackagesSection";
import { GeoFaq } from "~/components/GeoFaq";
import { GeoSpeakableSchema } from "~/components/GeoSpeakableSchema";
import { PortfolioGallery } from "~/components/PortfolioGallery";
import { ProblemyKlientowSection } from "~/components/ProblemyKlientowSection";
import { SektoryKlientowSection } from "~/components/SektoryKlientowSection";
import { CennikSubnav } from "~/components/CennikSubnav";
import { RzeszowCennikClient } from "~/components/RzeszowCennikClient";
import { ItSupportPricingSection } from "~/components/ItSupportPricingSection";
import { getUiMessages } from "~/messages/ui";

type PageProps = { params: { locale: string } };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = params.locale as AppLocale;
  return {
    title: `${SITE_NAME} — Strony internetowe i aplikacje webowe`,
    description:
      "Tworzymy nowoczesne strony WWW, sklepy online i aplikacje webowe. Next.js, React, TypeScript. Konsultacja, projekt, wdrożenie i utrzymanie.",
    alternates: {
      canonical: canonicalLocale(locale, "/"),
      languages: languageAlternates("/"),
    },
    openGraph: {
      locale: OG_LOCALE[locale],
      url: canonicalLocale(locale, "/"),
      title: `${SITE_NAME} — Strony internetowe i aplikacje webowe`,
      description:
        "Tworzymy nowoczesne strony WWW, sklepy online i aplikacje webowe. Przejrzysty proces i jeden kontakt po stronie zespołu.",
    },
  };
}

export default function HomePage({ params }: PageProps) {
  const locale = params.locale as AppLocale;
  const ui = getUiMessages(locale);
  const offer = OFFER;

  return (
    <>
      <GeoSpeakableSchema locale={locale} />

      <section
        className="relative overflow-hidden"
        style={{ minHeight: "clamp(520px, 75vh, 780px)", display: "flex", flexDirection: "column" }}
        aria-labelledby="hero-heading"
      >
        <Image
          src={HERO_IMAGES.main}
          alt="Stanowisko pracy z laptopem — tworzenie oprogramowania"
          fill
          priority
          fetchPriority="high"
          loading="eager"
          className="object-cover"
          sizes="100vw"
          style={{ zIndex: 0 }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 1,
            background:
              "linear-gradient(135deg, rgba(10,18,30,0.82) 0%, rgba(10,18,30,0.65) 60%, rgba(10,18,30,0.55) 100%)",
          }}
        />

        <div
          className="wp-section relative mx-auto flex w-full max-w-content grow flex-col justify-center"
          style={{ paddingBlock: "clamp(5rem, 10vw, 8rem)", zIndex: 3 }}
        >
          <div style={{ maxWidth: "44rem" }}>
            <span className="section-label-dash" style={{ color: "var(--gold)" }}>
              Next.js · React · TypeScript
            </span>
            <h1
              id="hero-heading"
              style={{
                fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
                fontSize: "clamp(2.1rem, 5.5vw, 3.75rem)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                color: "var(--white)",
                marginTop: "0.5rem",
              }}
            >
              Strony i aplikacje, które{" "}
              <span style={{ color: "var(--gold)" }}>sprzedają i skalują się w mgnieniu oka</span>
            </h1>
            <p
              style={{
                fontSize: "clamp(1rem, 2vw, 1.2rem)",
                color: "rgba(255,255,255,0.82)",
                marginTop: "1.25rem",
                lineHeight: 1.7,
                maxWidth: "36rem",
              }}
            >
              {SITE_NAME} — od landing page i serwisów firmowych po sklepy i panele SaaS. Jeden zespół: UX, frontend, backend i
              wdrożenie.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.875rem", marginTop: "2.5rem" }}>
              <Link href={withLocale(locale, "/kontakt")} className="wp-btn-primary">
                Bezpłatna konsultacja
                <ArrowRight size={16} aria-hidden />
              </Link>
              <Link href={withLocale(locale, "/blog")} className="wp-btn-outline">
                Blog
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="geo-about" className="geo-speakable section-light" aria-labelledby="about-heading" style={{ paddingBlock: "clamp(3rem, 6vw, 5rem)" }}>
        <div className="wp-section mx-auto max-w-content">
          <div
            className="relative overflow-hidden rounded-[var(--radius-2xl)] border border-white/10 bg-[var(--navy)] p-6 text-white shadow-[var(--shadow-xl)] sm:p-8 lg:p-10"
            style={{
              background:
                "radial-gradient(circle at 14% 14%, rgba(240,165,0,0.24), transparent 28%), linear-gradient(135deg, #07111d 0%, var(--navy) 58%, #13283a 100%)",
            }}
          >
            <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-full bg-[var(--gold)]/15 blur-3xl" aria-hidden />

            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(22rem,0.95fr)] lg:items-start">
              <div className="relative z-10">
                <span className="section-label-dash" style={{ color: "var(--gold)" }}>
                  O zespole
                </span>
                <h2
                  id="about-heading"
                  className="mt-4 max-w-2xl text-[clamp(2rem,4.8vw,3.4rem)] font-extrabold leading-[1.03] text-white"
                  style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
                >
                  Technologia, która nie kończy się na ładnym ekranie.
                </h2>
                <p className="mt-5 max-w-2xl text-[0.98rem] leading-relaxed text-white/72 sm:text-base">
                  WILK DEVELOPMENT projektuje i wdraża strony, sklepy oraz aplikacje webowe z myślą o dalszym rozwoju:
                  szybkim ładowaniu, sensownym CMS, integracjach i jednym kontakcie technicznym po stronie projektu.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href={withLocale(locale, "/o-nas")}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-5 py-3 text-sm font-extrabold text-[var(--navy)] shadow-[var(--shadow-gold)] transition hover:bg-[var(--gold-hover)]"
                  >
                    Poznaj nas <ArrowRight size={16} aria-hidden />
                  </Link>
                  <Link
                    href={withLocale(locale, "/case-studies")}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-extrabold text-white transition hover:border-[var(--gold)] hover:text-[var(--gold)]"
                  >
                    Zobacz realizacje
                  </Link>
                </div>
              </div>

              <div className="relative z-10 grid gap-3 sm:grid-cols-2">
                {[
                  { icon: TrendingUp, value: `${GEO_STATS.completedProjects}`, label: "wdrożeń i iteracji" },
                  { icon: Calendar, value: `${GEO_STATS.yearsOnMarket}+`, label: "lat przy webie" },
                  { icon: Users, value: "1", label: "stały kontakt projektowy" },
                  {
                    icon: Timer,
                    value: `${GEO_STATS.basicProjectWeeksRange} tyg.`,
                    label: `średni start projektu + ${GEO_STATS.technicalDiscussionsWeeks} tyg. rozmów technicznych`,
                  },
                ].map(({ icon: Icon, value, label }) => (
                  <div key={label} className="rounded-2xl border border-white/12 bg-white/[0.08] p-5 backdrop-blur transition hover:border-[var(--gold)] hover:bg-white/[0.11]">
                    <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--gold)] text-[var(--navy)]">
                      <Icon size={19} aria-hidden />
                    </span>
                    <strong className="block text-3xl font-extrabold leading-none text-white" style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}>
                      {value}
                    </strong>
                    <span className="mt-2 block text-sm leading-snug text-white/68">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10 mt-8 grid gap-3 border-t border-white/10 pt-6 md:grid-cols-3">
              {[
                { icon: Layers, title: "Autorski CMS", body: "Treści i sekcje bez nadmiaru wtyczek, z kontrolą nad kodem i wdrożeniem." },
                { icon: ShieldCheck, title: "Stabilne utrzymanie", body: "Stack, monitoring i aktualizacje dobrane pod realne ryzyko biznesowe." },
                { icon: CheckCircle2, title: "Proces bez chaosu", body: "Brief, staging, sprinty i decyzje techniczne wyjaśnione prostym językiem." },
              ].map(({ icon: Icon, title, body }) => (
                <div key={title} className="rounded-2xl bg-white/[0.06] p-5">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--gold)]/40 text-[var(--gold)]">
                      <Icon size={18} aria-hidden />
                    </span>
                    <h3 className="text-base font-extrabold text-white" style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}>
                      {title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="cennik-stron-www"
        className="section-light"
        aria-labelledby="home-pricing-heading"
        style={{ paddingBlock: "var(--section-py)" }}
      >
        <div className="wp-section mx-auto max-w-content">
          <CennikSubnav active="www" locale={locale} />

          <header className="mx-auto max-w-3xl text-center" style={{ marginTop: "1.5rem" }}>
            <span className="section-label-dash" style={{ justifyContent: "center" }}>
              Witryna informacyjna
            </span>
            <h2
              id="home-pricing-heading"
              style={{
                marginTop: "0.5rem",
                fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
                fontSize: "clamp(1.65rem, 4vw, 2.35rem)",
                fontWeight: 800,
                color: "var(--charcoal)",
                lineHeight: 1.2,
              }}
            >
              Strony internetowe Rzeszów — <span style={{ color: "var(--gold)" }}>cennik</span>
            </h2>
            <p style={{ marginTop: "1rem", color: "var(--slate)", lineHeight: 1.75 }}>
              Jaki jest koszt stworzenia strony internetowej w Rzeszowie? Poniżej przykładowe pakiety dla typowej witryny
              firmowej — ceny orientacyjne; ostateczna wycena po krótkim briefie. Obsługujemy firmy z Rzeszowa, całego
              Podkarpacia i zdalnie w całej Polsce.
            </p>
          </header>

          <div style={{ marginTop: "2.75rem" }}>
            <RzeszowCennikClient />
          </div>

          <ItSupportPricingSection />

          <p
            style={{
              marginTop: "2.5rem",
              textAlign: "center",
              fontSize: "0.875rem",
              color: "var(--slate)",
              lineHeight: 1.65,
            }}
          >
            Sklep internetowy — osobna{" "}
            <Link href={withLocale(locale, "/cennik/sklep")} className="font-semibold text-[var(--gold)] hover:underline">
              tabela pakietów sklepu
            </Link>
            .{" "}
            <a href="#support-it-dla-firm" className="font-semibold text-[var(--gold)] hover:underline">
              Support IT dla firm
            </a>{" "}
            — pakiety abonamentowe powyżej. Aplikacje SaaS i integracje — zobacz{" "}
            <Link href={withLocale(locale, "/#ceny-i-pakiety")} className="font-semibold text-[var(--gold)] hover:underline">
              {ui.nav.pricingAnchor}
            </Link>{" "}
            na stronie głównej lub{" "}
            <Link
              href={withLocale(locale, "/kontakt")}
              className="inline-flex items-center gap-1 font-semibold text-[var(--gold)] hover:underline"
            >
              napisz do nas <ArrowRight size={14} aria-hidden />
            </Link>
            .
          </p>
        </div>
      </section>

      <section
        className="portfolio-showcase-section"
        aria-labelledby="projects-heading"
        style={{ paddingBlock: "var(--section-py)" }}
      >
        <div className="wp-section mx-auto max-w-content">
          <PortfolioGallery projects={PROJECTS} />
        </div>
      </section>

      <section
        className="section-white"
        aria-labelledby="why-heading"
        style={{ paddingBlock: "var(--section-py)" }}
      >
        <div className="wp-section mx-auto max-w-content">
          <div style={{ textAlign: "center", maxWidth: "40rem", margin: "0 auto" }}>
            <span className="section-label-dash" style={{ justifyContent: "center" }}>
              Co budujemy
            </span>
            <h2 id="why-heading" style={{ marginTop: "0.5rem" }}>
              Technologia w służbie biznesu
            </h2>
          </div>
          <ul
            style={{
              marginTop: "3rem",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 19rem), 1fr))",
              gap: "1.5rem",
              listStyle: "none",
            }}
          >
            {[
              {
                icon: Globe,
                title: "Strony firmowe",
                desc: "Serwisy marketingowe, landing page i witryny wielojęzyczne z CMS lub headless.",
                img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80&auto=format&fit=crop",
              },
              {
                icon: ShoppingCart,
                title: "Sklepy online",
                desc: "Katalog, koszyk, płatności, integracje kurierskie i panel zamówień.",
                img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80&auto=format&fit=crop",
              },
              {
                icon: Cpu,
                title: "Aplikacje webowe",
                desc: "Panele B2B, MVP produktów, logowanie, role i integracje API.",
                img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80&auto=format&fit=crop",
              },
              {
                icon: Code2,
                title: "Frontend & design system",
                desc: "Spójne komponenty, dostępność, animacje i wydajność Core Web Vitals.",
                img: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=600&q=80&auto=format&fit=crop",
              },
              {
                icon: Server,
                title: "Wdrożenia i DevOps",
                desc: "Hosting, CI/CD, środowiska staging/prod i monitoring.",
                img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80&auto=format&fit=crop",
              },
              {
                icon: LineChart,
                title: "Analityka i SEO tech",
                desc: "Śledzenie konwersji, schema.org, sitemap i audyty wydajności.",
                img: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=600&q=80&auto=format&fit=crop",
              },
              {
                icon: Palette,
                title: "Projekt UI/UX",
                desc: "Architektura informacji, prototypy, design system i przygotowanie widoków pod wdrożenie.",
                img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80&auto=format&fit=crop",
              },
              {
                icon: Building2,
                title: "Modernizacja przedsiębiorstwa",
                desc: "Audyt systemów, refaktor i migracje, integracje oraz uporządkowanie procesów cyfrowych.",
                img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80&auto=format&fit=crop",
              },
            ].map(({ icon: Icon, title, desc, img }) => (
              <li key={title}>
                <div className="spc">
                  <div className="spc-photo">
                    <Image
                      src={img}
                      alt={title}
                      fill
                      loading="lazy"
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="spc-body">
                    <span className="spc-icon">
                      <Icon size={18} aria-hidden />
                    </span>
                    <div>
                      <p
                        style={{
                          fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
                          fontWeight: 700,
                          fontSize: "0.9375rem",
                          color: "var(--charcoal)",
                        }}
                      >
                        {title}
                      </p>
                      <p style={{ marginTop: "0.3rem", fontSize: "0.8125rem", color: "var(--slate)", lineHeight: 1.6 }}>
                        {desc}
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SektoryKlientowSection locale={locale} />

      <ProblemyKlientowSection locale={locale} />

      <section
        className="section-light"
        aria-labelledby="offer-heading"
        style={{ paddingBlock: "var(--section-py)" }}
      >
        <div className="wp-section mx-auto max-w-content">
          <div style={{ textAlign: "center", maxWidth: "40rem", margin: "0 auto" }}>
            <span className="section-label">Oferta</span>
            <h2 id="offer-heading" style={{ marginTop: "0.5rem" }}>
              Co robimy <span style={{ color: "var(--gold)" }}>najlepiej?</span>
            </h2>
          </div>
          <div style={{ marginTop: "3rem", display: "grid", gap: "1.75rem" }} className="md:grid-cols-2">
            <article id="geo-offer-www" className="geo-speakable service-card">
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <span className="icon-badge">
                  <Globe size={22} aria-hidden />
                </span>
                <div>
                  <p
                    style={{
                      fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
                      fontSize: "clamp(1.05rem, 2vw, 1.2rem)",
                      fontWeight: 700,
                      color: "var(--charcoal)",
                    }}
                  >
                    {offer.stronyWWW.title}
                  </p>
                  <p style={{ fontSize: "0.8125rem", color: "var(--gold)", fontWeight: 600, marginTop: "0.15rem" }}>
                    {offer.stronyWWW.subtitle}
                  </p>
                </div>
              </div>

              <p style={{ marginTop: "1.25rem", fontSize: "0.9375rem", color: "var(--charcoal-soft)", lineHeight: 1.72 }}>
                {OFFER_PSR.stronyWWW.result}
              </p>

              <ul style={{ marginTop: "1.25rem", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                {offer.stronyWWW.highlights.map((h) => (
                  <li
                    key={h}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      fontSize: "0.875rem",
                      color: "var(--charcoal-soft)",
                    }}
                  >
                    <CheckCircle2 size={14} style={{ color: "var(--gold)", flexShrink: 0 }} aria-hidden />
                    {h}
                  </li>
                ))}
              </ul>

              <div style={{ marginTop: "1.5rem", display: "flex", flexWrap: "wrap", gap: "0.625rem" }}>
                <Link href={withLocale(locale, "/kontakt")} className="wp-btn-primary" style={{ fontSize: "0.875rem" }}>
                  Umów konsultację <ArrowRight size={14} aria-hidden />
                </Link>
                <Link
                  href={withLocale(locale, "/uslugi")}
                  style={{ fontSize: "0.8125rem", color: "var(--gold)", fontWeight: 600, alignSelf: "center" }}
                  className="hover:underline"
                >
                  Pełna lista usług →
                </Link>
              </div>
            </article>

            <article id="geo-offer-support" className="geo-speakable service-card">
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <span className="icon-badge">
                  <Layers size={22} aria-hidden />
                </span>
                <div>
                  <p
                    style={{
                      fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
                      fontSize: "clamp(1.05rem, 2vw, 1.2rem)",
                      fontWeight: 700,
                      color: "var(--charcoal)",
                    }}
                  >
                    {offer.utrzymanie.title}
                  </p>
                  <p style={{ fontSize: "0.8125rem", color: "var(--gold)", fontWeight: 600, marginTop: "0.15rem" }}>
                    {offer.utrzymanie.subtitle}
                  </p>
                </div>
              </div>

              <p style={{ marginTop: "1.25rem", fontSize: "0.9375rem", color: "var(--charcoal-soft)", lineHeight: 1.72 }}>
                {OFFER_PSR.utrzymanie.result}
              </p>

              <ul style={{ marginTop: "1.25rem", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                {offer.utrzymanie.highlights.map((h) => (
                  <li
                    key={h}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      fontSize: "0.875rem",
                      color: "var(--charcoal-soft)",
                    }}
                  >
                    <CheckCircle2 size={14} style={{ color: "var(--gold)", flexShrink: 0 }} aria-hidden />
                    {h}
                  </li>
                ))}
              </ul>

              <div style={{ marginTop: "1.5rem", display: "flex", flexWrap: "wrap", gap: "0.625rem" }}>
                <Link href={withLocale(locale, "/kontakt")} className="wp-btn-primary" style={{ fontSize: "0.875rem" }}>
                  Zapytaj o SLA <ArrowRight size={14} aria-hidden />
                </Link>
                <Link
                  href={withLocale(locale, "/o-nas")}
                  style={{ fontSize: "0.8125rem", color: "var(--gold)", fontWeight: 600, alignSelf: "center" }}
                  className="hover:underline"
                >
                  Jak pracujemy →
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section aria-labelledby="process-heading" className="split-dg md:grid-cols-2">
        <div className="split-dg-dark">
          <Image
            src="https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=900&q=75&auto=format&fit=crop"
            alt=""
            fill
            loading="lazy"
            className="object-cover"
            sizes="50vw"
            aria-hidden
            style={{ zIndex: 0, opacity: 0.25 }}
          />
          <div style={{ position: "relative", zIndex: 1 }}>
            <span className="section-label-dash">Jakość i bezpieczeństwo</span>
            <h2
              id="process-heading"
              style={{
                marginTop: "0.75rem",
                color: "var(--white)",
                fontSize: "clamp(1.6rem, 3vw, 2.25rem)",
              }}
            >
              Kod, który da się utrzymać
            </h2>
            <p style={{ fontSize: "0.9375rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.75 }}>
              Testujemy krytyczne ścieżki, dokumentujemy deploy i dbamy o aktualizacje zależności. Twoja strona lub aplikacja
              nie kończy życia w dniu launchu.
            </p>
            <Link
              href={withLocale(locale, "/blog")}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                background: "var(--gold)",
                color: "var(--navy)",
                fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
                fontWeight: 700,
                fontSize: "0.875rem",
                padding: "0.75rem 1.5rem",
                letterSpacing: "0.02em",
                transition: "opacity var(--transition)",
                marginTop: "0.5rem",
              }}
              className="hover:opacity-85"
            >
              Czytaj na blogu <ArrowRight size={14} aria-hidden />
            </Link>
          </div>
        </div>

        <div className="split-dg-yellow">
          <h2
            style={{
              color: "var(--navy)",
              fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
              lineHeight: 1.25,
            }}
          >
            Dlaczego firmy wybierają {SITE_NAME}
          </h2>
          <p style={{ fontSize: "0.9375rem", color: "rgba(10,18,30,0.72)", lineHeight: 1.72 }}>
            Pracujemy w krótkich iteracjach z podglądem na stagingu. Masz wgląd w repozytorium, backlog i postęp — bez
            „czarnej skrzynki”.
          </p>
          <ul style={{ display: "flex", flexDirection: "column", gap: "1rem", listStyle: "none" }}>
            {[
              { icon: ShieldCheck, text: "Checklisty SEO, performance i bezpieczeństwa" },
              { icon: Calendar, text: "Harmonogram i zakres zamknięty w dokumentacji" },
              { icon: Briefcase, text: "Gotowość na integracje: CRM, płatności, mailing" },
              { icon: Star, text: "UI spójny z Twoją marką — nie szablon „kopiuj-wklej”" },
            ].map(({ icon: Icon, text }) => (
              <li key={text} style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "1.75rem",
                    height: "1.75rem",
                    borderRadius: "var(--radius-full)",
                    background: "var(--navy)",
                    color: "var(--gold)",
                    flexShrink: 0,
                  }}
                >
                  <Icon size={13} aria-hidden />
                </span>
                <span
                  style={{
                    fontSize: "0.9375rem",
                    fontWeight: 600,
                    color: "var(--navy)",
                    fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
                  }}
                >
                  {text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="section-warm"
        aria-labelledby="uslugi-heading"
        style={{ paddingBlock: "var(--section-py)" }}
      >
        <div className="wp-section mx-auto max-w-content" style={{ textAlign: "center" }}>
          <span className="section-label">Usługi</span>
          <h2 id="uslugi-heading" style={{ marginTop: "0.5rem" }}>
            Pełny <span style={{ color: "var(--gold)" }}>stack</span> pod jednym dachem
          </h2>
          <p style={{ marginTop: "0.875rem", color: "var(--slate)", maxWidth: "36rem", margin: "0.875rem auto 0" }}>
            Od UX po hosting — wybieramy narzędzia pod Twój etap: MVP, skalowanie sprzedaży lub migrację z legacy.
          </p>
          <div style={{ marginTop: "2rem", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.5rem" }}>
            {USLUGI.map((nazwa) => (
              <span key={nazwa} className="wp-tag">
                {nazwa}
              </span>
            ))}
          </div>
          <div style={{ marginTop: "2rem" }}>
            <Link href={withLocale(locale, "/uslugi")} className="wp-btn-primary">
              Zobacz listę usług <ArrowRight size={15} aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <section
        className="section-light"
        aria-labelledby="tech-stack-heading"
        style={{ paddingBlock: "var(--section-py)" }}
      >
        <div className="wp-section mx-auto max-w-content">
          <TechIntegrationsGrid headingId="tech-stack-heading" />
        </div>
      </section>

      <PricingPackagesSection locale={locale} sectionId="ceny-i-pakiety" />

      <section className="section-white" aria-labelledby="faq-heading" style={{ paddingBlock: "var(--section-py)" }}>
        <div className="wp-section mx-auto" style={{ maxWidth: "54rem" }}>
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <span className="section-label">FAQ</span>
            <h2
              id="faq-heading"
              style={{
                marginTop: "0.5rem",
                fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
                fontWeight: 800,
                fontSize: "clamp(1.35rem, 3vw, 1.85rem)",
                color: "var(--charcoal)",
                lineHeight: 1.25,
              }}
            >
              FAQ —{" "}
              <span
                style={{
                  borderBottom: "3px solid var(--gold)",
                  paddingBottom: "0.12em",
                }}
              >
                strony internetowe
              </span>{" "}
              Rzeszów
            </h2>
            <p style={{ marginTop: "0.75rem", color: "var(--slate)", maxWidth: "36rem", marginInline: "auto" }}>
              Odpowiedzi dla firm z Rzeszowa i całego Podkarpacia — pracujemy też zdalnie w całej Polsce.
            </p>
          </div>
          <GeoFaq items={FAQ_ITEMS} />
        </div>
      </section>

      <section className="section-dark" aria-labelledby="contact-heading" style={{ paddingBlock: "var(--section-py)" }}>
        <div className="wp-section mx-auto max-w-content">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span className="section-label-dash" style={{ justifyContent: "center", color: "var(--gold)" }}>
              Kontakt
            </span>
            <h2
              id="contact-heading"
              style={{
                marginTop: "0.5rem",
                color: "var(--white)",
                fontSize: "clamp(1.6rem, 3.5vw, 2.5rem)",
              }}
            >
              Odpowiedź w 24&nbsp;h
            </h2>
            <p
              style={{
                marginTop: "1rem",
                color: "rgba(255,255,255,0.6)",
                maxWidth: "38rem",
                margin: "1rem auto 0",
                lineHeight: 1.7,
              }}
            >
              Krótki brief wystarczy, żeby wstępnie oszacować zakres i termin. Zadzwoń, napisz lub przejdź do formularza.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gap: "1.5rem",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))",
            }}
          >
            <a
              href={`tel:${CONTACT_SNIPPET.phone.replace(/\s/g, "")}`}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                padding: "2.5rem 2rem",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                transition: "border-color var(--transition), background var(--transition)",
                textDecoration: "none",
                gap: "1rem",
              }}
              className="group hover:border-gold hover:bg-gold/10"
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "3.5rem",
                  height: "3.5rem",
                  borderRadius: "var(--radius-full)",
                  background: "var(--gold)",
                  color: "var(--navy)",
                }}
              >
                <Phone size={20} aria-hidden />
              </span>
              <div>
                <p
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.45)",
                    marginBottom: "0.4rem",
                  }}
                >
                  Telefon
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
                    fontWeight: 800,
                    fontSize: "clamp(1.1rem, 2vw, 1.35rem)",
                    color: "var(--white)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {CONTACT_SNIPPET.phone}
                </p>
                <p style={{ fontSize: "0.8125rem", color: "rgba(255,255,255,0.45)", marginTop: "0.3rem" }}>
                  Pon–Pt 9:00–17:00
                </p>
              </div>
            </a>

            <a
              href={`mailto:${CONTACT_SNIPPET.email}`}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                padding: "2.5rem 2rem",
                background: "var(--gold)",
                border: "1px solid var(--gold)",
                transition: "opacity var(--transition)",
                textDecoration: "none",
                gap: "1rem",
              }}
              className="hover:opacity-90"
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "3.5rem",
                  height: "3.5rem",
                  borderRadius: "var(--radius-full)",
                  background: "var(--navy)",
                  color: "var(--gold)",
                }}
              >
                <Mail size={20} aria-hidden />
              </span>
              <div>
                <p
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "rgba(10,18,30,0.6)",
                    marginBottom: "0.4rem",
                  }}
                >
                  E-mail
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
                    fontWeight: 800,
                    fontSize: "clamp(0.95rem, 1.5vw, 1.1rem)",
                    color: "var(--navy)",
                    letterSpacing: "-0.01em",
                    wordBreak: "break-all",
                  }}
                >
                  {CONTACT_SNIPPET.email}
                </p>
                <p style={{ fontSize: "0.8125rem", color: "rgba(10,18,30,0.55)", marginTop: "0.3rem" }}>
                  Odpowiedź w 24h roboczych
                </p>
              </div>
            </a>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                padding: "2.5rem 2rem",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                gap: "1rem",
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "3.5rem",
                  height: "3.5rem",
                  borderRadius: "var(--radius-full)",
                  background: "var(--gold)",
                  color: "var(--navy)",
                }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
              </span>
              <div>
                <p
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.45)",
                    marginBottom: "0.4rem",
                  }}
                >
                  Zasięg
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
                    fontWeight: 800,
                    fontSize: "clamp(1.1rem, 2vw, 1.35rem)",
                    color: "var(--white)",
                  }}
                >
                  Cała Polska
                </p>
                <p style={{ fontSize: "0.8125rem", color: "rgba(255,255,255,0.45)", marginTop: "0.3rem" }}>
                  {CONTACT_SNIPPET.address}
                </p>
              </div>
            </div>
          </div>

          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <Link href={withLocale(locale, "/kontakt")} className="wp-btn-primary" style={{ fontSize: "1rem", padding: "0.9rem 2.5rem" }}>
              Formularz kontaktowy <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
