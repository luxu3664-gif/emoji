"use client";

import Link from "next/link";

import { CopyEmojiTrigger } from "@/src/components/copy-emoji-trigger";
import { type EmojiItem } from "@/src/lib/emoji-data";
import { getCategoryLabel, getDictionary, type Locale } from "@/src/lib/i18n";

type EmojiCardProps = {
  emoji: EmojiItem;
  locale: Locale;
  showCategory?: boolean;
};

export function EmojiCard({ emoji, locale, showCategory = true }: EmojiCardProps) {
  const dictionary = getDictionary(locale);
  const categoryLabel = getCategoryLabel(locale, emoji.group);

  return (
    <article className="group rounded-2xl border border-slate-700/60 bg-slate-900/70 p-3 shadow-[0_15px_45px_-35px_rgba(56,189,248,0.8)] transition hover:-translate-y-0.5 hover:border-sky-400/50 hover:bg-slate-900">
      <div className="flex items-start justify-between gap-2">
        <CopyEmojiTrigger
          emoji={emoji.char}
          copyFailedText={dictionary.copyFailed}
          ariaLabel={`${dictionary.copy} ${emoji.name}`}
          className="grid h-14 w-14 place-items-center rounded-xl border border-slate-700 bg-slate-950 text-3xl transition hover:border-sky-400 hover:bg-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
        >
          <span>{emoji.char}</span>
        </CopyEmojiTrigger>
        <Link
          href={`/${locale}/emoji/${emoji.slug}`}
          className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-200 transition hover:border-sky-400 hover:text-sky-200"
        >
          {dictionary.viewDetails}
        </Link>
      </div>

      <div className="mt-3 space-y-1">
        <p className="line-clamp-2 text-sm font-semibold text-slate-100">{emoji.name}</p>
        <p className="text-[11px] uppercase tracking-[0.18em] text-slate-500">{emoji.slug}</p>
        {showCategory ? (
          <Link
            href={`/${locale}/categories/${emoji.categorySlug}`}
            className="mt-2 inline-flex rounded-full border border-slate-700 bg-slate-950/80 px-2.5 py-1 text-[11px] text-slate-300 transition hover:border-sky-400 hover:text-sky-200"
          >
            {categoryLabel}
          </Link>
        ) : null}
      </div>
    </article>
  );
}
