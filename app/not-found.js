import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container" style={{ paddingTop: "1.15rem" }}>
      <section className="glass-card detail-hero">
        <div className="detail-main">
          <span className="big-emoji">🧭</span>
          <h1 className="page-title" style={{ fontSize: "1.5rem" }}>
            页面未找到
          </h1>
          <p className="lead" style={{ marginTop: "0.2rem", maxWidth: "56ch" }}>
            这个链接可能已失效。你可以返回首页、分类页或 Trending 页面继续浏览。
          </p>
          <div className="chips">
            <Link className="chip" href="/">
              返回首页
            </Link>
            <Link className="chip" href="/categories">
              打开分类页
            </Link>
            <Link className="chip" href="/trending">
              查看 Trending
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
