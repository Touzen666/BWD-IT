/** Zdarzenie z stopki / innych miejsc — `CookieConsent` nasłuchuje i otwiera panel. */
export const OPEN_COOKIE_SETTINGS_EVENT = "bwd-open-cookie-settings";

export function dispatchOpenCookieSettings(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_COOKIE_SETTINGS_EVENT));
}
