import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { categories } from "@/src/lib/emoji-data";
import {
  getCategoryLabel,
  getDictionary,
  isLocale,
  type Locale,
} from "@/src/lib/i18n";
import { createPageMetadata } from "@/src/lib/seo";

type CategoriesPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: CategoriesPageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "en";
  const dictionary = getDictionary(locale);

  return createPageMetadata({
    locale,
    pathSuffix: "/categories",
    title: `${dictionary.categoriesTitle} | ${dictionary.siteName}`,
    description: dictionary.categoriesDescription,
  });
}

export default async function CategoriesPage({ params }: CategoriesPageProps) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) {
    notFound();
  }

  const locale = localeParam as Locale;
  const dictionary = getDictionary(locale);

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-700/70 bg-slate-900/80 p-5 md:p-7">
        <h1 className="text-2xl font-bold text-white md:text-3xl">{dictionary.categoriesTitle}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300 md:text-base">
          {dictionary.categoriesDescription}
        </p>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/${locale}/categories/${category.slug}`}
            className="group rounded-3xl border border-slate-700 bg-slate-900/75 p-5 shadow-[0_20px_65px_-45px_rgba(56,189,248,0.85)] transition hover:-translate-y-1 hover:border-sky-400/60"
          >
            <div className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-100">
                {getCategoryLabel(locale, category.group)}
              </h2>
              <p className="text-sm text-slate-300">{dictionary.emojiCountLabel(category.count)}</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 text-2xl">
              {category.sample.map((emoji, index) => (
                <span
                  key={`${category.slug}-${index}`}
                  className="grid h-11 w-11 place-items-center rounded-xl border border-slate-700 bg-slate-950/70"
                >
                  {emoji}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
