"use client";

import Link from "next/link";
import { useState } from "react";
import EmojiGrid from "@/components/EmojiGrid";
import { copyEmoji, getTrendingEmoji, sendToast } from "@/lib/client-utils";

function scopeLabel(scope) {
  if (scope === "24h") return "近 24 小时";
  if (scope === "7d") return "近 7 天";
  if (scope === "30d") return "近 30 天";
  return "全部历史";
}

export default function TrendingClient({ allEmoji }) {
  const [scope, setScope] = useState("7d");
  const [ranked, setRanked] = useState(() => getTrendingEmoji(allEmoji, { scope: "7d", limit: 120 }));

  const updateScope = (nextScope) => {
    setScope(nextScope);
    setRanked(getTrendingEmoji(allEmoji, { scope: nextScope, limit: 120 }));
  };

  const refresh = () => {
    setRanked(getTrendingEmoji(allEmoji, { scope, limit: 120 }));
  };

  return (
    <main className="container" style={{ paddingTop: "1.15rem" }}>
      <section className="glass-card">
        <h1 className="page-title">Trending Emoji 实时榜单</h1>
        <p className="lead" style={{ marginTop: "0.6rem" }}>
          榜单分值 = 基础流行度 + 复制行为热度。你复制任意 emoji 后，会即时影响榜单结果。
        </p>

        <div className="chips" style={{ marginTop: "0.95rem" }}>
          {[
            { key: "24h", label: "24h" },
            { key: "7d", label: "7d" },
            { key: "30d", label: "30d" },
            { key: "all", label: "全部" },
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              className={`chip ${scope === item.key ? "active" : ""}`}
              onClick={() => updateScope(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <p className="section-subtitle" style={{ marginTop: "0.7rem" }}>
          {scopeLabel(scope)} 热门数据，综合基础热度与真实复制行为。
        </p>
      </section>

      <section className="section layout-with-sidebar">
        <aside className="sidebar glass-card">
          <h2 className="section-title">榜单说明</h2>
          <p className="section-subtitle">
            1. 点击榜单中的复制按钮会写入本地热度。 2. 支持多时间窗口切换。 3. 更适合运营和内容团队追踪表达趋势。
          </p>
          <div className="chips" style={{ marginTop: "0.8rem" }}>
            <Link className="chip" href="/categories">
              去分类页筛选
            </Link>
            <Link className="chip" href="/">
              返回首页
            </Link>
          </div>
        </aside>

        <section className="glass-card">
          <div className="section-header">
            <h2 className="section-title">Top 30</h2>
            <span className="score-pill">实时刷新</span>
          </div>

          <ol className="trending-list">
            {ranked.slice(0, 30).map((item, index) => (
              <li key={item.slug} className="trending-item">
                <span className="rank">#{index + 1}</span>
                <div className="meta">
                  <strong>
                    {item.emoji} {item.name}
                  </strong>
                  <span>
                    {item.category} · copied {item.copyCount} · score {Math.round(item.trendScore)}
                  </span>
                </div>

                <div style={{ display: "flex", gap: "0.35rem", alignItems: "center", flexWrap: "wrap" }}>
                  <Link className="chip" href={`/emoji/${item.slug}`} style={{ padding: "0.28rem 0.55rem" }}>
                    详情
                  </Link>
                  <button
                    className="btn ghost"
                    style={{ padding: "0.35rem 0.55rem", fontSize: "0.75rem" }}
                    type="button"
                    onClick={async () => {
                      const copied = await copyEmoji(item.emoji, { silent: true });
                      if (copied) {
                        sendToast(`Copied ${item.emoji}，趋势已刷新`);
                        refresh();
                      }
                    }}
                  >
                    复制
                  </button>
                </div>
              </li>
            ))}
          </ol>

          <div className="section-header" style={{ marginTop: "1rem" }}>
            <h2 className="section-title">热门网格</h2>
            <span className="section-subtitle">点击任意 emoji 复制</span>
          </div>

          <EmojiGrid items={ranked.slice(0, 80)} showDetailLink onCopied={refresh} />
        </section>
      </section>
    </main>
  );
}
