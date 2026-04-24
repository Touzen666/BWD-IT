import Link from "next/link";
import type { AppLocale } from "~/i18n/config";
import { withLocale } from "~/lib/locale-path";

type Tab = "www" | "sklep";

export function CennikSubnav({ active, locale }: { active: Tab; locale: AppLocale }) {
  const base =
    "rounded-full px-4 py-2 text-sm font-bold transition sm:px-5 sm:text-[0.9375rem] border border-[var(--border)]";
  const on = "bg-[var(--navy)] text-white border-[var(--navy)] shadow-sm";
  const off = "bg-[var(--white)] text-[var(--charcoal-soft)] hover:bg-[var(--offwhite-warm)]";

  const supportFullHref = withLocale(locale, "/cennik#support-it-dla-firm");

  return (
    <nav className="mx-auto mt-8 flex max-w-2xl flex-wrap justify-center gap-2" aria-label="Wybór rodzaju cennika">
      <Link href={withLocale(locale, "/cennik")} className={`${base} ${active === "www" ? on : off}`}>
        Witryna informacyjna
      </Link>
      <Link href={withLocale(locale, "/cennik/sklep")} className={`${base} ${active === "sklep" ? on : off}`}>
        Sklep internetowy
      </Link>
      {active === "www" ? (
        <a href="#support-it-dla-firm" className={`${base} ${off}`}>
          Support IT
        </a>
      ) : (
        <Link href={supportFullHref} className={`${base} ${off}`}>
          Support IT
        </Link>
      )}
    </nav>
  );
}
