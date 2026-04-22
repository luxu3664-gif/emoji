"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";

import { EmojiCard } from "@/src/components/emoji-card";
import { type EmojiItem } from "@/src/lib/emoji-data";
import { getDictionary, type Locale } from "@/src/lib/i18n";

type EmojiGridProps = {
  locale: Locale;
  emojis: EmojiItem[];
  initialQuery?: string;
  showCategory?: boolean;
};

const PAGE_STEP = 180;

export function EmojiGrid({
  locale,
  emojis,
  initialQuery = "",
  showCategory = true,
}: EmojiGridProps) {
  const dictionary = getDictionary(locale);
  const [query, setQuery] = useState(initialQuery);
  const [visibleCount, setVisibleCount] = useState(PAGE_STEP);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredEmojis = useMemo(() => {
    if (!normalizedQuery) {
      return emojis;
    }

    return emojis.filter((emoji) => emoji.searchText.includes(normalizedQuery));
  }, [emojis, normalizedQuery]);

  const visibleEmojis = filteredEmojis.slice(0, visibleCount);

  return (
    <section className="space-y-5">
      <div className="space-y-3 rounded-3xl border border-slate-700/70 bg-slate-900/75 p-4 shadow-[0_20px_60px_-30px_rgba(14,165,233,0.85)]">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{dictionary.tapToCopy}</p>
        <label className="flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-950/80 px-3 py-2.5">
          <Search size={16} className="text-sky-300/80" />
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setVisibleCount(PAGE_STEP);
            }}
            placeholder={dictionary.searchPlaceholder}
            className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 outline-none"
          />
        </label>
        <p className="text-xs text-slate-300">
          {dictionary.showingResults(visibleEmojis.length, filteredEmojis.length)}
        </p>
      </div>

      {filteredEmojis.length > 0 ? (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {visibleEmojis.map((emoji) => (
              <EmojiCard
                key={emoji.slug}
                locale={locale}
                emoji={emoji}
                showCategory={showCategory}
              />
            ))}
          </div>
          {visibleCount < filteredEmojis.length ? (
            <div className="flex justify-center pt-1">
              <button
                type="button"
                onClick={() => setVisibleCount((count) => count + PAGE_STEP)}
                className="rounded-full border border-sky-400/60 bg-slate-900 px-5 py-2 text-sm font-medium text-sky-200 transition hover:bg-sky-500 hover:text-white"
              >
                {dictionary.loadMore}
              </button>
            </div>
          ) : null}
        </>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/60 p-6 text-center text-sm text-slate-300">
          {dictionary.searchNoResults}
        </div>
      )}
    </section>
  );
}
