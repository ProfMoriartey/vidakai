"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { Locale } from "./config";
import type { Dictionary } from "./dictionaries/en";
import { buildI18n, type I18n } from "./i18n";

const Ctx = createContext<I18n | null>(null);

/** Set once in the layout; client components read the language with useI18n(). */
export function I18nProvider({ locale, t, children }: { locale: Locale; t: Dictionary; children: ReactNode }) {
  const value = useMemo(() => buildI18n(locale, t), [locale, t]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useI18n() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useI18n() needs an <I18nProvider> above it");
  return v;
}
