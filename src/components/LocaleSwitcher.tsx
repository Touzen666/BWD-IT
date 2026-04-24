"use client";

import { usePathname } from "next/navigation";
import { LOCALES, type AppLocale } from "~/i18n/config";
import { getUiMessages } from "~/messages/ui";

const LABELS: Record<AppLocale, string> = {
  pl: "PL",
  uk: "UA",
  en: "EN",
  de: "DE",
};

function swapLocaleInPath(pathname: string, next: AppLocale): string {
  const parts = pathname.split("/").filter(Boolean);
  if (parts[0] && (LOCALES as readonly string[]).includes(parts[0])) {
    parts[0] = next;
    return `/${parts.join("/")}`;
  }
  return `/${next}`;
}

export function LocaleSwitcher({ currentLocale }: { currentLocale: AppLocale }) {
  const pathname = usePathname() || `/${currentLocale}`;
  const t = getUiMessages(currentLocale).languageMenu;

  return (
    <div className="relative shrink-0">
      <label htmlFor="locale-switcher" className="sr-only">
        {t}
      </label>
      <select
        id="locale-switcher"
        value={currentLocale}
        aria-label={t}
        onChange={(e) => {
          const next = e.target.value as AppLocale;
          const href = swapLocaleInPath(pathname, next);
          window.location.assign(href);
        }}
        className="cursor-pointer rounded-[var(--radius-md)] border bg-[var(--white)] px-2 py-1.5 text-sm font-semibold text-[var(--charcoal-soft)] outline-none transition-[border-color,box-shadow] hover:border-[var(--gold)] focus:ring-2 focus:ring-[var(--gold)]/30"
        style={{ borderColor: "var(--border)", fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
      >
          {LOCALES.map((loc) => (
            <option key={loc} value={loc}>
              {LABELS[loc]}
            </option>
          ))}
      </select>
    </div>
  );
}
