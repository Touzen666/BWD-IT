import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Montserrat, Open_Sans } from "next/font/google";
import "./globals.css";
import { SyncHtmlLang } from "~/components/SyncHtmlLang";
import {
  BASE_URL,
  DEFAULT_TITLE,
  DEFAULT_DESCRIPTION,
  SITE_NAME,
  SITE_FAVICON_PATH,
  KEYWORDS,
} from "~/lib/seo";

const montserrat = Montserrat({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ogImage =
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=80&auto=format&fit=crop";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [...KEYWORDS],
  authors: [{ name: SITE_NAME, url: BASE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: { email: false, address: false, telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: BASE_URL,
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [{ url: ogImage, width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  alternates: { canonical: BASE_URL },
  icons: {
    icon: [{ url: SITE_FAVICON_PATH, type: "image/png" }],
    apple: [{ url: SITE_FAVICON_PATH, sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" className={`${montserrat.variable} ${openSans.variable}`} suppressHydrationWarning>
      <body className="min-h-screen font-sans antialiased" suppressHydrationWarning>
        <Script id="dev-service-worker-cleanup" strategy="beforeInteractive">
          {`
(function () {
  if (typeof window === 'undefined') return;
  if (!('serviceWorker' in navigator)) return;

  var cleanupKey = 'bwd-sw-cleanup-v2';
  var shouldReload = !sessionStorage.getItem(cleanupKey);

  navigator.serviceWorker.getRegistrations().then(function (registrations) {
    if (!registrations.length) return;
    return Promise.all(registrations.map(function (registration) {
      return registration.unregister();
    })).then(function () {
      if ('caches' in window) {
        return caches.keys().then(function (keys) {
          return Promise.all(keys.map(function (key) { return caches.delete(key); }));
        });
      }
    }).then(function () {
      if (shouldReload) {
        sessionStorage.setItem(cleanupKey, '1');
        window.location.reload();
      }
    });
  }).catch(function () {});
})();
          `}
        </Script>
        <Script id="consent-mode-default" strategy="beforeInteractive">
          {`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'default', {
  'analytics_storage': 'denied',
  'ad_storage': 'denied',
  'ad_user_data': 'denied',
  'ad_personalization': 'denied',
  'functionality_storage': 'granted',
  'personalization_storage': 'denied',
  'security_storage': 'granted',
  'wait_for_update': 500
});
          `}
        </Script>
        <SyncHtmlLang />
        {children}
      </body>
    </html>
  );
}
