"use client";

import Link from "next/link";
import EmojiGrid from "@/components/EmojiGrid";
import { copyEmoji } from "@/lib/client-utils";

export default function EmojiDetailClient({ item, related, fallback }) {
  if (!item) {
    return (
      <main className="container" style={{ paddingTop: "1.15rem" }}>
        <section className="glass-card detail-hero">
          <Link className="chip" href="/trending" style={{ display: "inline-flex", marginBottom: "0.8rem" }}>
            去 Trending 页面
          </Link>

          <div className="detail-main">
            <span className="big-emoji">🫥</span>
            <h1 className="page-title" style={{ fontSize: "1.5rem" }}>
              未找到对应 Emoji
            </h1>
            <div className="meta-row">
              <span className="badge">参数无效</span>
              <span className="mono">请从分类或趋势页重新选择</span>
            </div>
            <p className="lead" style={{ marginTop: "0.2rem", maxWidth: "56ch" }}>
              下面是当前热门推荐，点击可复制。
            </p>
          </div>
        </section>

        <section className="section glass-card">
          <div className="section-header">
            <h2 className="section-title">热门推荐</h2>
            <Link className="btn ghost" href="/categories">
              去分类页
            </Link>
          </div>
          <EmojiGrid items={fallback} showCodepoint showDetailLink />
        </section>
      </main>
    );
  }

  return (
    <main className="container" style={{ paddingTop: "1.15rem" }}>
      <section className="glass-card detail-hero">
        <Link
          className="chip"
          href={item.category === "all" ? "/categories" : `/categories/${item.category}`}
          style={{ display: "inline-flex", marginBottom: "0.8rem" }}
        >
          返回此分类
        </Link>

        <div className="detail-main">
          <span className="big-emoji">{item.emoji}</span>
          <h1 className="page-title" style={{ fontSize: "1.5rem" }}>
            {item.name}
          </h1>
          <div className="meta-row">
            <span className="badge">{item.category}</span>
            <span className="mono">U+ {item.codepoint}</span>
          </div>
          <p className="lead" style={{ marginTop: "0.2rem", maxWidth: "56ch" }}>
            点击复制可直接用于文案、社媒、产品页面和代码注释。
          </p>
          <button
            className="btn"
            type="button"
            onClick={async () => {
              await copyEmoji(item.emoji);
            }}
          >
            复制这个 Emoji
          </button>
        </div>
      </section>

      <section className="section glass-card">
        <div className="section-header">
          <h2 className="section-title">同类推荐</h2>
          <Link className="btn ghost" href="/trending">
            看热门趋势
          </Link>
        </div>
        <EmojiGrid items={related} showCodepoint showDetailLink />
      </section>
    </main>
  );
}
