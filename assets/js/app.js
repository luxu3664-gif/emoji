import { getAllEmoji } from "../../data/emojis.js";

const COPY_COUNT_KEY = "emoji_atlas_copy_counts_v1";
const COPY_EVENTS_KEY = "emoji_atlas_copy_events_v1";
const EVENT_LIMIT = 5000;

let toastTimer = null;

export function initSharedUI(currentPage = "") {
  const navLinks = document.querySelectorAll("[data-nav]");
  navLinks.forEach((link) => {
    if (link.dataset.nav === currentPage) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  const yearNode = document.querySelector("[data-year]");
  if (yearNode) {
    yearNode.textContent = new Date().getFullYear();
  }
}

export function showToast(message, type = "success") {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.dataset.type = type;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 1700);
}

async function copyText(value) {
  if (!value) return false;

  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(value);
    return true;
  }

  const textArea = document.createElement("textarea");
  textArea.value = value;
  textArea.setAttribute("readonly", "");
  textArea.style.position = "fixed";
  textArea.style.left = "-9999px";
  document.body.appendChild(textArea);
  textArea.select();

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } finally {
    document.body.removeChild(textArea);
  }

  return copied;
}

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage errors (private mode or quota full)
  }
}

function recordCopy(emoji) {
  const counts = loadJson(COPY_COUNT_KEY, {});
  counts[emoji] = (counts[emoji] ?? 0) + 1;
  saveJson(COPY_COUNT_KEY, counts);

  const events = loadJson(COPY_EVENTS_KEY, []);
  events.push({ emoji, at: Date.now() });
  if (events.length > EVENT_LIMIT) {
    events.splice(0, events.length - EVENT_LIMIT);
  }
  saveJson(COPY_EVENTS_KEY, events);
}

export function getCopyCounts() {
  return loadJson(COPY_COUNT_KEY, {});
}

export function getCopyEvents() {
  return loadJson(COPY_EVENTS_KEY, []);
}

export async function copyEmoji(emoji, options = {}) {
  try {
    const copied = await copyText(emoji);
    if (!copied) {
      throw new Error("copy failed");
    }

    recordCopy(emoji);
    if (!options.silent) {
      showToast(`Copied ${emoji} 到剪贴板`);
    }
    return true;
  } catch {
    if (!options.silent) {
      showToast("复制失败，请手动复制", "error");
    }
    return false;
  }
}

function timeWindowMs(scope) {
  if (scope === "24h") return 24 * 60 * 60 * 1000;
  if (scope === "7d") return 7 * 24 * 60 * 60 * 1000;
  if (scope === "30d") return 30 * 24 * 60 * 60 * 1000;
  return Number.POSITIVE_INFINITY;
}

export function getTrendingEmoji({ scope = "7d", limit = 120 } = {}) {
  const now = Date.now();
  const windowMs = timeWindowMs(scope);
  const events = getCopyEvents();
  const weighted = new Map();

  events.forEach((event) => {
    const age = now - event.at;
    if (age > windowMs) return;

    const ageHours = age / (1000 * 60 * 60);
    const decay = Math.max(0.2, 1 - ageHours / (scope === "24h" ? 24 : 168));
    const score = 5 + 10 * decay;
    weighted.set(event.emoji, (weighted.get(event.emoji) ?? 0) + score);
  });

  const counts = getCopyCounts();

  const ranked = getAllEmoji().map((item) => {
    const copyCount = counts[item.emoji] ?? 0;
    const weightedScore = weighted.get(item.emoji) ?? 0;
    const trendScore = item.baseScore + weightedScore + copyCount * 1.8;

    return {
      ...item,
      copyCount,
      trendScore,
    };
  });

  ranked.sort((left, right) => right.trendScore - left.trendScore);
  return ranked.slice(0, limit);
}

export function makeEmojiCard(item, { showCodepoint = false, showDetailLink = false } = {}) {
  const wrapper = document.createElement("div");
  wrapper.style.display = "grid";
  wrapper.style.gap = "0.32rem";

  const button = document.createElement("button");
  button.type = "button";
  button.className = "emoji-card";
  button.setAttribute("aria-label", `${item.name}，点击复制`);
  button.title = `${item.name} | 点击复制`;
  button.innerHTML = `<span class="emoji">${item.emoji}</span>${
    showCodepoint ? `<span class="tag">${item.codepoint.split(" ")[0]}</span>` : ""
  }`;

  button.addEventListener("click", async () => {
    await copyEmoji(item.emoji);
  });

  wrapper.appendChild(button);

  if (showDetailLink) {
    const link = document.createElement("a");
    link.className = "chip";
    link.style.padding = "0.2rem 0.55rem";
    link.style.fontSize = "0.73rem";
    link.style.textAlign = "center";
    link.href = `emoji.html?emoji=${encodeURIComponent(item.emoji)}`;
    link.textContent = "详情";
    wrapper.appendChild(link);
  }

  return wrapper;
}

export function renderEmojiGrid(container, list, options = {}) {
  container.innerHTML = "";
  if (!list.length) {
    container.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1">没有匹配结果，试试换个关键词。</div>`;
    return;
  }

  const fragment = document.createDocumentFragment();
  list.forEach((item) => {
    fragment.appendChild(makeEmojiCard(item, options));
  });

  container.appendChild(fragment);
}

export function toPercent(value) {
  return `${Math.max(0, Math.min(100, value)).toFixed(0)}%`;
}
