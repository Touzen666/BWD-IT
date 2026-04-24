import { NotFoundBody } from "~/components/NotFoundBody";
import { getRequestLocale } from "~/lib/request-locale";

/** 404 w obrębie `[locale]` — nagłówek i stopka z layoutu nadal widoczne. */
export default function LocaleNotFound() {
  const locale = getRequestLocale();
  return <NotFoundBody locale={locale} />;
}
