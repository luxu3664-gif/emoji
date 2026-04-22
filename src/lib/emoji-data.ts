import emojiData from "unicode-emoji-json";

import {
  emojiGroupSlugs,
  emojiGroups,
  type EmojiGroupName,
} from "@/src/lib/i18n";

type RawEmoji = {
  name: string;
  slug: string;
  group: string;
  emoji_version: string;
  unicode_version: string;
  skin_tone_support: boolean;
};

const rawEmojiRecord = emojiData as Record<string, RawEmoji>;

export type EmojiItem = {
  char: string;
  slug: string;
  name: string;
  group: EmojiGroupName;
  categorySlug: string;
  emojiVersion: string;
  unicodeVersion: string;
  skinToneSupport: boolean;
  popularity: number;
  searchText: string;
};

export type CategorySummary = {
  group: EmojiGroupName;
  slug: string;
  count: number;
  sample: string[];
};

const CATEGORY_WEIGHT: Record<EmojiGroupName, number> = {
  "Smileys & Emotion": 110,
  "People & Body": 96,
  "Animals & Nature": 82,
  "Food & Drink": 80,
  "Travel & Places": 72,
  Activities: 68,
  Objects: 64,
  Symbols: 60,
  Flags: 56,
};

const TRENDING_SLUGS = [
  "face_with_tears_of_joy",
  "red_heart",
  "fire",
  "sparkles",
  "rolling_on_the_floor_laughing",
  "loudly_crying_face",
  "smiling_face_with_heart_eyes",
  "folded_hands",
  "thumbs_up",
  "party_popper",
  "rocket",
  "check_mark_button",
  "eyes",
  "face_holding_back_tears",
  "pleading_face",
  "clapping_hands",
  "star",
  "two_hearts",
  "smiling_face_with_hearts",
  "fireworks",
  "white_heavy_check_mark",
  "crying_face",
  "winking_face",
  "beaming_face_with_smiling_eyes",
  "nerd_face",
  "smiling_face_with_smiling_eyes",
  "thinking_face",
  "face_with_hand_over_mouth",
  "shushing_face",
  "face_with_rolling_eyes",
  "star_struck",
  "grinning_face_with_big_eyes",
  "grinning_face_with_sweat",
  "grinning_squinting_face",
  "zzz",
  "sleeping_face",
  "winking_face_with_tongue",
  "zany_face",
  "money_mouth_face",
  "melting_face",
  "head_shaking_horizontally",
  "head_shaking_vertically",
  "shaking_face",
  "smiling_face_with_open_hands",
  "face_savoring_food",
  "trophy",
  "soccer_ball",
  "basketball",
  "video_game",
  "laptop",
  "mobile_phone",
  "camera",
  "microphone",
  "musical_note",
  "globe_showing_europe_africa",
  "globe_showing_americas",
  "globe_showing_asia_australia",
  "flag_united_states",
  "flag_united_kingdom",
  "flag_japan",
  "flag_south_korea",
  "flag_france",
  "flag_spain",
  "flag_indonesia",
  "flag_india",
  "flag_russia",
  "robot",
  "alien",
  "gem_stone",
  "money_bag",
  "chart_increasing",
  "chart_increasing_with_yen",
  "light_bulb",
  "magnifying_glass_tilted_left",
  "pushpin",
  "link",
  "infinity",
  "glowing_star",
  "rainbow",
  "sun",
  "crescent_moon",
] as const;

const trendingScoreMap = new Map<string, number>(
  TRENDING_SLUGS.map((slug, index) => [slug, 4000 - index]),
);

function normalizeGroup(group: string): EmojiGroupName {
  if ((emojiGroups as readonly string[]).includes(group)) {
    return group as EmojiGroupName;
  }
  return "Symbols";
}

function toNumericVersion(versionText: string) {
  const parsed = Number.parseFloat(versionText);
  return Number.isFinite(parsed) ? parsed : 0;
}

const parsedEmojis: EmojiItem[] = Object.entries(rawEmojiRecord).map(([char, item]) => {
  const group = normalizeGroup(item.group);
  const versionValue = toNumericVersion(item.emoji_version);
  const recencyBoost = Math.max(versionValue - 8, 0) * 12;
  const popularity =
    (trendingScoreMap.get(item.slug) ?? 0) + CATEGORY_WEIGHT[group] + recencyBoost;

  const categorySlug = emojiGroupSlugs[group];
  const searchText = [
    item.name,
    item.slug.replaceAll("_", " "),
    group,
    categorySlug.replaceAll("-", " "),
    char,
  ]
    .join(" ")
    .toLowerCase();

  return {
    char,
    slug: item.slug,
    name: item.name,
    group,
    categorySlug,
    emojiVersion: item.emoji_version,
    unicodeVersion: item.unicode_version,
    skinToneSupport: item.skin_tone_support,
    popularity,
    searchText,
  };
});

export const allEmojis = parsedEmojis.sort(
  (a, b) => b.popularity - a.popularity || a.name.localeCompare(b.name),
);

const categoryMap = new Map<string, EmojiItem[]>();

for (const emoji of allEmojis) {
  const existing = categoryMap.get(emoji.categorySlug);
  if (existing) {
    existing.push(emoji);
  } else {
    categoryMap.set(emoji.categorySlug, [emoji]);
  }
}

export const categories: CategorySummary[] = emojiGroups
  .map((group) => {
    const slug = emojiGroupSlugs[group];
    const items = categoryMap.get(slug) ?? [];
    return {
      group,
      slug,
      count: items.length,
      sample: items.slice(0, 6).map((emoji) => emoji.char),
    };
  })
  .filter((category) => category.count > 0);

export const totalEmojiCount = allEmojis.length;

export const emojiMapBySlug = new Map(allEmojis.map((emoji) => [emoji.slug, emoji]));

export const categoryMapBySlug = new Map(categories.map((category) => [category.slug, category]));

export function getEmojiBySlug(slug: string) {
  return emojiMapBySlug.get(slug);
}

export function getCategoryBySlug(categorySlug: string) {
  return categoryMapBySlug.get(categorySlug);
}

export function getEmojisByCategory(categorySlug: string) {
  return categoryMap.get(categorySlug) ?? [];
}

const trendingDedup = new Set<string>();

const trendingCollection: EmojiItem[] = [];

for (const slug of TRENDING_SLUGS) {
  const emoji = emojiMapBySlug.get(slug);
  if (emoji && !trendingDedup.has(emoji.slug)) {
    trendingCollection.push(emoji);
    trendingDedup.add(emoji.slug);
  }
}

for (const emoji of allEmojis) {
  if (!trendingDedup.has(emoji.slug) && toNumericVersion(emoji.emojiVersion) >= 11) {
    trendingCollection.push(emoji);
    trendingDedup.add(emoji.slug);
  }
}

export function getTrendingEmojis(limit = 280) {
  return trendingCollection.slice(0, limit);
}

export function getRelatedEmojis(slug: string, limit = 30) {
  const current = emojiMapBySlug.get(slug);
  if (!current) {
    return [];
  }

  return (categoryMap.get(current.categorySlug) ?? [])
    .filter((emoji) => emoji.slug !== slug)
    .slice(0, limit);
}
