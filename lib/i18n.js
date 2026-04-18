export const SUPPORTED_LOCALES = ["zh", "en", "fr", "ar", "ru", "hi", "id", "es", "ja", "ko"];
export const DEFAULT_LOCALE = "zh";
export const LOCALE_STORAGE_KEY = "emoji_atlas_locale_v1";

export const LOCALE_INFO = {
  zh: { label: "中文", nativeLabel: "中文", dir: "ltr", langTag: "zh-CN" },
  en: { label: "English", nativeLabel: "English", dir: "ltr", langTag: "en" },
  fr: { label: "French", nativeLabel: "Français", dir: "ltr", langTag: "fr" },
  ar: { label: "Arabic", nativeLabel: "العربية", dir: "rtl", langTag: "ar" },
  ru: { label: "Russian", nativeLabel: "Русский", dir: "ltr", langTag: "ru" },
  hi: { label: "Hindi", nativeLabel: "हिन्दी", dir: "ltr", langTag: "hi" },
  id: { label: "Indonesian", nativeLabel: "Bahasa Indonesia", dir: "ltr", langTag: "id" },
  es: { label: "Spanish", nativeLabel: "Español", dir: "ltr", langTag: "es" },
  ja: { label: "Japanese", nativeLabel: "日本語", dir: "ltr", langTag: "ja" },
  ko: { label: "Korean", nativeLabel: "한국어", dir: "ltr", langTag: "ko" },
};

const LOCALE_ALIASES = {
  "zh-cn": "zh",
  "zh-hans": "zh",
  "zh-tw": "zh",
  "zh-hant": "zh",
  "en-us": "en",
  "en-gb": "en",
  "fr-fr": "fr",
  "ar-sa": "ar",
  "ru-ru": "ru",
  "hi-in": "hi",
  "id-id": "id",
  "in-id": "id",
  "es-es": "es",
  "es-mx": "es",
  "ja-jp": "ja",
  "ko-kr": "ko",
};

const BASE_MESSAGES = {
  nav: {
    home: "Home",
    categories: "Categories",
    trending: "Trending",
    mainAria: "Main navigation",
    homeAria: "Emoji Atlas home",
  },
  lang: {
    label: "Language",
    aria: "Switch language",
  },
  common: {
    detail: "Details",
    copy: "Copy",
    copied: "copied",
    realtime: "Live",
    emojiUnit: "emoji",
  },
  toast: {
    done: "Done",
    copied: "Copied {emoji}",
    copyFailed: "Copy failed, please copy manually",
  },
  footer: {
    hint: "Tap any emoji to copy, optimized for mobile and desktop.",
  },
  categories: {
    names: {
      all: "All Emoji",
      smileys: "Smileys",
      people: "People & Gestures",
      animals: "Animals & Nature",
      food: "Food & Drink",
      travel: "Travel & Places",
      activities: "Activities & Sports",
      objects: "Objects & Tools",
      symbols: "Symbols & UI",
      flags: "Flags & Regions",
    },
    descriptions: {
      all: "Browse the full emoji catalog",
      smileys: "Faces, emotions, and moods",
      people: "People, jobs, gestures, and families",
      animals: "Animals, plants, and weather",
      food: "Foods, desserts, and drinks",
      travel: "Transit, landmarks, and scenes",
      activities: "Sports, games, and awards",
      objects: "Devices, tools, and daily objects",
      symbols: "Signs, numbers, and UI symbols",
      flags: "Country and regional flags",
    },
    searchPlaceholder: "Search keywords (e.g. heart / rocket / 1F602)",
    searchAria: "Search category emoji",
    sortAria: "Sort mode",
    sortPopular: "Sort by popularity",
    sortCopy: "Sort by copy count",
    sortUnicode: "Sort by Unicode",
    navTitle: "Category Navigation",
    navDesc: "Click a category to filter instantly.",
    listAria: "Emoji category list",
    resultsTitle: "Results",
    viewTrending: "View Trending",
    resultsSummary: "{total} results, showing {shown}",
    noResults: "No matching results",
    loadMore: "Load {count} more",
  },
  home: {
    heroTitle: "Global Emoji Directory for Content and Product Teams",
    heroDesc:
      "Covering emoji used across global sites, with category browsing, trend discovery, and one-click copy.",
    kpiTotal: "Total Emoji",
    kpiCategories: "Core Categories",
    kpiUpdated: "Last Updated",
    seoTitle: "Why this site is SEO-friendly",
    seoDesc:
      "Multi-page structure, semantic headings, category hubs, and trending pages help search engines index content faster.",
    quickTitle: "Quick Entry",
    quickDesc: "Find emoji by people, food, activities, symbols, and flags.",
    quickTrending: "Open Trending",
    searchTitle: "Find Emoji Fast",
    catalogCount: "{count} emoji",
    openCategories: "Open Full Categories",
    searchPlaceholder: "Search emoji, name, codepoint (e.g. fire / 1F680)",
    searchAria: "Search emoji",
    filterAria: "Category filters",
    results: "{total} results",
    resultsLimit: "{total} results, showing first {limit}",
    noResults: "No matching results",
    trendingTitle: "Live Trending Preview",
    trendingDesc: "Trend score combines base popularity with real copy behavior.",
    openTrending: "Open Full Trending",
    copiedCount: "copied {count}",
  },
  trending: {
    title: "Live Trending Emoji Ranking",
    desc: "Ranking score = base popularity + copy behavior heat.",
    scope24h: "24h",
    scope7d: "7d",
    scope30d: "30d",
    scopeAll: "All",
    scopeLabel24h: "Last 24 Hours",
    scopeLabel7d: "Last 7 Days",
    scopeLabel30d: "Last 30 Days",
    scopeLabelAll: "All Time",
    scopeHint: "{scope} ranking data based on popularity and copy behavior.",
    guideTitle: "How it works",
    guideDesc:
      "1. Copy actions are saved as local trend events. 2. Switch time windows for different insights. 3. Useful for social and content planning.",
    goCategories: "Filter by Category",
    backHome: "Back to Home",
    top30: "Top 30",
    gridTitle: "Hot Emoji Grid",
    gridDesc: "Click any emoji to copy",
    score: "score",
    copiedWord: "copied",
  },
  detail: {
    goTrending: "Go to Trending",
    notFoundTitle: "Emoji Not Found",
    invalidParam: "Invalid parameter",
    reselect: "Please select again from categories or trending",
    fallbackHint: "Here are hot recommendations you can copy instantly.",
    hotRecommend: "Hot Recommendations",
    goCategories: "Go to Categories",
    backCategory: "Back to Category",
    copyHint: "Copy it for social posts, product UI, docs, or comments.",
    copyButton: "Copy this Emoji",
    relatedTitle: "Related Emoji",
    viewTrending: "View Trending",
  },
  emojiGrid: {
    empty: "No matching results. Try another keyword.",
    clickCopy: "Click to copy",
  },
  notFound: {
    title: "Page Not Found",
    desc: "This link may be invalid. You can return to Home, Categories, or Trending.",
    backHome: "Back Home",
    openCategories: "Open Categories",
    viewTrending: "View Trending",
  },
};

const LOCALE_OVERRIDES = {
  zh: {
    nav: {
      home: "首页",
      categories: "分类",
      mainAria: "主导航",
      homeAria: "Emoji Atlas 首页",
    },
    lang: {
      label: "语言",
      aria: "切换语言",
    },
    common: {
      detail: "详情",
      copy: "复制",
      copied: "已复制",
      realtime: "实时刷新",
      emojiUnit: "个 emoji",
    },
    toast: {
      done: "操作完成",
      copyFailed: "复制失败，请手动复制",
    },
    footer: {
      hint: "点击任意 Emoji 即可复制，支持移动端与桌面端。",
    },
    categories: {
      names: {
        all: "全部 Emoji",
        smileys: "笑脸情绪",
        people: "人物手势",
        animals: "动物自然",
        food: "食物饮品",
        travel: "旅行地点",
        activities: "活动运动",
        objects: "物品工具",
        symbols: "符号图标",
        flags: "旗帜地区",
      },
      descriptions: {
        all: "浏览完整 emoji 目录",
        smileys: "表情、情感与心情",
        people: "人物、职业、手势与家庭",
        animals: "动物、植物与天气",
        food: "食物、甜点与饮料",
        travel: "交通、地标与场景",
        activities: "运动、娱乐与奖项",
        objects: "科技设备、工具与日用品",
        symbols: "标识、数字与 UI 符号",
        flags: "国家与地区旗帜",
      },
      searchPlaceholder: "输入关键词（例如 heart / rocket / 1F602）",
      searchAria: "搜索分类 emoji",
      sortAria: "排序方式",
      sortPopular: "按流行度",
      sortCopy: "按复制次数",
      sortUnicode: "按 Unicode 编码",
      navTitle: "分类导航",
      navDesc: "点击分类立即筛选。",
      listAria: "Emoji 分类列表",
      resultsTitle: "结果列表",
      viewTrending: "看 Trending",
      resultsSummary: "共 {total} 个结果，当前展示 {shown} 个",
      noResults: "没有匹配结果",
      loadMore: "继续加载 {count} 个",
    },
    home: {
      heroTitle: "全球 Emoji 数据目录，面向内容与产品团队",
      heroDesc:
        "覆盖全球站点常用 emoji，包含分类浏览、趋势发现和一键复制。适用于社媒运营、内容写作、产品设计、开发文档与增长实验。",
      kpiTotal: "总 Emoji 数量",
      kpiCategories: "核心分类",
      kpiUpdated: "数据更新时间",
      seoTitle: "为什么这个站更适合 SEO",
      seoDesc: "多页面结构 + 语义化标题 + 分类入口 + 趋势页面，让搜索引擎更容易索引并理解内容主题。",
      quickTitle: "快速入口",
      quickDesc: "按分类找 Emoji：人物、食物、活动、科技符号、旗帜等。",
      quickTrending: "查看 Trending",
      searchTitle: "快速查找 Emoji",
      catalogCount: "{count} 个 emoji",
      openCategories: "打开完整分类页",
      searchPlaceholder: "搜索 emoji、名称、编码（例如 fire / 1F680）",
      searchAria: "搜索 emoji",
      filterAria: "分类筛选",
      results: "共 {total} 个结果",
      resultsLimit: "共 {total} 个结果，展示前 {limit} 个",
      noResults: "暂无匹配结果",
      trendingTitle: "实时 Trending 预览",
      trendingDesc: "热度由基础流行度 + 用户复制行为共同计算。",
      openTrending: "打开完整 Trending 页",
      copiedCount: "copied {count}",
    },
    trending: {
      title: "Trending Emoji 实时榜单",
      desc: "榜单分值 = 基础流行度 + 复制行为热度。你复制任意 emoji 后，会即时影响榜单结果。",
      scopeAll: "全部",
      scopeLabel24h: "近 24 小时",
      scopeLabel7d: "近 7 天",
      scopeLabel30d: "近 30 天",
      scopeLabelAll: "全部历史",
      scopeHint: "{scope} 热门数据，综合基础热度与真实复制行为。",
      guideTitle: "榜单说明",
      guideDesc:
        "1. 点击榜单中的复制按钮会写入本地热度。2. 支持多时间窗口切换。3. 更适合运营和内容团队追踪表达趋势。",
      goCategories: "去分类页筛选",
      backHome: "返回首页",
      gridTitle: "热门网格",
      gridDesc: "点击任意 emoji 复制",
      score: "分值",
    },
    detail: {
      goTrending: "去 Trending 页面",
      notFoundTitle: "未找到对应 Emoji",
      invalidParam: "参数无效",
      reselect: "请从分类或趋势页重新选择",
      fallbackHint: "下面是当前热门推荐，点击可复制。",
      hotRecommend: "热门推荐",
      goCategories: "去分类页",
      backCategory: "返回此分类",
      copyHint: "点击复制可直接用于文案、社媒、产品页面和代码注释。",
      copyButton: "复制这个 Emoji",
      relatedTitle: "同类推荐",
      viewTrending: "看热门趋势",
    },
    emojiGrid: {
      empty: "没有匹配结果，试试换个关键词。",
      clickCopy: "点击复制",
    },
    notFound: {
      title: "页面未找到",
      desc: "这个链接可能已失效。你可以返回首页、分类页或 Trending 页面继续浏览。",
      backHome: "返回首页",
      openCategories: "打开分类页",
      viewTrending: "查看 Trending",
    },
  },
  fr: {
    nav: { home: "Accueil", categories: "Catégories", trending: "Tendances" },
    lang: { label: "Langue", aria: "Changer la langue" },
    common: { detail: "Détails", copy: "Copier" },
    categories: { names: { all: "Tous les Emoji" } },
    home: { openTrending: "Ouvrir les tendances", openCategories: "Ouvrir les catégories" },
  },
  ar: {
    nav: { home: "الرئيسية", categories: "الفئات", trending: "الرائج" },
    lang: { label: "اللغة", aria: "تغيير اللغة" },
    common: { detail: "التفاصيل", copy: "نسخ", copied: "تم النسخ" },
    categories: { names: { all: "كل الإيموجي" } },
    home: { openTrending: "فتح الرائج", openCategories: "فتح الفئات" },
    toast: { copyFailed: "فشل النسخ، يرجى النسخ يدويًا" },
  },
  ru: {
    nav: { home: "Главная", categories: "Категории", trending: "Тренды" },
    lang: { label: "Язык", aria: "Сменить язык" },
    common: { detail: "Подробнее", copy: "Копировать" },
    categories: { names: { all: "Все эмодзи" } },
    home: { openTrending: "Открыть тренды", openCategories: "Открыть категории" },
  },
  hi: {
    nav: { home: "होम", categories: "श्रेणियाँ", trending: "ट्रेंडिंग" },
    lang: { label: "भाषा", aria: "भाषा बदलें" },
    common: { detail: "विवरण", copy: "कॉपी" },
    categories: { names: { all: "सभी इमोजी" } },
    home: { openTrending: "ट्रेंडिंग खोलें", openCategories: "श्रेणी पेज खोलें" },
  },
  id: {
    nav: { home: "Beranda", categories: "Kategori", trending: "Trending" },
    lang: { label: "Bahasa", aria: "Ganti bahasa" },
    common: { detail: "Detail", copy: "Salin" },
    categories: { names: { all: "Semua Emoji" } },
    home: { openTrending: "Buka Trending", openCategories: "Buka Kategori" },
  },
  es: {
    nav: { home: "Inicio", categories: "Categorías", trending: "Tendencias" },
    lang: { label: "Idioma", aria: "Cambiar idioma" },
    common: { detail: "Detalle", copy: "Copiar" },
    categories: { names: { all: "Todos los Emoji" } },
    home: { openTrending: "Abrir tendencias", openCategories: "Abrir categorías" },
  },
  ja: {
    nav: { home: "ホーム", categories: "カテゴリ", trending: "トレンド" },
    lang: { label: "言語", aria: "言語を切り替え" },
    common: { detail: "詳細", copy: "コピー" },
    categories: { names: { all: "すべての絵文字" } },
    home: { openTrending: "トレンドを開く", openCategories: "カテゴリを開く" },
  },
  ko: {
    nav: { home: "홈", categories: "카테고리", trending: "트렌딩" },
    lang: { label: "언어", aria: "언어 변경" },
    common: { detail: "상세", copy: "복사" },
    categories: { names: { all: "전체 이모지" } },
    home: { openTrending: "트렌딩 열기", openCategories: "카테고리 열기" },
  },
};

function isObject(value) {
  return value && typeof value === "object" && !Array.isArray(value);
}

function deepMerge(base, override) {
  if (!isObject(base)) {
    return override === undefined ? base : override;
  }

  const result = { ...base };
  if (!isObject(override)) {
    return result;
  }

  Object.keys(override).forEach((key) => {
    const baseValue = result[key];
    const overrideValue = override[key];
    result[key] = isObject(baseValue) ? deepMerge(baseValue, overrideValue) : overrideValue;
  });

  return result;
}

const MESSAGE_CACHE = new Map();

function getMessages(locale) {
  const normalized = normalizeLocale(locale);
  if (MESSAGE_CACHE.has(normalized)) {
    return MESSAGE_CACHE.get(normalized);
  }

  const merged = deepMerge(BASE_MESSAGES, LOCALE_OVERRIDES[normalized] ?? {});
  MESSAGE_CACHE.set(normalized, merged);
  return merged;
}

function getByPath(obj, path) {
  return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

function interpolate(template, vars = {}) {
  return template.replace(/\{(\w+)\}/g, (_, key) => (vars[key] ?? `{${key}}`).toString());
}

export function normalizeLocale(input) {
  if (!input) return DEFAULT_LOCALE;

  const normalized = String(input).toLowerCase();
  if (SUPPORTED_LOCALES.includes(normalized)) return normalized;
  if (LOCALE_ALIASES[normalized]) return LOCALE_ALIASES[normalized];

  const base = normalized.split("-")[0];
  if (SUPPORTED_LOCALES.includes(base)) return base;

  return DEFAULT_LOCALE;
}

export function resolveNavigatorLocale() {
  if (typeof navigator === "undefined") return DEFAULT_LOCALE;
  return normalizeLocale(navigator.language || navigator.languages?.[0]);
}

export function getLocaleInfo(locale) {
  return LOCALE_INFO[normalizeLocale(locale)] ?? LOCALE_INFO[DEFAULT_LOCALE];
}

export function isRtlLocale(locale) {
  return getLocaleInfo(locale).dir === "rtl";
}

export function translate(locale, key, vars) {
  const template = getByPath(getMessages(locale), key);
  if (typeof template !== "string") return key;
  return interpolate(template, vars);
}

export function getCategoryName(locale, key) {
  return translate(locale, `categories.names.${key}`);
}

export function getCategoryDescription(locale, key) {
  return translate(locale, `categories.descriptions.${key}`);
}

export function getLanguageOptions() {
  return SUPPORTED_LOCALES.map((code) => ({ code, ...LOCALE_INFO[code] }));
}
