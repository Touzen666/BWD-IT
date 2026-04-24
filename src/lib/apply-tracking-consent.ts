/**
 * Google Consent Mode v2 + opcjonalnie GTM / Meta Pixel.
 * W GTM: Consent Overview + powiązanie tagów ze zgodami.
 */

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let gtmInjected = false;
let fbInjected = false;

function ensureDataLayer() {
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer.push(args as unknown);
    };
  }
}

export function pushConsentToDataLayer(analytics: boolean, marketing: boolean) {
  ensureDataLayer();
  window.gtag!("consent", "update", {
    analytics_storage: analytics ? "granted" : "denied",
    ad_storage: marketing ? "granted" : "denied",
    ad_user_data: marketing ? "granted" : "denied",
    ad_personalization: marketing ? "granted" : "denied",
    personalization_storage: marketing ? "granted" : "denied",
  });
  window.dataLayer.push({
    event: "consent_update",
    consent_analytics: analytics,
    consent_marketing: marketing,
  });
}

export function injectGtm(gtmId: string) {
  if (gtmInjected || typeof document === "undefined") return;
  gtmInjected = true;
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
  document.head.appendChild(s);
}

/** Oficjalny bootstrap Meta Pixel (bezpieczne wstawienie ID przez JSON.stringify). */
export function injectMetaPixel(pixelId: string) {
  if (fbInjected || typeof document === "undefined") return;
  if ((window as unknown as { fbq?: unknown }).fbq) {
    fbInjected = true;
    return;
  }
  fbInjected = true;

  const idLiteral = JSON.stringify(pixelId);
  const script = document.createElement("script");
  script.textContent = `
(function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)})(window,document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', ${idLiteral});
fbq('track', 'PageView');
`;
  document.head.appendChild(script);
}

export function syncScriptsWithConsent(opts: {
  analytics: boolean;
  marketing: boolean;
  gtmId?: string;
  fbPixelId?: string;
}) {
  pushConsentToDataLayer(opts.analytics, opts.marketing);

  const loadGtm = opts.analytics || opts.marketing;
  if (loadGtm && opts.gtmId) {
    injectGtm(opts.gtmId);
  }

  if (opts.marketing && opts.fbPixelId) {
    injectMetaPixel(opts.fbPixelId);
  }
}
