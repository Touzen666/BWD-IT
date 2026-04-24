import Image from "next/image";
import Link from "next/link";
import { SKLEP_DLACZEGO } from "~/data/sklep-dlaczego";
import type { AppLocale } from "~/i18n/config";
import { withLocale } from "~/lib/locale-path";

const IMG_HERO =
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&q=80&auto=format&fit=crop";
const IMG_GRID = [
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=500&q=80&auto=format&fit=crop",
] as const;

function PillarCard({ title, body }: { title: string; body: string }) {
  return (
    <article
      className="rounded-2xl border border-[var(--border)] bg-[var(--white)] p-5 shadow-sm md:p-6"
      style={{ borderColor: "rgba(124, 92, 219, 0.12)" }}
    >
      <h3
        className="text-lg font-extrabold text-[#5b4bb0]"
        style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
      >
        {title}
      </h3>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-[var(--charcoal-soft)]">{body}</p>
    </article>
  );
}

export function SklepDlaczegoSection({ locale }: { locale: AppLocale }) {
  const [p1, p2, p3, p4, p5] = SKLEP_DLACZEGO.pillars;

  return (
    <section
      className="sklep-dlaczego-section"
      aria-labelledby="sklep-dlaczego-heading"
      style={{ marginTop: "clamp(2rem, 4vw, 3rem)" }}
    >
      <div className="text-center">
        <p className="portfolio-showcase-eyebrow" style={{ display: "block" }}>
          {SKLEP_DLACZEGO.eyebrow}
        </p>
        <h2 id="sklep-dlaczego-heading" className="portfolio-showcase-title" style={{ marginTop: "0.65rem" }}>
          {SKLEP_DLACZEGO.title}
        </h2>
        <span className="portfolio-showcase-underline" aria-hidden />
      </div>

      <div className="mx-auto mt-10 max-w-6xl space-y-10" style={{ paddingInline: "clamp(0rem, 2vw, 0.5rem)" }}>
        <div className="grid gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-10">
          <div className="relative min-h-[240px] overflow-hidden rounded-2xl shadow-lg ring-1 ring-[#7c5cdb]/10 lg:min-h-[320px]">
            <Image src={IMG_HERO} alt="" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" priority />
            <div
              className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-40"
              style={{ background: "linear-gradient(135deg, #7c5cdb, #4b8def)" }}
              aria-hidden
            />
          </div>
          <div className="flex flex-col gap-6">
            <PillarCard title={p1.title} body={p1.body} />
            <PillarCard title={p2.title} body={p2.body} />
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-10">
          <div className="flex flex-col gap-6">
            <PillarCard title={p3.title} body={p3.body} />
            <PillarCard title={p4.title} body={p4.body} />
            <PillarCard title={p5.title} body={p5.body} />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {IMG_GRID.map((src, i) => (
              <div
                key={src}
                className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-md ring-1 ring-black/5"
              >
                <Image src={src} alt="" fill className="object-cover" sizes="(max-width: 1024px) 45vw, 280px" />
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-sm text-[var(--slate)]">
          Zobacz też:{" "}
          <Link
            href={withLocale(locale, "/#projects-heading")}
            className="font-semibold text-[#5b4bb0] underline decoration-[#5b4bb0]/30 underline-offset-2 hover:text-[#4b8def]"
          >
            realizacje na stronie głównej
          </Link>
          {" · "}
          <Link
            href={withLocale(locale, "/kontakt#formularz-kontaktowy")}
            className="font-semibold text-[#5b4bb0] underline decoration-[#5b4bb0]/30 underline-offset-2 hover:text-[#4b8def]"
          >
            formularz kontaktowy
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
