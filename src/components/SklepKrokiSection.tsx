"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SKLEP_KROKI } from "~/data/sklep-kroki";
import { CONTACT_SNIPPET } from "~/data/content";
import { useLocale } from "~/components/LocaleProvider";
import { withLocale } from "~/lib/locale-path";

function StepBody({ stepId }: { stepId: string }) {
  const locale = useLocale();
  const tel = CONTACT_SNIPPET.phone.replace(/\s/g, "");

  switch (stepId) {
    case "01":
      return (
        <div className="sklep-kroki-body space-y-4 text-[0.9375rem] leading-relaxed text-[var(--charcoal-soft)]">
          <p>
            Masz produkty, które chcesz promować i sprzedawać w internecie. Przychodzisz do nas z potrzebą stworzenia sklepu
            internetowego.
          </p>
          <p>
            Kontaktujesz się z nami{" "}
            <a href={`tel:${tel}`} className="font-semibold text-[#5b4bb0] underline decoration-[#5b4bb0]/40 underline-offset-2 hover:text-[#4b8def]">
              telefonicznie ({CONTACT_SNIPPET.phone})
            </a>{" "}
            lub za pomocą{" "}
            <Link
              href={withLocale(locale, "/kontakt#formularz-kontaktowy")}
              className="font-semibold text-[#5b4bb0] underline decoration-[#5b4bb0]/40 underline-offset-2 hover:text-[#4b8def]"
            >
              prostego formularza kontaktowego
            </Link>
            — odpisujemy zwykle w ciągu jednego dnia roboczego.
          </p>
        </div>
      );
    case "02":
      return (
        <div className="sklep-kroki-body space-y-4 text-[0.9375rem] leading-relaxed text-[var(--charcoal-soft)]">
          <p>
            Na podstawie rozmowy wskazujemy rekomendowany pakiet (Standard / Biznes / Premium) albo przygotowujemy wycenę
            indywidualną, gdy integracje lub katalog wykraczają poza tabelę.
          </p>
          <p>
            Porównaj widełki i zakres w{" "}
            <a href="#tabela-pakietow-sklepu" className="font-semibold text-[#5b4bb0] underline decoration-[#5b4bb0]/40 underline-offset-2 hover:text-[#4b8def]">
              tabeli pakietów poniżej
            </a>
            . Po akceptacji kosztów i harmonogramu przechodzimy do produkcji.
          </p>
        </div>
      );
    case "03":
      return (
        <div className="sklep-kroki-body space-y-4 text-[0.9375rem] leading-relaxed text-[var(--charcoal-soft)]">
          <p>
            Przygotowujemy projekt graficzny (lub wdrażamy uzgodniony design system), budujemy sklep, konfigurujemy płatności,
            kuriera i pozostałe integracje z briefu.
          </p>
          <p>
            Na stagingu testujesz koszyk, zamówienia i panel — zbieramy uwagi w uzgodnionych sprintach (2-3 tygodniowych), aż do
            akceptacji przed publikacją.
          </p>
        </div>
      );
    case "04":
      return (
        <div className="sklep-kroki-body space-y-4 text-[0.9375rem] leading-relaxed text-[var(--charcoal-soft)]">
          <p>
            Przenosimy sklep na docelową domenę, ustawiamy monitoring, analitykę zdarzeń oraz checklistę SEO technicznego
            pod start kampanii.
          </p>
          <p>
            Przekazujemy krótką instrukcję obsługi zamówień i treści. Jeśli chcesz — pomagamy też przy pierwszych krokach
            marketingowych (feed produktowy, piksele) w uzgodnionym zakresie.
          </p>
        </div>
      );
    default:
      return null;
  }
}

export function SklepKrokiSection() {
  const [active, setActive] = useState(0);
  const step = SKLEP_KROKI.steps[active];
  if (!step) return null;

  return (
    <section
      className="sklep-kroki-section"
      aria-labelledby="sklep-kroki-heading"
      style={{ marginTop: "clamp(2.5rem, 5vw, 3.5rem)", paddingBottom: "clamp(2rem, 4vw, 3rem)" }}
    >
      <div className="text-center">
        <p className="portfolio-showcase-eyebrow" style={{ justifyContent: "center", display: "block" }}>
          {SKLEP_KROKI.eyebrow}
        </p>
        <h2 id="sklep-kroki-heading" className="portfolio-showcase-title" style={{ marginTop: "0.65rem" }}>
          {SKLEP_KROKI.title}
        </h2>
        <span className="portfolio-showcase-underline" aria-hidden />
      </div>

      <div
        className="mx-auto mt-10 grid max-w-5xl gap-10 md:grid-cols-[1fr_minmax(0,18rem)] md:items-center"
        style={{ paddingInline: "clamp(0rem, 2vw, 0.5rem)" }}
      >
        <p className="text-[0.9375rem] leading-relaxed text-[var(--charcoal-soft)] md:pr-4">{SKLEP_KROKI.intro}</p>
        <div className="relative mx-auto h-[200px] w-full max-w-[280px] sm:h-[220px] sm:max-w-[300px]">
          <div
            className="absolute left-0 top-2 w-[55%] overflow-hidden rounded-lg shadow-lg ring-1 ring-[#7c5cdb]/15"
            style={{ transform: "rotate(-8deg) translateZ(0)", zIndex: 1 }}
          >
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&q=80&auto=format&fit=crop"
                alt=""
                fill
                className="object-cover"
                sizes="200px"
              />
            </div>
          </div>
          <div
            className="absolute right-0 top-6 w-[58%] overflow-hidden rounded-lg shadow-lg ring-1 ring-[#4b8def]/20"
            style={{ transform: "rotate(10deg) translateZ(0)", zIndex: 2 }}
          >
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80&auto=format&fit=crop"
                alt=""
                fill
                className="object-cover"
                sizes="200px"
              />
            </div>
          </div>
          <div
            className="absolute left-1/2 top-0 w-[62%] -translate-x-1/2 overflow-hidden rounded-lg shadow-xl ring-1 ring-black/10"
            style={{ transform: "translateX(-50%) translateY(0) rotate(0deg)", zIndex: 3 }}
          >
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="https://images.unsplash.com/photo-1557821552-17105176677c?w=400&q=80&auto=format&fit=crop"
                alt=""
                fill
                className="object-cover"
                sizes="240px"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-[minmax(0,15rem)_1fr] md:gap-12" style={{ paddingInline: "clamp(0rem, 2vw, 0.5rem)" }}>
        <nav aria-label="Etapy realizacji sklepu" className="flex flex-col gap-1">
          {SKLEP_KROKI.steps.map((s, i) => {
            const isActive = i === active;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setActive(i)}
                className="rounded-xl border px-3 py-3 text-left transition"
                style={{
                  borderColor: isActive ? "rgba(124, 92, 219, 0.45)" : "var(--border)",
                  background: isActive ? "rgba(124, 92, 219, 0.06)" : "var(--white)",
                  boxShadow: isActive ? "0 4px 14px -4px rgba(91, 75, 176, 0.2)" : "none",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
                    fontWeight: 800,
                    fontSize: "0.95rem",
                    color: isActive ? "#5b4bb0" : "var(--charcoal-soft)",
                  }}
                >
                  {s.id}. {s.label}
                </span>
                <span
                  className="mt-0.5 block text-[0.75rem]"
                  style={{ color: isActive ? "var(--charcoal-soft)" : "var(--slate)", fontWeight: isActive ? 600 : 400 }}
                >
                  {s.subline}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="relative min-h-[12rem] rounded-2xl border border-[var(--border)] bg-[var(--white)] p-6 shadow-sm md:p-8">
          <span
            className="pointer-events-none select-none font-bold leading-none"
            style={{
              position: "absolute",
              right: "0.5rem",
              bottom: "-0.25rem",
              fontSize: "clamp(5rem, 18vw, 9rem)",
              fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
              color: "rgba(124, 92, 219, 0.09)",
            }}
            aria-hidden
          >
            {step.id}
          </span>
          <div className="relative" style={{ maxWidth: "36rem" }}>
            <div className="mb-4 h-1 w-10 rounded-full bg-gradient-to-r from-[#7c5cdb] to-[#4b8def]" aria-hidden />
            <StepBody stepId={step.id} />
          </div>
        </div>
      </div>
    </section>
  );
}
