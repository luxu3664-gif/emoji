export const SEO = {
  siteName: "Emoji Atlas",
  siteUrl: "https://emoji-atlas.example",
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

export const CATEGORY_KEY_SET = new Set(CATEGORY_META.map((item) => item.key));
