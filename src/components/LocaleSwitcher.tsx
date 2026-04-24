"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { LOCALES, type AppLocale } from "~/i18n/config";
import { getUiMessages } from "~/messages/ui";

/**
 * Flagi SVG skopiowane z `SCM/app/public/flags` (pl, ua, us, de).
 * Wyświetlane przez `<img src="/flags/...">` — natywny `<select>` nie renderuje SVG w opcjach.
 */
const LOCALE_DISPLAY: Record<
  AppLocale,
  { flagFile: "pl" | "ua" | "us" | "de"; region: string; lang: string }
> = {
  pl: { flagFile: "pl", region: "PL", lang: "PL" },
  uk: { flagFile: "ua", region: "UA", lang: "UA" },
  en: { flagFile: "us", region: "US", lang: "EN" },
  de: { flagFile: "de", region: "DE", lang: "DE" },
};

function swapLocaleInPath(pathname: string, next: AppLocale): string {
  const parts = pathname.split("/").filter(Boolean);
  if (parts[0] && (LOCALES as readonly string[]).includes(parts[0])) {
    parts[0] = next;
    return `/${parts.join("/")}`;
  }
  return `/${next}`;
}

function ChevronDown({ className }: { className?: string }) {
  return (
    <svg className={className} width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path
        d="M3 4.5L6 7.5L9 4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LocaleRow({
  locale,
  compact,
  tone = "default",
}: {
  locale: AppLocale;
  compact?: boolean;
  /** Zaznaczona pozycja na złotym tle listy */
  tone?: "default" | "inverse";
}) {
  const m = LOCALE_DISPLAY[locale];
  const w = compact ? 18 : 22;
  const h = compact ? 12 : 14;
  const regionMuted =
    tone === "inverse"
      ? compact
        ? "text-[0.6rem] font-medium tracking-wide text-[var(--navy)]/75"
        : "text-[0.65rem] font-medium tracking-wide text-[var(--navy)]/75"
      : compact
        ? "text-[0.6rem] font-medium tracking-wide text-[var(--charcoal-soft)]/80"
        : "text-[0.65rem] font-medium tracking-wide text-[var(--charcoal-soft)]/80";
  const langStrong =
    tone === "inverse"
      ? compact
        ? "text-xs font-bold text-[var(--navy)]"
        : "text-sm font-bold text-[var(--navy)]"
      : compact
        ? "text-xs font-bold text-[var(--charcoal)]"
        : "text-sm font-bold text-[var(--charcoal)]";
  return (
    <span className="flex min-w-0 items-center gap-2">
      <Image
        src={`/flags/${m.flagFile}.svg`}
        alt=""
        width={w}
        height={h}
        unoptimized
        className="shrink-0 rounded-[2px] border border-black/10 object-cover shadow-sm"
      />
      <span className="flex min-w-0 items-baseline gap-1 leading-none">
        <span className={regionMuted}>{m.region}</span>
        <span className={langStrong}>{m.lang}</span>
      </span>
    </span>
  );
}

type LocaleSwitcherProps = {
  currentLocale: AppLocale;
  /** Mniejszy trigger w sub-pasku nagłówka */
  compact?: boolean;
};

export function LocaleSwitcher({ currentLocale, compact }: LocaleSwitcherProps) {
  const pathname = usePathname() || `/${currentLocale}`;
  const t = getUiMessages(currentLocale).languageMenu;
  const triggerId = useId();
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onDocMouseDown(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDocMouseDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocMouseDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const triggerClass = compact
    ? "flex w-full min-w-[7.5rem] cursor-pointer items-center justify-between gap-1 rounded-[var(--radius-md)] border bg-[var(--white)] px-2 py-1 text-left outline-none transition-[border-color,box-shadow] hover:border-[var(--gold)] focus-visible:ring-2 focus-visible:ring-[var(--gold)]/30"
    : "flex w-full min-w-[8.5rem] cursor-pointer items-center justify-between gap-2 rounded-[var(--radius-md)] border bg-[var(--white)] px-2.5 py-1.5 text-left outline-none transition-[border-color,box-shadow] hover:border-[var(--gold)] focus-visible:ring-2 focus-visible:ring-[var(--gold)]/30";

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        type="button"
        id={triggerId}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={t}
        onClick={() => setOpen((v) => !v)}
        className={triggerClass}
        style={{ borderColor: "var(--border)", fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
      >
        <LocaleRow locale={currentLocale} compact={compact} />
        <ChevronDown
          className={`shrink-0 text-[var(--charcoal-soft)] transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open ? (
        <div
          id={listId}
          role="listbox"
          aria-labelledby={triggerId}
          className="absolute right-0 z-[100] mt-1 min-w-full overflow-hidden rounded-[var(--radius-md)] border bg-[var(--white)] py-1 shadow-lg"
          style={{ borderColor: "var(--border)", boxShadow: "var(--shadow-lg)" }}
        >
          {LOCALES.map((loc) => {
            const selected = loc === currentLocale;
            return (
              <button
                key={loc}
                type="button"
                role="option"
                aria-selected={selected}
                className={`flex w-full items-center justify-start gap-2 px-3 py-2 text-left transition-colors ${
                  selected
                    ? "bg-[var(--gold)] text-[var(--navy)]"
                    : "text-[var(--charcoal)] hover:bg-[var(--offwhite-warm)]"
                }`}
                style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
                onClick={() => {
                  setOpen(false);
                  const href = swapLocaleInPath(pathname, loc);
                  window.location.assign(href);
                }}
              >
                <LocaleRow locale={loc} compact={compact} tone={selected ? "inverse" : "default"} />
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
