import {
  filterEmoji,
  getCategoryMeta,
  getCategoryStats,
  SEO,
} from "../../data/emojis.js";
import {
  getCopyCounts,
  initSharedUI,
  renderEmojiGrid,
} from "./app.js";

initSharedUI("categories");
document.title = `Emoji 分类浏览 | ${SEO.titleSuffix}`;

const query = new URLSearchParams(window.location.search);
const validCategoryKeys = new Set(["all", ...getCategoryStats().map((item) => item.key)]);
const requestedCategory = query.get("category") || "all";
const initialCategory = validCategoryKeys.has(requestedCategory) ? requestedCategory : "all";

const categoryList = document.getElementById("category-list");
const searchInput = document.getElementById("category-search");
const sortSelect = document.getElementById("category-sort");
const grid = document.getElementById("category-grid");
const resultHint = document.getElementById("category-result-hint");
const pageTitle = document.getElementById("category-title");
const pageDesc = document.getElementById("category-desc");
const loadMoreBtn = document.getElementById("category-load-more");

const state = {
  category: initialCategory,
  keyword: "",
  sort: "popular",
  visible: 260,
};

let filteredCache = [];

function readSortValue(item, copyCounts) {
  if (state.sort === "copy") {
    return (copyCounts[item.emoji] ?? 0) * 100 + item.baseScore;
  }
  return item.baseScore;
}

function sortItems(list) {
  if (state.sort === "unicode") {
    return [...list].sort((left, right) => {
      const leftCode = parseInt(left.codepoint.split(" ")[0], 16);
      const rightCode = parseInt(right.codepoint.split(" ")[0], 16);
      return leftCode - rightCode;
    });
  }

  const copyCounts = getCopyCounts();
  return [...list].sort((left, right) => readSortValue(right, copyCounts) - readSortValue(left, copyCounts));
}

function syncRoute() {
  const params = new URLSearchParams(window.location.search);
  if (state.category === "all") {
    params.delete("category");
  } else {
    params.set("category", state.category);
  }

  const next = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ""}`;
  window.history.replaceState({}, "", next);
}

function renderSidebar() {
  const stats = getCategoryStats();
  categoryList.innerHTML = "";

  const total = stats.reduce((acc, item) => acc + item.count, 0);
  const allButton = document.createElement("button");
  allButton.type = "button";
  allButton.className = `category-item ${state.category === "all" ? "active" : ""}`;
  allButton.dataset.category = "all";
  allButton.innerHTML = `<strong>全部 Emoji</strong><span>${total.toLocaleString("en-US")}</span>`;
  categoryList.appendChild(allButton);

  stats.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `category-item ${state.category === item.key ? "active" : ""}`;
    button.dataset.category = item.key;
    button.innerHTML = `<strong>${item.name}</strong><span>${item.count.toLocaleString("en-US")}</span>`;
    categoryList.appendChild(button);
  });
}

function updatePageIntro() {
  const category = getCategoryMeta(state.category);
  pageTitle.textContent = category?.name ?? "全部 Emoji";
  pageDesc.textContent = category?.description ?? "浏览完整 emoji 目录";
}

function renderGrid() {
  const list = filterEmoji({
    category: state.category,
    keyword: state.keyword,
  });

  filteredCache = sortItems(list);

  const visible = filteredCache.slice(0, state.visible);
  renderEmojiGrid(grid, visible, { showCodepoint: true, showDetailLink: true });

  const hiddenCount = Math.max(0, filteredCache.length - visible.length);
  if (resultHint) {
    if (!filteredCache.length) {
      resultHint.textContent = "没有匹配结果";
    } else {
      resultHint.textContent = `共 ${filteredCache.length.toLocaleString("en-US")} 个结果，当前展示 ${visible.length.toLocaleString("en-US")} 个`;
    }
  }

  if (loadMoreBtn) {
    loadMoreBtn.hidden = hiddenCount === 0;
    loadMoreBtn.textContent = hiddenCount ? `继续加载 ${Math.min(220, hiddenCount)} 个` : "已全部显示";
  }
}

categoryList.addEventListener("click", (event) => {
  const target = event.target.closest("button[data-category]");
  if (!target) return;

  state.category = target.dataset.category;
  state.visible = 260;
  renderSidebar();
  updatePageIntro();
  syncRoute();
  renderGrid();
});

searchInput?.addEventListener("input", (event) => {
  state.keyword = event.target.value;
  state.visible = 260;
  renderGrid();
});

sortSelect?.addEventListener("change", (event) => {
  state.sort = event.target.value;
  renderGrid();
});

loadMoreBtn?.addEventListener("click", () => {
  state.visible += 220;
  renderGrid();
});

renderSidebar();
updatePageIntro();
renderGrid();
