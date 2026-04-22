import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { EmojiGrid } from "@/src/components/emoji-grid";
import { getCategoryBySlug, getEmojisByCategory } from "@/src/lib/emoji-data";
import {
  getCategoryLabel,
  getDictionary,
  isLocale,
  type Locale,
} from "@/src/lib/i18n";
import { createPageMetadata } from "@/src/lib/seo";

type CategoryDetailPageProps = {
  params: Promise<{ locale: string; category: string }>;
};

export async function generateMetadata({ params }: CategoryDetailPageProps): Promise<Metadata> {
  const { locale: localeParam, category } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "en";
  const dictionary = getDictionary(locale);
  const categoryInfo = getCategoryBySlug(category);

  if (!categoryInfo) {
    return createPageMetadata({
      locale,
      pathSuffix: "/categories",
      title: `${dictionary.categoriesTitle} | ${dictionary.siteName}`,
      description: dictionary.categoriesDescription,
    });
  }

  return createPageMetadata({
    locale,
    pathSuffix: `/categories/${categoryInfo.slug}`,
    title: `${getCategoryLabel(locale, categoryInfo.group)} | ${dictionary.categoriesTitle}`,
    description: `${dictionary.categoriesDescription} ${dictionary.emojiCountLabel(categoryInfo.count)}.`,
  });
}

export default async function CategoryDetailPage({ params }: CategoryDetailPageProps) {
  const { locale: localeParam, category } = await params;
  if (!isLocale(localeParam)) {
    notFound();
  }

  const locale = localeParam as Locale;
  const dictionary = getDictionary(locale);
  const categoryInfo = getCategoryBySlug(category);
  if (!categoryInfo) {
    notFound();
  }

  const emojis = getEmojisByCategory(categoryInfo.slug);

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-700/70 bg-slate-900/80 p-5 md:p-7">
        <Link
          href={`/${locale}/categories`}
          className="inline-flex rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300 transition hover:border-sky-400 hover:text-sky-200"
        >
          ← {dictionary.backToCategory}
        </Link>
        <h1 className="mt-4 text-2xl font-bold text-white md:text-3xl">
          {getCategoryLabel(locale, categoryInfo.group)}
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300 md:text-base">
          {dictionary.emojiCountLabel(categoryInfo.count)}
        </p>
      </section>

      <EmojiGrid locale={locale} emojis={emojis} showCategory={false} />
    </div>
  );
}
