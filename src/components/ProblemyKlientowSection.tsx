import Link from "next/link";
import { PROBLEMY_KLIENT, PROBLEMY_KLIENT_SECTION } from "~/data/problemy-klientow";
import type { AppLocale } from "~/i18n/config";
import { withLocale } from "~/lib/locale-path";

const GOLD = "var(--gold)";
const GOLD_HEX = "#f0a500";
const GOLD_MUTED = "rgba(240, 165, 0, 0.22)";
const GOLD_SOFT = "#fcd34a";
const NAVY = "var(--navy)";

type Props = { locale: AppLocale };

function DashboardMock() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none" aria-hidden>
      <div
        className="absolute -inset-4 rounded-3xl opacity-70 blur-2xl"
        style={{ background: `radial-gradient(ellipse at center, rgba(240,165,0,0.35) 0%, transparent 65%)` }}
      />
      <div
        className="relative rounded-3xl bg-white p-5 shadow-2xl sm:p-6"
        style={{ boxShadow: `0 24px 48px -12px rgba(0,0,0,0.35), 0 0 0 1px rgba(0,0,0,0.04)` }}
      >
        <div className="mb-5 flex flex-wrap gap-2 border-b border-slate-100 pb-4">
          {["Kokpit", "Transakcje", "Faktury"].map((tab, i) => (
            <span
              key={tab}
              className="rounded-lg px-3 py-1.5 text-xs font-semibold sm:text-sm"
              style={{
                background: i === 0 ? GOLD_MUTED : "transparent",
                color: i === 0 ? GOLD_HEX : "#64748b",
              }}
            >
              {tab}
            </span>
          ))}
        </div>

        <p className="text-sm font-bold text-slate-800 sm:text-base">Twoja karta</p>
        <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-start">
          <div
            className="relative h-36 flex-1 overflow-hidden rounded-xl sm:h-40"
            style={{
              background: `linear-gradient(135deg, ${GOLD_HEX} 0%, #c77f00 42%, #0f1f2e 100%)`,
              boxShadow: `inset 0 0 40px rgba(255, 248, 225, 0.18)`,
            }}
          >
            <svg className="absolute inset-0 h-full w-full opacity-35" viewBox="0 0 200 120" preserveAspectRatio="none">
              <path d="M0,80 Q50,20 100,60 T200,40 L200,120 L0,120 Z" fill="white" />
            </svg>
            <div className="absolute bottom-3 right-3 rounded bg-white/20 px-2 py-0.5 text-[0.65rem] font-bold text-white">
              NFC
            </div>
          </div>
          <div className="grid shrink-0 grid-cols-2 gap-2 sm:w-36">
            {["Saldo", "Wpływ"].map((label) => (
              <div key={label} className="rounded-lg bg-slate-50 p-2 text-center">
                <p className="text-[0.65rem] font-semibold text-slate-500">{label}</p>
                <p className="text-xs font-bold text-slate-800">$128k</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 rounded-lg border border-slate-100 bg-slate-50/80 p-3">
          <p className="text-xs font-semibold text-slate-600">Twoje saldo</p>
          <p className="mt-0.5 font-mono text-lg font-bold text-slate-900">$128,320</p>
          <p className="mt-1 text-[0.65rem]" style={{ color: GOLD_HEX }}>
            ▲ 23.12% · USD · Aktywna
          </p>
        </div>

        <div className="relative mt-5 rounded-xl border border-slate-100 bg-white p-3">
          <p className="text-xs font-bold text-slate-700">Przepływ</p>
          <svg viewBox="0 0 280 90" className="mt-2 h-20 w-full" role="presentation">
            <defs>
              <linearGradient id="problemy-chart-fill-gold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={GOLD_HEX} stopOpacity="0.28" />
                <stop offset="100%" stopColor={GOLD_HEX} stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0,70 L40,55 L80,62 L120,25 L160,40 L200,30 L240,45 L280,20 L280,90 L0,90 Z"
              fill="url(#problemy-chart-fill-gold)"
            />
            <polyline
              points="0,70 40,55 80,62 120,25 160,40 200,30 240,45 280,20"
              fill="none"
              stroke={GOLD_HEX}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <rect x="108" y="8" width="44" height="22" rx="6" fill="#1e293b" />
            <text x="130" y="23" textAnchor="middle" fill="white" fontSize="10" fontWeight="700">
              $52K
            </text>
            <text x="46" y="86" textAnchor="middle" fill="#94a3b8" fontSize="9">
              Sty.
            </text>
            <text x="130" y="86" textAnchor="middle" fill="#94a3b8" fontSize="9">
              Lut.
            </text>
            <text x="214" y="86" textAnchor="middle" fill="#94a3b8" fontSize="9">
              Mar.
            </text>
          </svg>
        </div>

        <button
          type="button"
          tabIndex={-1}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold sm:w-auto sm:px-6"
          style={{ background: GOLD, color: NAVY }}
        >
          <span className="text-lg leading-none">+</span> Dodaj kartę
        </button>
      </div>

      <div
        className="absolute -right-1 top-1/3 z-[2] hidden translate-x-1/4 rounded-full px-4 py-3 text-center text-xs font-bold shadow-lg sm:block sm:text-sm"
        style={{
          background: GOLD,
          color: NAVY,
          boxShadow: `0 8px 24px rgba(240, 165, 0, 0.45)`,
          fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
        }}
      >
        Nasze
        <br />
        rozwiązanie
      </div>
    </div>
  );
}

export function ProblemyKlientowSection({ locale }: Props) {
  const ctaHref = withLocale(locale, "/case-studies");

  return (
    <section
      className="problemy-klientow-section"
      aria-labelledby="problemy-klientow-heading"
      style={{
        background: "#000000",
        paddingBlock: "clamp(3.5rem, 8vw, 6rem)",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div className="wp-section mx-auto max-w-content px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <span
              className="inline-block rounded-full px-4 py-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.14em]"
              style={{
                background: GOLD,
                color: NAVY,
                fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
              }}
            >
              {PROBLEMY_KLIENT_SECTION.eyebrow}
            </span>
            <h2
              id="problemy-klientow-heading"
              className="mt-5 text-[clamp(1.5rem,3.8vw,2.35rem)] font-extrabold leading-tight tracking-tight text-white"
              style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
            >
              {PROBLEMY_KLIENT_SECTION.titleBefore}
              <span style={{ color: GOLD_SOFT }}>{PROBLEMY_KLIENT_SECTION.titleAccent}</span>
              {PROBLEMY_KLIENT_SECTION.titleAfter}
            </h2>

            <ul className="mt-10 list-none space-y-8 p-0">
              {PROBLEMY_KLIENT.map((p) => (
                <li key={p.id}>
                  <h3
                    className="text-lg font-bold sm:text-xl"
                    style={{
                      fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
                      color: p.accentTitle ? GOLD_SOFT : "#ffffff",
                    }}
                  >
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-slate-400">{p.body}</p>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <Link
                href={ctaHref}
                className="inline-flex items-center justify-center rounded-full border-2 px-7 py-3 text-sm font-bold text-white transition hover:bg-white/5"
                style={{ borderColor: GOLD, color: "#fff" }}
              >
                {PROBLEMY_KLIENT_SECTION.ctaLabel}
              </Link>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <DashboardMock />
            <div
              className="mx-auto mt-5 max-w-[12rem] rounded-full px-4 py-2.5 text-center text-xs font-bold shadow-lg sm:hidden"
              style={{
                background: GOLD,
                color: NAVY,
                fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
                boxShadow: `0 8px 24px rgba(240, 165, 0, 0.4)`,
              }}
              aria-hidden
            >
              Nasze rozwiązanie
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
