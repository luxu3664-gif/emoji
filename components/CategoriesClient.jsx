"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import EmojiGrid from "@/components/EmojiGrid";
import { getCopyCounts } from "@/lib/client-utils";

function sortByUnicodeAsc(list) {
  return [...list].sort((left, right) => {
    const leftCode = parseInt(left.codepoint.split(" ")[0], 16);
    const rightCode = parseInt(right.codepoint.split(" ")[0], 16);
    return leftCode - rightCode;
  });
}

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

export default function CategoriesClient({
  allEmoji,
  categoryStats,
  initialCategory,
  title,
  description,
}) {
  const router = useRouter();

  const [category, setCategory] = useState(initialCategory);
  const [keyword, setKeyword] = useState("");
  const [sort, setSort] = useState("popular");
  const [visible, setVisible] = useState(260);

  const categoryButtons = useMemo(() => {
    const total = categoryStats.reduce((acc, item) => acc + item.count, 0);
    return [
      { key: "all", name: "全部 Emoji", count: total },
      ...categoryStats.map((item) => ({ key: item.key, name: item.name, count: item.count })),
    ];
  }, [categoryStats]);

  const filtered = useMemo(() => {
    const base = allEmoji.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      return matchesKeyword(item, keyword);
    });

    if (sort === "unicode") {
      return sortByUnicodeAsc(base);
    }

    const copyCounts = getCopyCounts();
    return [...base].sort((left, right) => {
      const leftScore =
        sort === "copy" ? (copyCounts[left.emoji] ?? 0) * 100 + left.baseScore : left.baseScore;
      const rightScore =
        sort === "copy" ? (copyCounts[right.emoji] ?? 0) * 100 + right.baseScore : right.baseScore;
      return rightScore - leftScore;
    });
  }, [allEmoji, category, keyword, sort]);

  const visibleItems = filtered.slice(0, visible);
  const hiddenCount = Math.max(0, filtered.length - visibleItems.length);

  const onCategoryChange = (nextCategory) => {
    setCategory(nextCategory);
    setVisible(260);
    if (nextCategory === "all") {
      router.replace("/categories");
    } else {
      router.replace(`/categories/${nextCategory}`);
    }
  };

  return (
    <main className="container" style={{ paddingTop: "1.15rem" }}>
      <section className="glass-card">
        <h1 className="page-title">{title}</h1>
        <p className="lead" style={{ marginTop: "0.6rem" }}>
          {description}
        </p>

        <div className="controls">
          <div className="search-row">
            <input
              className="search-input"
              placeholder="输入关键词（例如 heart / rocket / 1F602）"
              aria-label="搜索分类 emoji"
              value={keyword}
              onChange={(event) => {
                setKeyword(event.target.value);
                setVisible(260);
              }}
            />

            <select
              className="select-input"
              aria-label="排序方式"
              style={{ maxWidth: "220px" }}
              value={sort}
              onChange={(event) => setSort(event.target.value)}
            >
              <option value="popular">按流行度</option>
              <option value="copy">按复制次数</option>
              <option value="unicode">按 Unicode 编码</option>
            </select>
          </div>
        </div>
      </section>

      <section className="section layout-with-sidebar">
        <aside className="sidebar glass-card">
          <h2 className="section-title" style={{ marginBottom: "0.2rem" }}>
            分类导航
          </h2>
          <p className="section-subtitle">点击分类立即筛选。</p>
          <div className="category-list" aria-label="Emoji 分类列表">
            {categoryButtons.map((item) => (
              <button
                key={item.key}
                type="button"
                className={`category-item ${category === item.key ? "active" : ""}`}
                onClick={() => onCategoryChange(item.key)}
              >
                <strong>{item.name}</strong>
                <span>{item.count.toLocaleString("en-US")}</span>
              </button>
            ))}
          </div>
        </aside>

        <section className="glass-card">
          <div className="section-header">
            <h2 className="section-title">结果列表</h2>
            <Link className="btn ghost" href="/trending">
              看 Trending
            </Link>
          </div>

          <p className="section-subtitle" style={{ marginBottom: "0.7rem" }}>
            {filtered.length
              ? `共 ${filtered.length.toLocaleString("en-US")} 个结果，当前展示 ${visibleItems.length.toLocaleString(
                  "en-US"
                )} 个`
              : "没有匹配结果"}
          </p>

          <EmojiGrid items={visibleItems} showCodepoint showDetailLink />

          <div style={{ marginTop: "0.85rem", display: "flex", justifyContent: "center" }}>
            <button
              className="btn"
              type="button"
              hidden={!hiddenCount}
              onClick={() => setVisible((prev) => prev + 220)}
            >
              继续加载 {hiddenCount ? Math.min(220, hiddenCount) : ""} 个
            </button>
          </div>
        </section>
      </section>
    </main>
  );
}
