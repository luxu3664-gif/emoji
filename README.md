# Emoji Atlas (Next.js)

一个基于 Next.js App Router 的 SEO 友好 Emoji 网站。

## 功能

- 全量 emoji 目录（含常用组合与区域旗帜）
- 分类页：`/categories`、`/categories/[category]`
- Trending 页：`/trending`（24h / 7d / 30d / 全部）
- Emoji 详情页：`/emoji/[code]`
- 点击 emoji 复制 + toast 提示（Copied）
- 移动端 / PC 自适应科技感 UI
- SEO 支持：metadata、sitemap、robots、结构化路由

## 本地启动

```bash
npm install
npm run dev
```

打开 <http://localhost:3000>

## 目录

- `app/`：Next.js 页面与路由
- `components/`：UI 组件
- `lib/emoji-data.js`：emoji 数据与分类逻辑
- `lib/client-utils.js`：复制、toast、trending 本地统计逻辑
