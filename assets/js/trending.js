import { SEO } from "../../data/emojis.js";
import {
  copyEmoji,
  getTrendingEmoji,
  initSharedUI,
  makeEmojiCard,
  showToast,
} from "./app.js";

initSharedUI("trending");
document.title = `Emoji Trending | ${SEO.titleSuffix}`;

const chips = document.getElementById("trending-scope");
const listNode = document.getElementById("trending-list");
const gridNode = document.getElementById("trending-grid");
const hintNode = document.getElementById("trending-hint");

const state = {
  scope: "7d",
};

function scopeLabel(scope) {
  if (scope === "24h") return "近 24 小时";
  if (scope === "7d") return "近 7 天";
  if (scope === "30d") return "近 30 天";
  return "全部历史";
}

function renderList() {
  const ranked = getTrendingEmoji({ scope: state.scope, limit: 120 });
  listNode.innerHTML = "";
  gridNode.innerHTML = "";

  const topList = ranked.slice(0, 30);
  topList.forEach((item, index) => {
    const li = document.createElement("li");
    li.className = "trending-item";
    li.innerHTML = `
      <span class="rank">#${index + 1}</span>
      <div class="meta">
        <strong>${item.emoji} ${item.name}</strong>
        <span>${item.category} · copied ${item.copyCount} · score ${Math.round(item.trendScore)}</span>
      </div>
      <div style="display:flex; gap:0.35rem; align-items:center; justify-content:flex-end; flex-wrap:wrap;">
        <a class="chip" href="emoji.html?emoji=${encodeURIComponent(item.emoji)}" style="padding:0.28rem 0.55rem;">详情</a>
        <button class="btn ghost" data-copy="${item.emoji}" style="padding:0.35rem 0.55rem; font-size:0.75rem;">复制</button>
      </div>
    `;
    listNode.appendChild(li);
  });

  ranked.slice(0, 80).forEach((item) => {
    const card = makeEmojiCard(item, { showCodepoint: false, showDetailLink: true });
    gridNode.appendChild(card);
  });

  hintNode.textContent = `${scopeLabel(state.scope)} 热门数据，综合基础热度与真实复制行为。`;
}

chips?.addEventListener("click", (event) => {
  const target = event.target.closest("button[data-scope]");
  if (!target) return;

  state.scope = target.dataset.scope;
  [...chips.querySelectorAll("button")].forEach((node) => {
    node.classList.toggle("active", node === target);
  });
  renderList();
});

listNode?.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-copy]");
  if (!button) return;

  const emoji = button.dataset.copy;
  const copied = await copyEmoji(emoji, { silent: true });
  if (copied) {
    showToast(`Copied ${emoji}，趋势已刷新`);
    renderList();
  }
});

renderList();
