"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import EmojiGrid from "@/components/EmojiGrid";
import { useI18n } from "@/components/I18nProvider";
import { getTrendingEmoji, copyEmoji } from "@/lib/client-utils";

function matchesKeyword(item, keyword) {
  if (!keyword) return true;
  const normalized = keyword.trim().toLowerCase();
  if (!normalized) return true;

  return (
    item.emoji.includes(normalized) ||
    item.name.toLowerCase().includes(normalized) ||
    item.codepoint.toLowerCase().includes(normalized) ||
    item.keywords.join(" ").toLowerCase().includes(normalized)
  );
}

export default function HomeClient({ allEmoji, categories, summary }) {
  const { t, categoryName, formatNumber, formatDate } = useI18n();

  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("all");
  const [trending, setTrending] = useState(() => getTrendingEmoji(allEmoji, { scope: "7d", limit: 9 }));

  const filtered = useMemo(() => {
    return allEmoji.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      return matchesKeyword(item, keyword);
    });
  }, [allEmoji, category, keyword]);

  const preview = filtered.slice(0, 180);

  const categoryChips = useMemo(() => {
    return [
      {
        key: "all",
        name: categoryName("all"),
        count: summary.total,
      },
      ...categories.map((item) => ({
        key: item.key,
        name: categoryName(item.key),
        count: item.count,
      })),
    ];
  }, [categories, categoryName, summary.total]);

  const refreshTrending = () => {
    setTrending(getTrendingEmoji(allEmoji, { scope: "7d", limit: 9 }));
  };

  const resultText = filtered.length
    ? filtered.length > preview.length
      ? t("home.resultsLimit", { total: formatNumber(filtered.length), limit: formatNumber(preview.length) })
      : t("home.results", { total: formatNumber(filtered.length) })
    : t("home.noResults");

  return (
    <main className="container">
      <section className="hero">
        <article className="hero-card">
          <h1>{t("home.heroTitle")}</h1>
          <p className="lead">{t("home.heroDesc")}</p>

          <div className="kpi-list">
            <div className="kpi">
              <strong>{formatNumber(summary.total)}</strong>
              <span>{t("home.kpiTotal")}</span>
            </div>
            <div className="kpi">
              <strong>{summary.categoryCount}</strong>
              <span>{t("home.kpiCategories")}</span>
            </div>
            <div className="kpi">
              <strong>{formatDate(summary.lastUpdated)}</strong>
              <span>{t("home.kpiUpdated")}</span>
            </div>
          </div>
        </article>

        <aside className="quick-links">
          <article className="glass-card">
            <h2>{t("home.seoTitle")}</h2>
            <p>{t("home.seoDesc")}</p>
          </article>
          <article className="glass-card">
            <h2>{t("home.quickTitle")}</h2>
            <p>{t("home.quickDesc")}</p>
            <div className="chips" style={{ marginTop: "0.7rem" }}>
              <Link className="chip" href="/categories/smileys">
                {categoryName("smileys")}
              </Link>
              <Link className="chip" href="/categories/people">
                {categoryName("people")}
              </Link>
              <Link className="chip" href="/categories/symbols">
                {categoryName("symbols")}
              </Link>
              <Link className="chip" href="/trending">
                {t("home.quickTrending")}
              </Link>
            </div>
          </article>
        </aside>
      </section>

      <section className="section glass-card">
        <div className="section-header">
          <div>
            <h2 className="section-title">{t("home.searchTitle")}</h2>
            <p className="section-subtitle">
              {t("home.catalogCount", { count: formatNumber(summary.total) })}
            </p>
          </div>
          <Link className="btn ghost" href="/categories">
            {t("home.openCategories")}
          </Link>
        </div>

        <div className="controls">
          <div className="search-row">
            <input
              className="search-input"
              placeholder={t("home.searchPlaceholder")}
              aria-label={t("home.searchAria")}
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
            />
          </div>

          <div className="chips" aria-label={t("home.filterAria")}>
            {categoryChips.map((item) => (
              <button
                key={item.key}
                type="button"
                className={`chip ${category === item.key ? "active" : ""}`}
                onClick={() => setCategory(item.key)}
              >
                {item.name} ({formatNumber(item.count)})
              </button>
            ))}
          </div>
        </div>

        <p className="section-subtitle" style={{ marginBottom: "0.7rem" }}>
          {resultText}
        </p>

        <EmojiGrid items={preview} showDetailLink onCopied={refreshTrending} />
      </section>

      <section className="section glass-card">
        <div className="section-header">
          <div>
            <h2 className="section-title">{t("home.trendingTitle")}</h2>
            <p className="section-subtitle">{t("home.trendingDesc")}</p>
          </div>
          <Link className="btn" href="/trending">
            {t("home.openTrending")}
          </Link>
        </div>

        <ol className="trending-list">
          {trending.map((item, index) => (
            <li key={item.slug} className="trending-item">
              <span className="rank">#{index + 1}</span>
              <div className="meta">
                <strong>
                  {item.emoji} {item.name}
                </strong>
                <span>
                  {categoryName(item.category)} · {t("home.copiedCount", { count: formatNumber(item.copyCount) })}
                </span>
              </div>
              <div style={{ display: "flex", gap: "0.35rem", alignItems: "center", flexWrap: "wrap" }}>
                <Link className="chip" href={`/emoji/${item.slug}`} style={{ padding: "0.28rem 0.58rem" }}>
                  {t("common.detail")}
                </Link>
                <button
                  className="btn ghost"
                  style={{ padding: "0.38rem 0.62rem", fontSize: "0.78rem" }}
                  type="button"
                  onClick={async () => {
                    const copied = await copyEmoji(item.emoji);
                    if (copied) {
                      refreshTrending();
                    }
                  }}
                >
                  {t("common.copy")}
                </button>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
