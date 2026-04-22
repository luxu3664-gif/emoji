import Link from "next/link";

import { HeaderSearch } from "@/src/components/header-search";
import { LocaleSwitcher } from "@/src/components/locale-switcher";
import { getDictionary, type Locale } from "@/src/lib/i18n";

type SiteHeaderProps = {
  locale: Locale;
};

export function SiteHeader({ locale }: SiteHeaderProps) {
  const dictionary = getDictionary(locale);

  const navItems = [
    { href: `/${locale}`, label: dictionary.nav.home },
    { href: `/${locale}/search`, label: dictionary.nav.search },
    { href: `/${locale}/categories`, label: dictionary.nav.categories },
    { href: `/${locale}/trending`, label: dictionary.nav.trending },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/75 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between md:px-6">
        <div className="flex flex-wrap items-center gap-3 md:gap-5">
          <Link
            href={`/${locale}`}
            className="rounded-full border border-sky-400/30 bg-slate-900/90 px-3 py-1.5 text-sm font-semibold tracking-wide text-sky-300 transition hover:border-sky-300 hover:text-sky-200"
          >
            {dictionary.siteName}
          </Link>
          <nav className="flex flex-wrap items-center gap-1.5 text-xs text-slate-200">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-1.5 transition hover:bg-slate-800 hover:text-sky-200"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center justify-between gap-3 md:justify-end">
          <HeaderSearch locale={locale} placeholder={dictionary.searchPlaceholder} />
          <LocaleSwitcher locale={locale} label={dictionary.language} />
        </div>
      </div>
    </header>
  );
}
