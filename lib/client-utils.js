import { DEFAULT_LOCALE, LOCALE_STORAGE_KEY, normalizeLocale, translate } from "@/lib/i18n";

const COPY_COUNT_KEY = "emoji_atlas_copy_counts_v1";
const COPY_EVENTS_KEY = "emoji_atlas_copy_events_v1";
const EVENT_LIMIT = 5000;

function isBrowser() {
  return typeof window !== "undefined";
}

function loadJson(key, fallback) {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage errors in private mode.
  }
}

function dispatchToast(message, type = "success") {
  if (!isBrowser()) return;
  window.dispatchEvent(
    new CustomEvent("emoji-toast", {
      detail: { message, type },
    })
  );
}

function getActiveLocale() {
  if (!isBrowser()) return DEFAULT_LOCALE;
  const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
  const htmlLang = document?.documentElement?.lang;
  return normalizeLocale(stored || htmlLang || DEFAULT_LOCALE);
}

export function getCopyCounts() {
  return loadJson(COPY_COUNT_KEY, {});
}

export function getCopyEvents() {
  return loadJson(COPY_EVENTS_KEY, []);
}

function recordCopy(emoji) {
  const counts = getCopyCounts();
  counts[emoji] = (counts[emoji] ?? 0) + 1;
  saveJson(COPY_COUNT_KEY, counts);

  const events = getCopyEvents();
  events.push({ emoji, at: Date.now() });
  if (events.length > EVENT_LIMIT) {
    events.splice(0, events.length - EVENT_LIMIT);
  }
  saveJson(COPY_EVENTS_KEY, events);
}

async function copyText(value) {
  if (!value || !isBrowser()) return false;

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

export async function copyEmoji(emoji, { silent = false } = {}) {
  try {
    const copied = await copyText(emoji);
    if (!copied) throw new Error("copy failed");

    recordCopy(emoji);
    if (!silent) {
      const locale = getActiveLocale();
      dispatchToast(translate(locale, "toast.copied", { emoji }));
    }
    return true;
  } catch {
    if (!silent) {
      const locale = getActiveLocale();
      dispatchToast(translate(locale, "toast.copyFailed"), "error");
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

export function getTrendingEmoji(allEmoji, { scope = "7d", limit = 120 } = {}) {
  const now = Date.now();
  const windowMs = timeWindowMs(scope);
  const events = getCopyEvents();
  const weighted = new Map();

  events.forEach((event) => {
    const age = now - event.at;
    if (age > windowMs) return;

    const ageHours = age / (1000 * 60 * 60);
    const base = scope === "24h" ? 24 : scope === "30d" ? 720 : 168;
    const decay = Math.max(0.2, 1 - ageHours / base);
    const score = 5 + 10 * decay;
    weighted.set(event.emoji, (weighted.get(event.emoji) ?? 0) + score);
  });

  const counts = getCopyCounts();

  const ranked = allEmoji.map((item) => {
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

export function sendToast(message, type = "success") {
  dispatchToast(message, type);
}
