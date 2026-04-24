import type { Metadata } from "next";
import { NotFoundBody } from "~/components/NotFoundBody";
import { getRequestLocale } from "~/lib/request-locale";
import { SITE_NAME } from "~/lib/seo";

export const metadata: Metadata = {
  title: `404 — Strona nie istnieje | ${SITE_NAME}`,
};

export default function NotFound() {
  const locale = getRequestLocale();
  return <NotFoundBody locale={locale} />;
}
