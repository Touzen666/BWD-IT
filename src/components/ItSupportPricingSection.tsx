"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, Phone, X } from "lucide-react";
import { CONTACT_SNIPPET } from "~/data/content";
import { IT_SUPPORT_PRICING, type ItSupportBilling } from "~/data/it-support-pricing";
import { useLocale } from "~/components/LocaleProvider";
import { withLocale } from "~/lib/locale-path";

function formatAmountPl(n: number) {
  return new Intl.NumberFormat("pl-PL", { maximumFractionDigits: 0, minimumFractionDigits: 0 }).format(n);
}

function PlanPrice({ amount, hint }: { amount: number; hint: string }) {
  return (
    <div className="my-5 border-t border-[var(--border)] pt-5">
      <p className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0">
        <span className="text-[0.9375rem] font-semibold text-[var(--slate)]">od</span>
        <span
          className="text-[1.85rem] font-extrabold leading-none tracking-tight text-[var(--navy)] sm:text-[2.1rem]"
          style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
        >
          {formatAmountPl(amount)}
        </span>
        <span className="text-[0.9375rem] font-bold text-[var(--charcoal-soft)]">PLN</span>
      </p>
      <p className="mt-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--slate)]">{hint}</p>
    </div>
  );
}

export function ItSupportPricingSection() {
  const locale = useLocale();
  const [billing, setBilling] = useState<ItSupportBilling>("yearly");
  const p = IT_SUPPORT_PRICING;
  const telHref = `tel:${CONTACT_SNIPPET.phone.replace(/\s/g, "")}`;

  const scrollerRef = useRef<HTMLDivElement>(null);
  const [dotIndex, setDotIndex] = useState(0);

  const onScrollSnap = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    if (el.clientWidth >= 640) return;
    const first = el.querySelector("article");
    const step = first ? first.getBoundingClientRect().width + 24 : el.clientWidth * 0.9;
    const idx = Math.min(p.plans.length - 1, Math.max(0, Math.round(el.scrollLeft / Math.max(1, step))));
    setDotIndex(idx);
  }, [p.plans.length]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    onScrollSnap();
    el.addEventListener("scroll", onScrollSnap, { passive: true });
    return () => el.removeEventListener("scroll", onScrollSnap);
  }, [onScrollSnap]);

  return (
    <section
      id="support-it-dla-firm"
      className="scroll-mt-[5.5rem]"
      aria-labelledby="it-support-pricing-heading"
      style={{ paddingBlock: "clamp(2.5rem, 5vw, 4rem)" }}
    >
      <div className="mx-auto max-w-content px-[var(--section-px)]">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-center text-sm font-semibold leading-relaxed text-[var(--gold)] sm:text-[0.9375rem]">{p.eyebrow}</p>
          <h2
            id="it-support-pricing-heading"
            className="mt-3 text-[clamp(1.5rem,4vw,2.25rem)] font-extrabold text-[var(--charcoal)]"
            style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
          >
            {p.title}
          </h2>
          <p className="mt-4 text-[0.9375rem] leading-relaxed text-[var(--slate)] sm:text-base">{p.intro}</p>
          <div className="mt-7 rounded-2xl border border-[var(--border)] bg-[var(--white)] p-5 text-left shadow-[var(--shadow-sm)] sm:p-6">
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-start">
              <div>
                <h3
                  className="text-lg font-extrabold text-[var(--navy)]"
                  style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
                >
                  {p.explanationTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--charcoal-soft)] sm:text-[0.9375rem]">
                  {p.explanation}
                </p>
              </div>
              <div className="rounded-xl bg-[var(--offwhite-warm)] p-4">
                <h4
                  className="text-sm font-extrabold uppercase tracking-[0.12em] text-[var(--navy)]"
                  style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
                >
                  {p.paidForTitle}
                </h4>
                <ul className="mt-3 grid gap-2">
                  {p.paidFor.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm leading-snug text-[var(--charcoal-soft)]">
                      <Check className="mt-0.5 shrink-0 text-emerald-600" size={17} strokeWidth={2.5} aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div
            className="mx-auto mt-8 inline-flex rounded-full border border-[var(--border)] bg-[var(--white)] p-1 shadow-sm"
            role="group"
            aria-label="Okres rozliczenia"
          >
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition sm:px-6 sm:text-[0.9375rem] ${
                billing === "monthly"
                  ? "bg-[var(--navy)] text-white shadow-sm"
                  : "text-[var(--charcoal-soft)] hover:bg-[var(--offwhite-warm)]"
              }`}
            >
              {p.monthlyLabel}
            </button>
            <button
              type="button"
              onClick={() => setBilling("yearly")}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition sm:px-6 sm:text-[0.9375rem] ${
                billing === "yearly"
                  ? "bg-[var(--navy)] text-white shadow-sm"
                  : "text-[var(--charcoal-soft)] hover:bg-[var(--offwhite-warm)]"
              }`}
            >
              {p.yearlyLabel}
            </button>
          </div>
        </header>

        <div
          ref={scrollerRef}
          className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-3 lg:gap-8"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          {p.plans.map((plan) => (
            <article
              key={plan.id}
              className="flex w-[min(100%,22rem)] shrink-0 snap-center flex-col rounded-2xl border border-[var(--border)] bg-[var(--white)] p-6 shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-md)] sm:w-auto sm:min-w-0 sm:snap-normal sm:p-7"
            >
              <h3
                className="text-2xl font-light tracking-tight text-[var(--charcoal)] sm:text-[1.65rem]"
                style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
              >
                {plan.name}
              </h3>
              <p className="mt-1 text-sm leading-snug text-[var(--slate)]">{plan.subtitle}</p>
              <PlanPrice amount={billing === "monthly" ? plan.priceMonthlyFrom : plan.priceYearlyFrom} hint={billing === "monthly" ? p.priceHintMonthly : p.priceHintYearly} />
              <div className="border-t border-[var(--border)] pt-5">
                <ul className="flex flex-1 flex-col gap-3">
                  {plan.features.map((f) => (
                    <li key={f.text} className="flex items-start gap-2.5 text-sm leading-snug text-[var(--charcoal-soft)]">
                      <span className="mt-0.5 shrink-0" aria-hidden>
                        {f.included ? (
                          <Check className="text-emerald-600" size={20} strokeWidth={2.5} />
                        ) : (
                          <X className="text-rose-500/80" size={20} strokeWidth={2} />
                        )}
                      </span>
                      <span>{f.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 flex flex-col gap-2">
                <a href={telHref} className="wp-btn-primary inline-flex w-full items-center justify-center gap-2">
                  <Phone size={18} aria-hidden />
                  {p.ctaCall}
                </a>
                <p className="text-center text-xs text-[var(--slate)]">
                  {p.ctaContactSuffix}{" "}
                  <Link href={withLocale(locale, "/kontakt#formularz-kontaktowy")} className="font-bold text-[var(--gold)] hover:underline">
                    {p.ctaContact}
                  </Link>
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-4 flex justify-center gap-2 sm:hidden" aria-hidden="true">
          {p.plans.map((_, i) => (
            <span
              key={i}
              className="h-2 w-2 rounded-full transition-colors"
              style={{
                background: i === dotIndex ? "var(--gold)" : "rgba(15,31,46,0.2)",
                boxShadow: i === dotIndex ? "0 0 0 2px var(--white), 0 0 0 3px var(--gold)" : "none",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
