import {
  getAllEmoji,
  getEmojiByChar,
  getCategoryMeta,
  SEO,
} from "../../data/emojis.js";
import {
  copyEmoji,
  getTrendingEmoji,
  initSharedUI,
  renderEmojiGrid,
} from "./app.js";

initSharedUI("detail");

const query = new URLSearchParams(window.location.search);
const emojiChar = query.get("emoji") || "";

const bigEmoji = document.getElementById("detail-emoji");
const detailName = document.getElementById("detail-name");
const detailCode = document.getElementById("detail-code");
const detailCategory = document.getElementById("detail-category");
const detailHint = document.getElementById("detail-hint");
const detailCopyBtn = document.getElementById("detail-copy");
const relatedGrid = document.getElementById("detail-related-grid");
const relatedTitle = document.getElementById("detail-related-title");
const backLink = document.getElementById("detail-back");

function updateSeoForEmoji(item) {
  document.title = `${item.emoji} ${item.name} | ${SEO.titleSuffix}`;

  const description = `查看 ${item.emoji}（${item.name}）的分类、编码并一键复制到剪贴板。`;
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) {
    metaDescription.setAttribute("content", description);
  }

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) {
    ogTitle.setAttribute("content", `${item.emoji} ${item.name} | Emoji Atlas`);
  }

  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (ogDescription) {
    ogDescription.setAttribute("content", description);
  }
}

function renderNotFound() {
  const fallback = getTrendingEmoji({ scope: "7d", limit: 60 });
  document.title = `Emoji 未找到 | ${SEO.titleSuffix}`;

  bigEmoji.textContent = "🫥";
  detailName.textContent = "未找到对应 Emoji";
  detailCode.textContent = "请从分类或趋势页重新选择。";
  detailCategory.textContent = "-";
  detailHint.textContent = "这个参数可能无效，下面给你推荐当前热门的 emoji。";
  detailCopyBtn.hidden = true;
  backLink.href = "trending.html";
  backLink.textContent = "去 Trending 页面";
  relatedTitle.textContent = "热门推荐";
  renderEmojiGrid(relatedGrid, fallback, { showCodepoint: true, showDetailLink: true });
}

function renderDetail(item) {
  updateSeoForEmoji(item);

  bigEmoji.textContent = item.emoji;
  detailName.textContent = item.name;
  detailCode.textContent = `U+ ${item.codepoint}`;
  detailCategory.textContent = getCategoryMeta(item.category)?.name ?? item.category;
  detailHint.textContent = "点击复制可直接用于文案、社媒、产品页面和代码注释。";
  detailCopyBtn.hidden = false;

  backLink.href = `categories.html?category=${encodeURIComponent(item.category)}`;
  backLink.textContent = "返回此分类";

  detailCopyBtn.addEventListener("click", async () => {
    await copyEmoji(item.emoji);
  });

  const related = getAllEmoji()
    .filter((entry) => entry.category === item.category && entry.emoji !== item.emoji)
    .slice(0, 120);

  relatedTitle.textContent = `${getCategoryMeta(item.category)?.name ?? "同类"} 推荐`;
  renderEmojiGrid(relatedGrid, related, { showCodepoint: true, showDetailLink: true });
}

const target = emojiChar ? getEmojiByChar(emojiChar) : null;
if (!target) {
  renderNotFound();
} else {
  renderDetail(target);
}
