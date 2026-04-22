import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { EmojiGrid } from "@/src/components/emoji-grid";
import { getTrendingEmojis } from "@/src/lib/emoji-data";
import { getDictionary, isLocale, type Locale } from "@/src/lib/i18n";
import { createPageMetadata } from "@/src/lib/seo";

type TrendingPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: TrendingPageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "en";
  const dictionary = getDictionary(locale);

  return createPageMetadata({
    locale,
    pathSuffix: "/trending",
    title: `${dictionary.trendingTitle} | ${dictionary.siteName}`,
    description: dictionary.trendingDescription,
  });
}

export default async function TrendingPage({ params }: TrendingPageProps) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) {
    notFound();
  }

  const locale = localeParam as Locale;
  const dictionary = getDictionary(locale);
  const trendingEmojis = getTrendingEmojis();

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-sky-500/20 bg-gradient-to-br from-slate-900/90 via-slate-900/80 to-cyan-950/35 p-5 md:p-7">
        <h1 className="text-2xl font-bold text-white md:text-3xl">{dictionary.trendingTitle}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300 md:text-base">
          {dictionary.trendingDescription}
        </p>
      </section>

      <EmojiGrid locale={locale} emojis={trendingEmojis} />
    </div>
  );
}
