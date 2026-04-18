const SITE_URL = "https://emoji-atlas.example";

export const SEO = {
  siteName: "Emoji Atlas",
  siteUrl: SITE_URL,
  titleSuffix: "Emoji Atlas 全球 Emoji 目录",
  description:
    "Emoji Atlas 收录全球常用 emoji，支持分类浏览、趋势追踪与一键复制，提供移动端与桌面端一致体验。",
};

export const CATEGORY_META = [
  { key: "all", name: "全部 Emoji", description: "浏览完整 emoji 目录" },
  { key: "smileys", name: "笑脸情绪", description: "表情、情感与心情" },
  { key: "people", name: "人物手势", description: "人物、职业、手势与家庭" },
  { key: "animals", name: "动物自然", description: "动物、植物与天气" },
  { key: "food", name: "食物饮品", description: "食物、甜点与饮料" },
  { key: "travel", name: "旅行地点", description: "交通、地标与场景" },
  { key: "activities", name: "活动运动", description: "运动、娱乐与奖项" },
  { key: "objects", name: "物品工具", description: "科技设备、工具与日用品" },
  { key: "symbols", name: "符号图标", description: "标识、数字与 UI 符号" },
  { key: "flags", name: "旗帜地区", description: "国家与地区旗帜" },
];

const CATEGORY_ORDER = CATEGORY_META.map((item) => item.key);
const CATEGORY_MAP = new Map(CATEGORY_META.map((item) => [item.key, item]));

const POPULAR_EMOJI = new Set([
  "😂",
  "🤣",
  "🥹",
  "😍",
  "😭",
  "😊",
  "🔥",
  "✨",
  "❤️",
  "💙",
  "💯",
  "👍",
  "🙏",
  "🎉",
  "🥳",
  "✅",
  "🤝",
  "🤖",
  "💡",
  "🚀",
  "📈",
  "👀",
  "🤩",
  "😎",
  "👋",
  "👏",
  "💪",
  "🎯",
  "⭐",
  "🌎",
]);

const COMMON_SEQUENCES = [
  { emoji: "❤️", category: "symbols", name: "Red Heart", keywords: ["love", "heart"] },
  { emoji: "❤️‍🔥", category: "symbols", name: "Heart on Fire", keywords: ["love", "passion"] },
  { emoji: "❤️‍🩹", category: "symbols", name: "Mending Heart", keywords: ["heal", "heart"] },
  { emoji: "🧑‍💻", category: "people", name: "Technologist", keywords: ["coder", "work"] },
  { emoji: "👨‍💻", category: "people", name: "Man Technologist", keywords: ["coder", "man"] },
  { emoji: "👩‍💻", category: "people", name: "Woman Technologist", keywords: ["coder", "woman"] },
  { emoji: "🧑‍🔬", category: "people", name: "Scientist", keywords: ["science"] },
  { emoji: "🧑‍🚀", category: "people", name: "Astronaut", keywords: ["space"] },
  { emoji: "👨‍👩‍👧", category: "people", name: "Family", keywords: ["family", "home"] },
  { emoji: "👨‍👩‍👧‍👦", category: "people", name: "Family Four", keywords: ["family", "children"] },
  { emoji: "👩‍👩‍👧", category: "people", name: "Family Women", keywords: ["family"] },
  { emoji: "👨‍👨‍👦", category: "people", name: "Family Men", keywords: ["family"] },
  { emoji: "🧑‍🤝‍🧑", category: "people", name: "People Holding Hands", keywords: ["friendship"] },
  { emoji: "👩‍❤️‍👨", category: "people", name: "Couple with Heart", keywords: ["love", "couple"] },
  { emoji: "👨‍❤️‍👨", category: "people", name: "Couple Men", keywords: ["love", "couple"] },
  { emoji: "👩‍❤️‍👩", category: "people", name: "Couple Women", keywords: ["love", "couple"] },
  { emoji: "👩‍❤️‍💋‍👨", category: "people", name: "Kiss Couple", keywords: ["kiss", "love"] },
  { emoji: "👨‍❤️‍💋‍👨", category: "people", name: "Kiss Men", keywords: ["kiss", "love"] },
  { emoji: "👩‍❤️‍💋‍👩", category: "people", name: "Kiss Women", keywords: ["kiss", "love"] },
  { emoji: "🏳️‍🌈", category: "flags", name: "Rainbow Flag", keywords: ["pride", "flag"] },
  { emoji: "🏳️‍⚧️", category: "flags", name: "Transgender Flag", keywords: ["pride", "flag"] },
  { emoji: "🏴‍☠️", category: "flags", name: "Pirate Flag", keywords: ["pirate", "flag"] },
  { emoji: "👁️‍🗨️", category: "symbols", name: "Eye in Speech Bubble", keywords: ["chat"] },
  { emoji: "🕵️‍♀️", category: "people", name: "Woman Detective", keywords: ["detective"] },
  { emoji: "🕵️‍♂️", category: "people", name: "Man Detective", keywords: ["detective"] },
  { emoji: "🧘‍♀️", category: "people", name: "Woman in Lotus Position", keywords: ["meditation"] },
  { emoji: "🧘‍♂️", category: "people", name: "Man in Lotus Position", keywords: ["meditation"] },
  { emoji: "🏄‍♀️", category: "activities", name: "Woman Surfing", keywords: ["surf"] },
  { emoji: "🏄‍♂️", category: "activities", name: "Man Surfing", keywords: ["surf"] },
  { emoji: "🧗‍♀️", category: "activities", name: "Woman Climbing", keywords: ["climb"] },
  { emoji: "🧗‍♂️", category: "activities", name: "Man Climbing", keywords: ["climb"] },
  { emoji: "🧑‍🎨", category: "people", name: "Artist", keywords: ["art", "creator"] },
  { emoji: "🧑‍🏫", category: "people", name: "Teacher", keywords: ["education"] },
  { emoji: "🧑‍⚕️", category: "people", name: "Health Worker", keywords: ["doctor", "health"] },
  { emoji: "🧑‍🍳", category: "people", name: "Cook", keywords: ["chef", "food"] },
  { emoji: "🧑‍🌾", category: "people", name: "Farmer", keywords: ["farm"] },
  { emoji: "🧑‍🏭", category: "people", name: "Factory Worker", keywords: ["industry"] },
  { emoji: "🧑‍💼", category: "people", name: "Office Worker", keywords: ["business"] },
  { emoji: "🧑‍🔧", category: "people", name: "Mechanic", keywords: ["tool"] },
  { emoji: "🧑‍🚒", category: "people", name: "Firefighter", keywords: ["rescue"] },
  { emoji: "🧑‍✈️", category: "people", name: "Pilot", keywords: ["travel"] },
  { emoji: "🧑‍⚖️", category: "people", name: "Judge", keywords: ["law"] },
  { emoji: "🧑‍🎓", category: "people", name: "Student", keywords: ["school"] },
  { emoji: "🧑‍🔬", category: "people", name: "Scientist", keywords: ["lab"] },
  { emoji: "🧑‍🚀", category: "people", name: "Astronaut", keywords: ["space"] },
  { emoji: "🧑‍🚒", category: "people", name: "Firefighter", keywords: ["safety"] },
  { emoji: "🧑‍🦯", category: "people", name: "Person with White Cane", keywords: ["accessibility"] },
  { emoji: "🧑‍🦽", category: "people", name: "Person in Manual Wheelchair", keywords: ["accessibility"] },
  { emoji: "🧑‍🦼", category: "people", name: "Person in Motorized Wheelchair", keywords: ["accessibility"] },
  { emoji: "💏", category: "people", name: "Kiss", keywords: ["love"] },
  { emoji: "💑", category: "people", name: "Couple with Heart", keywords: ["love"] },
  { emoji: "🫶", category: "people", name: "Heart Hands", keywords: ["love", "thanks"] },
  { emoji: "🫱🏻‍🫲🏿", category: "people", name: "Handshake Diverse", keywords: ["agreement"] },
  { emoji: "🫱🏼‍🫲🏾", category: "people", name: "Handshake Diverse 2", keywords: ["agreement"] },
  { emoji: "🫱🏽‍🫲🏿", category: "people", name: "Handshake Diverse 3", keywords: ["agreement"] },
  { emoji: "0️⃣", category: "symbols", name: "Keycap 0", keywords: ["number"] },
  { emoji: "1️⃣", category: "symbols", name: "Keycap 1", keywords: ["number"] },
  { emoji: "2️⃣", category: "symbols", name: "Keycap 2", keywords: ["number"] },
  { emoji: "3️⃣", category: "symbols", name: "Keycap 3", keywords: ["number"] },
  { emoji: "4️⃣", category: "symbols", name: "Keycap 4", keywords: ["number"] },
  { emoji: "5️⃣", category: "symbols", name: "Keycap 5", keywords: ["number"] },
  { emoji: "6️⃣", category: "symbols", name: "Keycap 6", keywords: ["number"] },
  { emoji: "7️⃣", category: "symbols", name: "Keycap 7", keywords: ["number"] },
  { emoji: "8️⃣", category: "symbols", name: "Keycap 8", keywords: ["number"] },
  { emoji: "9️⃣", category: "symbols", name: "Keycap 9", keywords: ["number"] },
  { emoji: "#️⃣", category: "symbols", name: "Keycap #", keywords: ["number"] },
  { emoji: "*️⃣", category: "symbols", name: "Keycap *", keywords: ["number"] },
];

const EXTRA_CODEPOINTS = new Set([
  0x00a9,
  0x00ae,
  0x2122,
  0x2139,
  0x203c,
  0x2049,
  0x3030,
  0x303d,
  0x3297,
  0x3299,
]);

const CATEGORY_RANGES = {
  smileys: [
    [0x1f600, 0x1f64f],
    [0x1f910, 0x1f92f],
    [0x1f970, 0x1f97f],
    [0x1fae0, 0x1fae8],
  ],
  people: [
    [0x1f44a, 0x1f64f],
    [0x1f466, 0x1f487],
    [0x1f574, 0x1f57a],
    [0x1f6a3, 0x1f6cc],
    [0x1f90c, 0x1f93a],
    [0x1f9b0, 0x1f9bf],
    [0x1f9cd, 0x1f9df],
    [0x1fac0, 0x1fac5],
    [0x1faf0, 0x1faf8],
    [0x270a, 0x270d],
  ],
  animals: [
    [0x1f300, 0x1f321],
    [0x1f324, 0x1f33f],
    [0x1f400, 0x1f43e],
    [0x1f980, 0x1f9af],
    [0x2600, 0x2604],
    [0x26c4, 0x26c8],
  ],
  food: [
    [0x1f32d, 0x1f37f],
    [0x1f950, 0x1f96f],
    [0x1fad0, 0x1fadf],
  ],
  travel: [
    [0x1f30d, 0x1f30f],
    [0x1f3d4, 0x1f3df],
    [0x1f5fa, 0x1f5ff],
    [0x1f680, 0x1f6ff],
  ],
  activities: [
    [0x1f380, 0x1f3ca],
    [0x1f3cf, 0x1f3d3],
    [0x1f3e0, 0x1f3f0],
    [0x1f93a, 0x1f94f],
    [0x1f947, 0x1f94c],
    [0x26bd, 0x26be],
    [0x1f0cf, 0x1f0cf],
  ],
  objects: [
    [0x1f4a1, 0x1f4ff],
    [0x1f50a, 0x1f579],
    [0x1f5a5, 0x1f5ff],
    [0x1f6ce, 0x1f6d3],
    [0x1f9f0, 0x1f9ff],
    [0x1fa70, 0x1faff],
  ],
};

const EMOJI_PRESENTATION_REGEX = /\p{Emoji_Presentation}/u;

const SHORT_NAME_OVERRIDES = {
  "😀": "Grinning Face",
  "😁": "Beaming Face",
  "😂": "Face With Tears of Joy",
  "🤣": "Rolling on the Floor Laughing",
  "😊": "Smiling Face with Smile Eyes",
  "😍": "Smiling Face with Heart Eyes",
  "😎": "Smiling Face with Sunglasses",
  "😭": "Loudly Crying Face",
  "🥹": "Face Holding Back Tears",
  "🤩": "Star-Struck",
  "🔥": "Fire",
  "✨": "Sparkles",
  "🚀": "Rocket",
  "💡": "Light Bulb",
  "💯": "Hundred Points",
  "✅": "Check Mark",
  "🎉": "Party Popper",
  "🌍": "Globe Europe Africa",
  "🌎": "Globe Americas",
  "🌏": "Globe Asia Australia",
};

function toCodepoint(emoji) {
  return Array.from(emoji)
    .map((part) => part.codePointAt(0).toString(16).toUpperCase())
    .join(" ");
}

function hashString(input) {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash << 5) - hash + input.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function isInRange(codepoint, ranges) {
  return ranges.some(([start, end]) => codepoint >= start && codepoint <= end);
}

function inferCategoryByCodepoint(codepoint) {
  if (isInRange(codepoint, CATEGORY_RANGES.smileys)) return "smileys";
  if (isInRange(codepoint, CATEGORY_RANGES.people)) return "people";
  if (isInRange(codepoint, CATEGORY_RANGES.animals)) return "animals";
  if (isInRange(codepoint, CATEGORY_RANGES.food)) return "food";
  if (isInRange(codepoint, CATEGORY_RANGES.travel)) return "travel";
  if (isInRange(codepoint, CATEGORY_RANGES.activities)) return "activities";
  if (isInRange(codepoint, CATEGORY_RANGES.objects)) return "objects";
  return "symbols";
}

function buildSingleCodepointEmoji() {
  const items = [];
  for (let cp = 0x00a9; cp <= 0x1faff; cp += 1) {
    if (cp >= 0x1f1e6 && cp <= 0x1f1ff) {
      continue;
    }

    const char = String.fromCodePoint(cp);
    const isEmoji = EMOJI_PRESENTATION_REGEX.test(char) || EXTRA_CODEPOINTS.has(cp);
    if (!isEmoji) {
      continue;
    }

    const category = inferCategoryByCodepoint(cp);
    const categoryName = CATEGORY_MAP.get(category)?.name ?? "Emoji";
    const code = toCodepoint(char);
    items.push({
      emoji: char,
      category,
      name: SHORT_NAME_OVERRIDES[char] ?? `${categoryName} ${code}`,
      keywords: [categoryName, "unicode", "emoji"],
      baseScore: POPULAR_EMOJI.has(char) ? 120 : 48 + (hashString(char) % 57),
      codepoint: code,
      source: "unicode",
    });
  }
  return items;
}

function regionCodeToFlag(code) {
  const chars = code
    .split("")
    .map((letter) => String.fromCodePoint(letter.charCodeAt(0) + 127397));
  return chars.join("");
}

function buildRegionFlags() {
  if (typeof Intl === "undefined" || typeof Intl.DisplayNames === "undefined") {
    return [];
  }

  const display = new Intl.DisplayNames(["en"], { type: "region" });
  const regions = [];

  for (let a = 65; a <= 90; a += 1) {
    for (let b = 65; b <= 90; b += 1) {
      const code = `${String.fromCharCode(a)}${String.fromCharCode(b)}`;
      const name = display.of(code);
      if (!name || name === code) {
        continue;
      }
      const emoji = regionCodeToFlag(code);
      regions.push({
        emoji,
        category: "flags",
        name: `${name} Flag`,
        keywords: [name, "flag", "region", "country"],
        baseScore: POPULAR_EMOJI.has(emoji) ? 105 : 42 + (hashString(code) % 40),
        codepoint: toCodepoint(emoji),
        source: "region",
      });
    }
  }

  regions.sort((left, right) => left.name.localeCompare(right.name, "en"));
  return regions;
}

function normalizeSequence(item) {
  return {
    emoji: item.emoji,
    category: item.category,
    name: item.name,
    keywords: item.keywords,
    baseScore: POPULAR_EMOJI.has(item.emoji) ? 118 : 53 + (hashString(item.emoji) % 49),
    codepoint: toCodepoint(item.emoji),
    source: "sequence",
  };
}

function dedupeByEmoji(entries) {
  const map = new Map();
  entries.forEach((entry) => {
    if (!map.has(entry.emoji)) {
      map.set(entry.emoji, entry);
      return;
    }

    const existing = map.get(entry.emoji);
    if (entry.source === "sequence" && existing.source !== "sequence") {
      map.set(entry.emoji, entry);
    }
  });

  return [...map.values()];
}

function sortCatalog(entries) {
  return entries.sort((left, right) => {
    const categoryDistance = CATEGORY_ORDER.indexOf(left.category) - CATEGORY_ORDER.indexOf(right.category);
    if (categoryDistance !== 0) {
      return categoryDistance;
    }

    if (left.category === "flags") {
      return left.name.localeCompare(right.name, "en");
    }

    const cpLeft = left.codepoint.split(" ")[0];
    const cpRight = right.codepoint.split(" ")[0];
    return parseInt(cpLeft, 16) - parseInt(cpRight, 16);
  });
}

const ALL_EMOJI = sortCatalog(
  dedupeByEmoji([
    ...buildSingleCodepointEmoji(),
    ...COMMON_SEQUENCES.map(normalizeSequence),
    ...buildRegionFlags(),
  ])
);

const EMOJI_MAP = new Map(ALL_EMOJI.map((item) => [item.emoji, item]));
const CATEGORY_COUNTS = ALL_EMOJI.reduce((acc, item) => {
  acc[item.category] = (acc[item.category] ?? 0) + 1;
  return acc;
}, {});

export function getAllEmoji() {
  return ALL_EMOJI;
}

export function getEmojiByChar(char) {
  return EMOJI_MAP.get(char) ?? null;
}

export function getCategoryStats() {
  return CATEGORY_META.filter((entry) => entry.key !== "all").map((entry) => ({
    ...entry,
    count: CATEGORY_COUNTS[entry.key] ?? 0,
  }));
}

export function getCategoryMeta(categoryKey) {
  return CATEGORY_MAP.get(categoryKey) ?? CATEGORY_MAP.get("all");
}

export function filterEmoji({ keyword = "", category = "all" } = {}) {
  const normalized = keyword.trim().toLowerCase();
  return ALL_EMOJI.filter((entry) => {
    if (category !== "all" && entry.category !== category) {
      return false;
    }

    if (!normalized) {
      return true;
    }

    return (
      entry.emoji.includes(normalized) ||
      entry.name.toLowerCase().includes(normalized) ||
      entry.codepoint.toLowerCase().includes(normalized) ||
      entry.keywords.join(" ").toLowerCase().includes(normalized)
    );
  });
}

export function summarizeCatalog() {
  const categories = getCategoryStats();
  return {
    total: ALL_EMOJI.length,
    categoryCount: categories.length,
    lastUpdated: new Date().toISOString().slice(0, 10),
    categories,
  };
}
