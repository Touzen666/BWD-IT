"use client";

import { dispatchOpenCookieSettings } from "~/lib/cookie-consent-events";

type Props = { label: string };

export function CookieSettingsFooterButton({ label }: Props) {
  return (
    <button
      type="button"
      onClick={() => dispatchOpenCookieSettings()}
      className="rounded-full border px-3 py-1.5 text-xs font-bold transition hover:opacity-90"
      style={{
        borderColor: "rgba(240, 165, 0, 0.45)",
        color: "var(--gold)",
        background: "rgba(0,0,0,0.15)",
        fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
      }}
    >
      {label}
    </button>
  );
}
