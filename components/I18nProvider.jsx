"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  DEFAULT_LOCALE,
  LOCALE_STORAGE_KEY,
  getCategoryDescription,
  getCategoryName,
  getLocaleInfo,
  isRtlLocale,
  normalizeLocale,
  resolveNavigatorLocale,
  translate,
} from "@/lib/i18n";

const I18nContext = createContext({
  locale: DEFAULT_LOCALE,
  langTag: "zh-CN",
  dir: "ltr",
  setLocale: () => {},
  t: (key) => key,
  categoryName: (key) => key,
  categoryDescription: (key) => key,
  formatNumber: (value) => String(value),
  formatDate: (value) => String(value),
});

function readInitialLocale() {
  if (typeof window === "undefined") return DEFAULT_LOCALE;
  const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
  return normalizeLocale(stored || resolveNavigatorLocale());
}

export function I18nProvider({ children }) {
  const [locale, setLocaleState] = useState(DEFAULT_LOCALE);

  useEffect(() => {
    setLocaleState(readInitialLocale());
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const normalized = normalizeLocale(locale);
    const localeInfo = getLocaleInfo(normalized);
    const dir = isRtlLocale(normalized) ? "rtl" : "ltr";

    window.localStorage.setItem(LOCALE_STORAGE_KEY, normalized);
    document.documentElement.lang = localeInfo.langTag;
    document.documentElement.dir = dir;
  }, [locale]);

  const value = useMemo(() => {
    const normalized = normalizeLocale(locale);
    const localeInfo = getLocaleInfo(normalized);
    const dir = isRtlLocale(normalized) ? "rtl" : "ltr";

    return {
      locale: normalized,
      langTag: localeInfo.langTag,
      dir,
      setLocale: (next) => setLocaleState(normalizeLocale(next)),
      t: (key, vars) => translate(normalized, key, vars),
      categoryName: (key) => getCategoryName(normalized, key),
      categoryDescription: (key) => getCategoryDescription(normalized, key),
      formatNumber: (value) => new Intl.NumberFormat(normalized).format(value),
      formatDate: (value) => {
        try {
          return new Intl.DateTimeFormat(normalized, {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
          }).format(new Date(value));
        } catch {
          return String(value);
        }
      },
    };
  }, [locale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}
