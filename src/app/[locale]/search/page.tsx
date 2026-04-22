import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { EmojiGrid } from "@/src/components/emoji-grid";
import { allEmojis } from "@/src/lib/emoji-data";
import { getDictionary, isLocale, type Locale } from "@/src/lib/i18n";
import { createPageMetadata } from "@/src/lib/seo";

type SearchPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string }>;
};

export async function generateMetadata({ params }: SearchPageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "en";
  const dictionary = getDictionary(locale);

  return createPageMetadata({
    locale,
    pathSuffix: "/search",
    title: `${dictionary.searchPageTitle} | ${dictionary.siteName}`,
    description: dictionary.searchPageDescription,
  });
}

export default async function SearchPage({ params, searchParams }: SearchPageProps) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) {
    notFound();
  }

  const locale = localeParam as Locale;
  const dictionary = getDictionary(locale);
  const { q = "" } = await searchParams;

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-700/70 bg-slate-900/80 p-5 md:p-7">
        <h1 className="text-2xl font-bold text-white md:text-3xl">{dictionary.searchPageTitle}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300 md:text-base">
          {dictionary.searchPageDescription}
        </p>
      </section>

      <EmojiGrid locale={locale} emojis={allEmojis} initialQuery={q} />
    </div>
  );
}
