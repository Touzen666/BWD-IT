"use client";

import { useCallback, useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { useLocale } from "~/components/LocaleProvider";
import { getCookieConsentMessages } from "~/messages/cookie-consent";
import { readStoredConsent, writeStoredConsent } from "~/lib/cookie-consent-storage";
import { syncScriptsWithConsent } from "~/lib/apply-tracking-consent";
import { getFbPixelId, getGtmId } from "~/lib/tracking-env";

export function CookieConsent() {
  const locale = useLocale();
  const t = getCookieConsentMessages(locale);

  const [mounted, setMounted] = useState(false);
  /** Baner główny (pierwsza wizyta lub „Ustawienia cookies”). */
  const [bannerOpen, setBannerOpen] = useState(false);
  const [customOpen, setCustomOpen] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(true);
  const [showReopen, setShowReopen] = useState(false);

  const applyAndPersist = useCallback((a: boolean, m: boolean) => {
    writeStoredConsent({ analytics: a, marketing: m });
    syncScriptsWithConsent({
      analytics: a,
      marketing: m,
      gtmId: getGtmId(),
      fbPixelId: getFbPixelId(),
    });
    setBannerOpen(false);
    setCustomOpen(false);
    setShowReopen(true);
  }, []);

  useEffect(() => {
    setMounted(true);
    const stored = readStoredConsent();
    if (stored) {
      syncScriptsWithConsent({
        analytics: stored.analytics,
        marketing: stored.marketing,
        gtmId: getGtmId(),
        fbPixelId: getFbPixelId(),
      });
      setAnalytics(stored.analytics);
      setMarketing(stored.marketing);
      setBannerOpen(false);
      setShowReopen(true);
    } else {
      setAnalytics(true);
      setMarketing(true);
      setBannerOpen(true);
      setShowReopen(false);
    }
  }, []);

  const openSettings = () => {
    const stored = readStoredConsent();
    setAnalytics(stored?.analytics ?? true);
    setMarketing(stored?.marketing ?? true);
    setCustomOpen(false);
    setBannerOpen(true);
  };

  if (!mounted) return null;

  return (
    <>
      {showReopen && !bannerOpen && (
        <button
          type="button"
          onClick={openSettings}
          className="fixed bottom-5 left-4 z-[60] max-w-[min(100vw-2rem,14rem)] rounded-full border px-4 py-2 text-left text-xs font-semibold shadow-lg transition hover:opacity-95"
          style={{
            background: "var(--navy)",
            color: "rgba(255,255,255,0.92)",
            borderColor: "rgba(240,165,0,0.35)",
            fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
          }}
        >
          {t.reopen}
        </button>
      )}

      {bannerOpen && (
        <div
          className="fixed inset-x-0 bottom-0 z-[70] flex justify-center p-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-consent-title"
          aria-describedby="cookie-consent-desc"
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl shadow-2xl"
            style={{
              background: "linear-gradient(165deg, #1e293b 0%, #0f172a 55%, #0b1220 100%)",
              border: "1px solid rgba(148,163,184,0.2)",
            }}
          >
            <div
              className="pointer-events-none absolute -right-6 -top-10 h-28 w-28 rounded-full opacity-30"
              style={{ background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)" }}
              aria-hidden
            />
            <Sparkles
              className="absolute right-4 top-4 opacity-70"
              size={22}
              style={{ color: "var(--gold)" }}
              aria-hidden
            />

            <div className="relative px-5 pb-5 pt-6 sm:px-7 sm:pb-6 sm:pt-7">
              <h2
                id="cookie-consent-title"
                className="pr-10 text-lg font-extrabold tracking-tight text-white sm:text-xl"
                style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
              >
                {t.title}
              </h2>
              <p id="cookie-consent-desc" className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[0.9375rem]">
                {t.body}
              </p>

              {customOpen && (
                <div
                  className="mt-5 space-y-4 rounded-xl border border-white/10 bg-black/20 p-4 sm:p-5"
                  style={{ borderColor: "rgba(255,255,255,0.08)" }}
                >
                  <p className="text-sm font-bold text-white">{t.panelTitle}</p>

                  <div className="space-y-3">
                    <div className="rounded-lg border border-white/10 bg-white/5 p-3 sm:p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-bold text-white">{t.necessaryTitle}</p>
                          <p className="mt-1 text-xs leading-relaxed text-slate-400">{t.necessaryDesc}</p>
                        </div>
                        <span className="shrink-0 rounded-full bg-white/10 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wide text-slate-300">
                          {t.necessaryAlways}
                        </span>
                      </div>
                    </div>

                    <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-white/10 bg-white/5 p-3 sm:p-4">
                      <input
                        type="checkbox"
                        checked={analytics}
                        onChange={(e) => setAnalytics(e.target.checked)}
                        className="mt-1 h-4 w-4 shrink-0 accent-[var(--gold)]"
                      />
                      <div>
                        <p className="text-sm font-bold text-white">{t.analyticsTitle}</p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-400">{t.analyticsDesc}</p>
                      </div>
                    </label>

                    <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-white/10 bg-white/5 p-3 sm:p-4">
                      <input
                        type="checkbox"
                        checked={marketing}
                        onChange={(e) => setMarketing(e.target.checked)}
                        className="mt-1 h-4 w-4 shrink-0 accent-[var(--gold)]"
                      />
                      <div>
                        <p className="text-sm font-bold text-white">{t.marketingTitle}</p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-400">{t.marketingDesc}</p>
                      </div>
                    </label>
                  </div>

                  <p className="text-[0.7rem] leading-relaxed text-slate-500">{t.footerNote}</p>
                </div>
              )}

              <div
                className={
                  customOpen
                    ? "mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between"
                    : "mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:justify-end"
                }
              >
                {customOpen ? (
                  <>
                    <button
                      type="button"
                      onClick={() => applyAndPersist(analytics, marketing)}
                      className="rounded-lg px-4 py-2.5 text-sm font-bold text-[var(--navy)] shadow-md transition hover:opacity-95 sm:order-2"
                      style={{ background: "var(--gold)" }}
                    >
                      {t.save}
                    </button>
                    <button
                      type="button"
                      onClick={() => setCustomOpen(false)}
                      className="rounded-lg border border-white/25 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/5 sm:order-1"
                    >
                      {t.back}
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => setCustomOpen(true)}
                      className="rounded-lg border border-white/25 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/5"
                    >
                      {t.customize}
                    </button>
                    <button
                      type="button"
                      onClick={() => applyAndPersist(false, false)}
                      className="rounded-lg border border-white/25 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/5"
                    >
                      {t.reject}
                    </button>
                    <button
                      type="button"
                      onClick={() => applyAndPersist(true, true)}
                      className="rounded-lg px-4 py-2.5 text-sm font-bold text-[var(--navy)] shadow-md transition hover:opacity-95"
                      style={{ background: "var(--gold)" }}
                    >
                      {t.acceptAll}
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
