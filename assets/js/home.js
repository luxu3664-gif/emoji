import {
  filterEmoji,
  getCategoryStats,
  SEO,
  summarizeCatalog,
} from "../../data/emojis.js";
import {
  getTrendingEmoji,
  initSharedUI,
  renderEmojiGrid,
  copyEmoji,
  showToast,
} from "./app.js";

initSharedUI("home");

const summary = summarizeCatalog();

const totalNode = document.getElementById("stat-total");
const categoryNode = document.getElementById("stat-categories");
const updateNode = document.getElementById("stat-updated");
const catalogCountNode = document.getElementById("catalog-count");

if (totalNode) totalNode.textContent = summary.total.toLocaleString("en-US");
if (categoryNode) categoryNode.textContent = summary.categoryCount.toString();
if (updateNode) updateNode.textContent = summary.lastUpdated;
if (catalogCountNode) catalogCountNode.textContent = `${summary.total.toLocaleString("en-US")} 个 emoji`;

document.title = `Emoji Atlas | ${SEO.titleSuffix}`;

const keywordInput = document.getElementById("home-search");
const categoryChips = document.getElementById("home-categories");
const gridContainer = document.getElementById("home-grid");
const resultHint = document.getElementById("home-result-hint");
const trendingList = document.getElementById("home-trending-list");

const state = {
  keyword: "",
  category: "all",
};

function renderCategoryChips() {
  const categories = getCategoryStats();
  const fragment = document.createDocumentFragment();

  const allChip = document.createElement("button");
  allChip.type = "button";
  allChip.className = "chip active";
  allChip.dataset.category = "all";
  allChip.textContent = `全部 (${summary.total.toLocaleString("en-US")})`;
  fragment.appendChild(allChip);

  categories.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chip";
    button.dataset.category = item.key;
    button.textContent = `${item.name} (${item.count.toLocaleString("en-US")})`;
    fragment.appendChild(button);
  });

  categoryChips.appendChild(fragment);

  categoryChips.addEventListener("click", (event) => {
    const target = event.target.closest("button[data-category]");
    if (!target) return;

    state.category = target.dataset.category;
    [...categoryChips.querySelectorAll("button")].forEach((button) => {
      button.classList.toggle("active", button === target);
    });

    renderGrid();
  });
}

function renderGrid() {
  const all = filterEmoji({
    keyword: state.keyword,
    category: state.category,
  });

  const preview = all.slice(0, 180);
  renderEmojiGrid(gridContainer, preview, { showCodepoint: false, showDetailLink: true });

  if (resultHint) {
    if (!all.length) {
      resultHint.textContent = "暂无匹配结果";
    } else {
      const partial = all.length > preview.length ? `，展示前 ${preview.length} 个` : "";
      resultHint.textContent = `共 ${all.length.toLocaleString("en-US")} 个结果${partial}`;
    }
  }
}

function renderTrendingPreview() {
  const list = getTrendingEmoji({ scope: "7d", limit: 9 });
  trendingList.innerHTML = "";

  list.forEach((item, index) => {
    const li = document.createElement("li");
    li.className = "trending-item";
    li.innerHTML = `
      <span class="rank">#${index + 1}</span>
      <div class="meta">
        <strong>${item.emoji} ${item.name}</strong>
        <span>${item.category} · copied ${item.copyCount}</span>
      </div>
      <div style="display:flex; gap:0.35rem; align-items:center; flex-wrap:wrap; justify-content:flex-end;">
        <a class="chip" href="emoji.html?emoji=${encodeURIComponent(item.emoji)}" style="padding:0.28rem 0.58rem;">详情</a>
        <button class="btn ghost" data-copy="${item.emoji}" style="padding:0.38rem 0.62rem; font-size:0.78rem;">复制</button>
      </div>
    `;
    trendingList.appendChild(li);
  });
}

trendingList?.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-copy]");
  if (!button) return;

  const emoji = button.dataset.copy;
  const copied = await copyEmoji(emoji, { silent: true });
  if (copied) {
    showToast(`Copied ${emoji}，已加入趋势统计`);
    renderTrendingPreview();
  }
});

keywordInput?.addEventListener("input", (event) => {
  state.keyword = event.target.value;
  renderGrid();
});

renderCategoryChips();
renderGrid();
renderTrendingPreview();
