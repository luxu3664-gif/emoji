import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CopyEmojiTrigger } from "@/src/components/copy-emoji-trigger";
import { EmojiCard } from "@/src/components/emoji-card";
import { getEmojiBySlug, getRelatedEmojis } from "@/src/lib/emoji-data";
import {
  getCategoryLabel,
  getDictionary,
  isLocale,
  type Locale,
} from "@/src/lib/i18n";
import { createPageMetadata } from "@/src/lib/seo";

type EmojiDetailPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

function toCodepointLabel(value: string) {
  return Array.from(value)
    .map((char) => char.codePointAt(0)?.toString(16).toUpperCase())
    .filter(Boolean)
    .map((part) => `U+${part}`)
    .join(" ");
}

export async function generateMetadata({ params }: EmojiDetailPageProps): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "en";
  const dictionary = getDictionary(locale);
  const emoji = getEmojiBySlug(slug);

  if (!emoji) {
    return createPageMetadata({
      locale,
      title: dictionary.siteName,
      description: dictionary.metaDescription,
    });
  }

  return createPageMetadata({
    locale,
    pathSuffix: `/emoji/${emoji.slug}`,
    title: `${emoji.char} ${emoji.name} | ${dictionary.emojiDetails}`,
    description: `${emoji.name}. ${dictionary.unicodeVersion}: ${emoji.unicodeVersion}. ${dictionary.emojiVersion}: ${emoji.emojiVersion}.`,
  });
}

export default async function EmojiDetailPage({ params }: EmojiDetailPageProps) {
  const { locale: localeParam, slug } = await params;
  if (!isLocale(localeParam)) {
    notFound();
  }

  const locale = localeParam as Locale;
  const dictionary = getDictionary(locale);
  const emoji = getEmojiBySlug(slug);
  if (!emoji) {
    notFound();
  }

  const relatedEmojis = getRelatedEmojis(slug, 10);
  const categoryLabel = getCategoryLabel(locale, emoji.group);

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-sky-500/20 bg-gradient-to-br from-slate-900/95 via-slate-900/85 to-cyan-950/30 p-6 shadow-[0_20px_80px_-45px_rgba(56,189,248,0.9)] md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="space-y-4">
            <Link
              href={`/${locale}/categories/${emoji.categorySlug}`}
              className="inline-flex rounded-full border border-slate-700 bg-slate-950/60 px-3 py-1 text-xs text-slate-300 transition hover:border-sky-400 hover:text-sky-200"
            >
              ← {dictionary.backToCategory}
            </Link>
            <h1 className="text-3xl font-bold text-white md:text-5xl">
              {emoji.char} {emoji.name}
            </h1>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">{emoji.slug}</p>
            <div className="inline-flex rounded-full border border-slate-700 bg-slate-950/70 px-3 py-1 text-xs text-slate-300">
              {categoryLabel}
            </div>
          </div>

          <CopyEmojiTrigger
            emoji={emoji.char}
            copyFailedText={dictionary.copyFailed}
            ariaLabel={`${dictionary.copy} ${emoji.name}`}
            className="grid h-28 w-28 place-items-center rounded-3xl border border-slate-600 bg-slate-950 text-6xl transition hover:border-sky-400 hover:shadow-[0_0_0_1px_rgba(56,189,248,0.45)]"
          >
            <span>{emoji.char}</span>
          </CopyEmojiTrigger>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-700 bg-slate-950/75 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{dictionary.unicodeVersion}</p>
            <p className="mt-2 text-sm font-semibold text-slate-100">{emoji.unicodeVersion}</p>
          </div>
          <div className="rounded-2xl border border-slate-700 bg-slate-950/75 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{dictionary.emojiVersion}</p>
            <p className="mt-2 text-sm font-semibold text-slate-100">{emoji.emojiVersion}</p>
          </div>
          <div className="rounded-2xl border border-slate-700 bg-slate-950/75 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{dictionary.skinToneSupport}</p>
            <p className="mt-2 text-sm font-semibold text-slate-100">
              {emoji.skinToneSupport ? dictionary.yes : dictionary.no}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-700 bg-slate-950/75 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Codepoint</p>
            <p className="mt-2 text-sm font-semibold text-slate-100">{toCodepointLabel(emoji.char)}</p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white">{dictionary.relatedEmoji}</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {relatedEmojis.map((item) => (
            <EmojiCard key={item.slug} locale={locale} emoji={item} showCategory={false} />
          ))}
        </div>
      </section>
    </div>
  );
}
