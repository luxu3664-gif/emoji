import type { ReactNode } from "react";
import { notFound } from "next/navigation";

import { SiteFooter } from "@/src/components/site-footer";
import { SiteHeader } from "@/src/components/site-header";
import { getTextDirection, isLocale, type Locale } from "@/src/lib/i18n";

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) {
    notFound();
  }

  const locale = localeParam as Locale;

  return (
    <div lang={locale} dir={getTextDirection(locale)} className="relative min-h-screen">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[-12rem] top-[-10rem] h-[26rem] w-[26rem] rounded-full bg-sky-500/15 blur-[95px]" />
        <div className="absolute right-[-8rem] top-[6rem] h-[20rem] w-[20rem] rounded-full bg-cyan-500/15 blur-[90px]" />
        <div className="absolute bottom-[-11rem] left-[32%] h-[22rem] w-[22rem] rounded-full bg-blue-400/12 blur-[100px]" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        <SiteHeader locale={locale} />
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 md:px-6 md:py-8">{children}</main>
        <SiteFooter locale={locale} />
      </div>
    </div>
  );
}
