import { notFound } from "next/navigation";
import { Footer } from "~/components/Footer";
import { Header } from "~/components/Header";
import { JsonLd } from "~/components/JsonLd";
import { CookieConsent } from "~/components/CookieConsent";
import { LocaleProvider } from "~/components/LocaleProvider";
import { LOCALES, isAppLocale, type AppLocale } from "~/i18n/config";

type Props = { children: React.ReactNode; params: { locale: string } };

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default function LocaleLayout({ children, params }: Props) {
  if (!isAppLocale(params.locale)) notFound();
  const locale = params.locale as AppLocale;

  return (
    <LocaleProvider locale={locale}>
      <JsonLd locale={locale} />
      <Header locale={locale} />
      <main className="min-h-[60vh]">{children}</main>
      <Footer locale={locale} />
      <CookieConsent />
    </LocaleProvider>
  );
}
