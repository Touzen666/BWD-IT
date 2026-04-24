"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { AppLocale } from "~/i18n/config";
import { DEFAULT_LOCALE } from "~/i18n/config";

const LocaleContext = createContext<AppLocale>(DEFAULT_LOCALE);

export function LocaleProvider({ locale, children }: { locale: AppLocale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale(): AppLocale {
  return useContext(LocaleContext);
}
