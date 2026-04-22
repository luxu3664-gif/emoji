"use client";

import { usePathname } from "next/navigation";

import {
  localeCookieName,
  localeNativeNames,
  locales,
  type Locale,
} from "@/src/lib/i18n";
import { cn } from "@/src/lib/utils";

type LocaleSwitcherProps = {
  locale: Locale;
  label: string;
  className?: string;
};

export function LocaleSwitcher({ locale, label, className }: LocaleSwitcherProps) {
  const pathname = usePathname();

  function handleLocaleChange(nextLocale: string) {
    if (nextLocale === locale) {
      return;
    }

    const currentPath = pathname || "/";
    const segments = currentPath.split("/");
    if (segments.length > 1 && locales.includes(segments[1] as Locale)) {
      segments[1] = nextLocale;
    } else {
      segments.splice(1, 0, nextLocale);
    }

    const nextPath = segments.join("/") || `/${nextLocale}`;

    document.cookie = `${localeCookieName}=${nextLocale}; path=/; max-age=31536000; samesite=lax`;

    const url = new URL(window.location.href);
    url.pathname = nextPath;
    window.location.assign(url.toString());
  }

  return (
    <label className={cn("inline-flex items-center gap-2 text-xs text-slate-300", className)}>
      <span>{label}</span>
      <select
        aria-label={label}
        className="rounded-full border border-slate-700 bg-slate-950/70 px-3 py-1.5 text-xs text-slate-100 outline-none transition hover:border-sky-400 focus:border-sky-400"
        value={locale}
        onChange={(event) => handleLocaleChange(event.target.value)}
      >
        {locales.map((item) => (
          <option key={item} value={item}>
            {localeNativeNames[item]}
          </option>
        ))}
      </select>
    </label>
  );
}
