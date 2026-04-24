import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Car,
  Cog,
  GraduationCap,
  Heart,
  Plane,
  RadioTower,
  Scale,
  ShoppingCart,
  Stethoscope,
  Truck,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { SEKTORY_KLIENT, SEKTORY_KLIENT_SECTION, type SectorIconName } from "~/data/sektory-klientow";
import type { AppLocale } from "~/i18n/config";
import { withLocale } from "~/lib/locale-path";

const ICONS: Record<SectorIconName, LucideIcon> = {
  ShoppingCart,
  GraduationCap,
  Zap,
  Heart,
  RadioTower,
  Truck,
  Car,
  Building2,
  Scale,
  Cog,
  Plane,
  Stethoscope,
};

const PURPLE = "#7c5cdb";
const PURPLE_SOFT = "#a78bfa";

type Props = { locale: AppLocale };

export function SektoryKlientowSection({ locale }: Props) {
  const ctaHref = withLocale(locale, "/kontakt#formularz-kontaktowy");

  return (
    <section
      className="sektory-klientow-section"
      aria-labelledby="sektory-klientow-heading"
      style={{
        background: "#000000",
        paddingBlock: "clamp(3.5rem, 8vw, 6rem)",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div className="wp-section mx-auto max-w-content px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span
            className="inline-block rounded-full px-4 py-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.14em]"
            style={{
              background: "rgba(124, 92, 219, 0.22)",
              color: PURPLE_SOFT,
              fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
            }}
          >
            {SEKTORY_KLIENT_SECTION.eyebrow}
          </span>
          <h2
            id="sektory-klientow-heading"
            className="mt-5 text-[clamp(1.65rem,4.2vw,2.65rem)] font-extrabold leading-tight tracking-tight text-white"
            style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
          >
            {SEKTORY_KLIENT_SECTION.titleBefore}
            <span style={{ color: PURPLE_SOFT }}>{SEKTORY_KLIENT_SECTION.titleAccent}</span>
          </h2>
          <p className="mt-4 text-[0.9375rem] leading-relaxed text-slate-400 sm:text-base">{SEKTORY_KLIENT_SECTION.intro}</p>
        </div>

        <ul className="mt-14 grid list-none grid-cols-1 gap-x-10 gap-y-0 p-0 md:grid-cols-2 lg:grid-cols-3">
          {SEKTORY_KLIENT.map((sector) => {
            const Icon = ICONS[sector.icon];
            return (
              <li
                key={sector.id}
                className="sektor-card group border-b border-white/[0.08] pb-10 pt-2 md:min-h-[14rem] lg:min-h-[15.5rem]"
              >
                <div className="relative mb-5 inline-flex" style={{ marginLeft: "0.35rem", marginTop: "0.35rem" }}>
                  <span
                    className="absolute -left-2 -top-2 h-11 w-11 rounded-sm transition-transform duration-300 group-hover:scale-105"
                    style={{ background: PURPLE }}
                    aria-hidden
                  />
                  <span
                    className="relative z-[1] flex h-12 w-12 items-center justify-center text-white"
                    aria-hidden
                  >
                    <Icon size={26} strokeWidth={1.35} />
                  </span>
                </div>
                <h3
                  className="text-lg font-bold text-white sm:text-xl"
                  style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
                >
                  {sector.title}
                </h3>
                <p className="mt-2.5 text-[0.875rem] leading-relaxed text-slate-300 sm:text-[0.9375rem]">{sector.description}</p>
                <Link
                  href={ctaHref}
                  className="mt-5 inline-flex w-full items-center justify-between gap-3 text-sm font-semibold text-white/90 underline decoration-white/25 underline-offset-4 transition hover:decoration-[var(--gold)] hover:text-white"
                  style={{ textDecorationThickness: "1px" }}
                >
                  <span>{SEKTORY_KLIENT_SECTION.ctaLabel}</span>
                  <ArrowRight
                    size={18}
                    className="shrink-0 text-white/70 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[var(--gold)]"
                    aria-hidden
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <p className="mt-10 text-center text-sm text-slate-500">
          Masz inną branżę?{" "}
          <Link href={ctaHref} className="font-semibold text-[var(--gold)] underline decoration-[var(--gold)]/40 underline-offset-2 hover:opacity-90">
            Napisz — dobierzemy architekturę
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
