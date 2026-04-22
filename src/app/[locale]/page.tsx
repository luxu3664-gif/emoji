import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { EmojiGrid } from "@/src/components/emoji-grid";
import { allEmojis, categories, totalEmojiCount } from "@/src/lib/emoji-data";
import { createPageMetadata } from "@/src/lib/seo";
import { getDictionary, isLocale, locales, type Locale } from "@/src/lib/i18n";

type LocalePageProps = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocalePageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "en";
  const dictionary = getDictionary(locale);

  return createPageMetadata({
    locale,
    title: `${dictionary.homeTitle} | ${dictionary.siteName}`,
    description: dictionary.metaDescription,
  });
}

export default async function LocaleHomePage({ params }: LocalePageProps) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) {
    notFound();
  }

  const locale = localeParam as Locale;
  const dictionary = getDictionary(locale);

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-3xl border border-sky-500/20 bg-gradient-to-br from-slate-900/95 via-slate-900/85 to-sky-950/40 p-5 shadow-[0_28px_90px_-45px_rgba(56,189,248,0.95)] md:p-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center">
          <div className="space-y-4">
            <p className="inline-flex rounded-full border border-slate-700 bg-slate-950/70 px-3 py-1 text-xs uppercase tracking-[0.2em] text-sky-200">
              {dictionary.tagline}
            </p>
            <h1 className="text-3xl font-bold leading-tight text-white md:text-5xl">
              {dictionary.homeTitle}
            </h1>
            <p className="max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
              {dictionary.homeDescription}
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <Link
                href={`/${locale}/categories`}
                className="rounded-full border border-slate-600 bg-slate-950/70 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-sky-400 hover:text-sky-200"
              >
                {dictionary.exploreCategories}
              </Link>
              <Link
                href={`/${locale}/trending`}
                className="rounded-full border border-sky-500/50 bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-400"
              >
                {dictionary.exploreTrending}
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
            <div className="rounded-2xl border border-slate-700 bg-slate-950/80 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{dictionary.statsEmoji}</p>
              <p className="mt-2 text-2xl font-bold text-sky-200">{totalEmojiCount.toLocaleString()}</p>
            </div>
            <div className="rounded-2xl border border-slate-700 bg-slate-950/80 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                {dictionary.statsCategory}
              </p>
              <p className="mt-2 text-2xl font-bold text-cyan-200">{categories.length}</p>
            </div>
            <div className="rounded-2xl border border-slate-700 bg-slate-950/80 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{dictionary.statsLocale}</p>
              <p className="mt-2 text-2xl font-bold text-blue-200">{locales.length}</p>
            </div>
          </div>
        </div>
      </section>

      <EmojiGrid locale={locale} emojis={allEmojis} />
    </div>
  );
}
