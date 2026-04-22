export const locales = [
  "en",
  "zh",
  "fr",
  "ar",
  "ru",
  "hi",
  "id",
  "es",
  "ja",
  "ko",
] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";
export const localeCookieName = "emoji_locale";

export const localeNativeNames: Record<Locale, string> = {
  en: "English",
  zh: "中文",
  fr: "Français",
  ar: "العربية",
  ru: "Русский",
  hi: "हिन्दी",
  id: "Bahasa Indonesia",
  es: "Español",
  ja: "日本語",
  ko: "한국어",
};

export const emojiGroups = [
  "Smileys & Emotion",
  "People & Body",
  "Animals & Nature",
  "Food & Drink",
  "Travel & Places",
  "Activities",
  "Objects",
  "Symbols",
  "Flags",
] as const;

export type EmojiGroupName = (typeof emojiGroups)[number];

export const emojiGroupSlugs: Record<EmojiGroupName, string> = {
  "Smileys & Emotion": "smileys-emotion",
  "People & Body": "people-body",
  "Animals & Nature": "animals-nature",
  "Food & Drink": "food-drink",
  "Travel & Places": "travel-places",
  Activities: "activities",
  Objects: "objects",
  Symbols: "symbols",
  Flags: "flags",
};

const slugToGroupEntries = Object.entries(emojiGroupSlugs).map(([group, slug]) => [
  slug,
  group as EmojiGroupName,
]);

export const emojiGroupBySlug = Object.fromEntries(
  slugToGroupEntries,
) as Record<string, EmojiGroupName>;

export type SiteDictionary = {
  siteName: string;
  tagline: string;
  metaDescription: string;
  nav: {
    home: string;
    search: string;
    categories: string;
    trending: string;
  };
  language: string;
  homeTitle: string;
  homeDescription: string;
  searchPlaceholder: string;
  searchNoResults: string;
  showingResults: (shown: number, total: number) => string;
  emojiCountLabel: (count: number) => string;
  loadMore: string;
  copy: string;
  copied: string;
  copyFailed: string;
  viewDetails: string;
  tapToCopy: string;
  trendingTitle: string;
  trendingDescription: string;
  categoriesTitle: string;
  categoriesDescription: string;
  searchPageTitle: string;
  searchPageDescription: string;
  emojiDetails: string;
  relatedEmoji: string;
  unicodeVersion: string;
  emojiVersion: string;
  skinToneSupport: string;
  yes: string;
  no: string;
  backToCategory: string;
  statsEmoji: string;
  statsCategory: string;
  statsLocale: string;
  footerNote: string;
  exploreCategories: string;
  exploreTrending: string;
  categoryLabels: Record<EmojiGroupName, string>;
};

const dictionaries: Record<Locale, SiteDictionary> = {
  en: {
    siteName: "Emoji Atlas",
    tagline: "A global SEO-ready emoji index with search, trends, and categories.",
    metaDescription:
      "Explore the full global emoji collection with fast search, category pages, trending emojis, and detailed emoji metadata.",
    nav: {
      home: "Home",
      search: "Search",
      categories: "Categories",
      trending: "Trending",
    },
    language: "Language",
    homeTitle: "Global Emoji Knowledge Base",
    homeDescription:
      "Browse and copy the complete Unicode emoji set used across global platforms.",
    searchPlaceholder: "Search emoji by name, keyword, or symbol...",
    searchNoResults: "No emoji found. Try another keyword.",
    showingResults: (shown, total) => `Showing ${shown} of ${total} emoji`,
    emojiCountLabel: (count) => `${count} emoji`,
    loadMore: "Load More",
    copy: "Copy",
    copied: "copied",
    copyFailed: "Copy failed. Please try again.",
    viewDetails: "View details",
    tapToCopy: "Tap emoji to copy instantly",
    trendingTitle: "Trending Emoji",
    trendingDescription:
      "Frequently used emoji across social platforms, chats, and global communities.",
    categoriesTitle: "Emoji Categories",
    categoriesDescription:
      "Browse all emoji by category to quickly discover related symbols.",
    searchPageTitle: "Emoji Search",
    searchPageDescription:
      "Search across the full emoji dataset and copy any emoji with one click.",
    emojiDetails: "Emoji Details",
    relatedEmoji: "Related Emoji",
    unicodeVersion: "Unicode Version",
    emojiVersion: "Emoji Version",
    skinToneSupport: "Skin Tone Support",
    yes: "Yes",
    no: "No",
    backToCategory: "Back to category",
    statsEmoji: "Total emoji",
    statsCategory: "Categories",
    statsLocale: "Supported languages",
    footerNote: "Built for SEO, speed, and delightful copy interactions.",
    exploreCategories: "Explore Categories",
    exploreTrending: "Explore Trending",
    categoryLabels: {
      "Smileys & Emotion": "Smileys & Emotion",
      "People & Body": "People & Body",
      "Animals & Nature": "Animals & Nature",
      "Food & Drink": "Food & Drink",
      "Travel & Places": "Travel & Places",
      Activities: "Activities",
      Objects: "Objects",
      Symbols: "Symbols",
      Flags: "Flags",
    },
  },
  zh: {
    siteName: "Emoji Atlas",
    tagline: "面向全球的 Emoji SEO 站点，含搜索、热门与分类。",
    metaDescription:
      "浏览完整 Unicode Emoji 集合，支持快速搜索、分类页、热门页和 Emoji 详情页。",
    nav: {
      home: "首页",
      search: "搜索",
      categories: "分类",
      trending: "热门",
    },
    language: "语言",
    homeTitle: "全球 Emoji 知识库",
    homeDescription: "覆盖全球平台使用的完整 Emoji 集合，支持一键复制。",
    searchPlaceholder: "按名称、关键词或符号搜索 Emoji...",
    searchNoResults: "未找到结果，请尝试其他关键词。",
    showingResults: (shown, total) => `已显示 ${shown} / ${total} 个 Emoji`,
    emojiCountLabel: (count) => `${count} 个 Emoji`,
    loadMore: "加载更多",
    copy: "复制",
    copied: "已复制",
    copyFailed: "复制失败，请重试。",
    viewDetails: "查看详情",
    tapToCopy: "点击 Emoji 即可复制",
    trendingTitle: "热门 Emoji",
    trendingDescription: "来自社交平台、聊天与全球社区的高频 Emoji。",
    categoriesTitle: "Emoji 分类",
    categoriesDescription: "按分类浏览全部 Emoji，更快找到你要的符号。",
    searchPageTitle: "Emoji 搜索",
    searchPageDescription: "在完整 Emoji 数据集中搜索，并一键复制。",
    emojiDetails: "Emoji 详情",
    relatedEmoji: "相关 Emoji",
    unicodeVersion: "Unicode 版本",
    emojiVersion: "Emoji 版本",
    skinToneSupport: "支持肤色",
    yes: "是",
    no: "否",
    backToCategory: "返回分类",
    statsEmoji: "Emoji 总量",
    statsCategory: "分类数",
    statsLocale: "支持语言",
    footerNote: "为 SEO、性能和高质量交互而构建。",
    exploreCategories: "浏览分类",
    exploreTrending: "查看热门",
    categoryLabels: {
      "Smileys & Emotion": "表情与情绪",
      "People & Body": "人物与身体",
      "Animals & Nature": "动物与自然",
      "Food & Drink": "食物与饮品",
      "Travel & Places": "旅行与地点",
      Activities: "活动",
      Objects: "物品",
      Symbols: "符号",
      Flags: "旗帜",
    },
  },
  fr: {
    siteName: "Emoji Atlas",
    tagline:
      "Un site emoji optimisé SEO avec recherche, tendances et pages par catégorie.",
    metaDescription:
      "Parcourez l’ensemble des emoji Unicode avec recherche rapide, pages catégories, tendances et fiches détaillées.",
    nav: {
      home: "Accueil",
      search: "Recherche",
      categories: "Catégories",
      trending: "Tendance",
    },
    language: "Langue",
    homeTitle: "Base mondiale des emoji",
    homeDescription:
      "Explorez l’ensemble complet des emoji utilisés sur les plateformes du monde entier.",
    searchPlaceholder: "Rechercher par nom, mot-clé ou symbole...",
    searchNoResults: "Aucun emoji trouvé. Essayez un autre mot-clé.",
    showingResults: (shown, total) => `${shown} emoji affichés sur ${total}`,
    emojiCountLabel: (count) => `${count} emoji`,
    loadMore: "Afficher plus",
    copy: "Copier",
    copied: "copié",
    copyFailed: "Échec de la copie. Réessayez.",
    viewDetails: "Voir les détails",
    tapToCopy: "Touchez un emoji pour copier",
    trendingTitle: "Emoji tendance",
    trendingDescription:
      "Emoji populaires sur les réseaux sociaux, la messagerie et les communautés mondiales.",
    categoriesTitle: "Catégories d’emoji",
    categoriesDescription:
      "Parcourez les emoji par catégorie pour trouver plus vite le bon symbole.",
    searchPageTitle: "Recherche d’emoji",
    searchPageDescription:
      "Recherchez dans la base complète et copiez un emoji en un clic.",
    emojiDetails: "Détails de l’emoji",
    relatedEmoji: "Emoji associés",
    unicodeVersion: "Version Unicode",
    emojiVersion: "Version Emoji",
    skinToneSupport: "Prise en charge des tons de peau",
    yes: "Oui",
    no: "Non",
    backToCategory: "Retour à la catégorie",
    statsEmoji: "Total emoji",
    statsCategory: "Catégories",
    statsLocale: "Langues prises en charge",
    footerNote: "Conçu pour le SEO, la vitesse et une excellente expérience de copie.",
    exploreCategories: "Voir les catégories",
    exploreTrending: "Voir les tendances",
    categoryLabels: {
      "Smileys & Emotion": "Smileys et émotions",
      "People & Body": "Personnes et corps",
      "Animals & Nature": "Animaux et nature",
      "Food & Drink": "Nourriture et boissons",
      "Travel & Places": "Voyages et lieux",
      Activities: "Activités",
      Objects: "Objets",
      Symbols: "Symboles",
      Flags: "Drapeaux",
    },
  },
  ar: {
    siteName: "Emoji Atlas",
    tagline: "موقع إيموجي متوافق مع SEO مع بحث وصفحات فئات وصفحة رائج.",
    metaDescription:
      "استكشف مجموعة الإيموجي الكاملة مع بحث سريع وصفحات للفئات والرائج وتفاصيل لكل إيموجي.",
    nav: {
      home: "الرئيسية",
      search: "بحث",
      categories: "الفئات",
      trending: "الرائج",
    },
    language: "اللغة",
    homeTitle: "قاعدة بيانات الإيموجي العالمية",
    homeDescription: "تصفح جميع الإيموجي المستخدمة عالميًا وانسخها بنقرة واحدة.",
    searchPlaceholder: "ابحث بالاسم أو الكلمة المفتاحية أو الرمز...",
    searchNoResults: "لم يتم العثور على نتائج. جرّب كلمة أخرى.",
    showingResults: (shown, total) => `عرض ${shown} من ${total} إيموجي`,
    emojiCountLabel: (count) => `${count} إيموجي`,
    loadMore: "عرض المزيد",
    copy: "نسخ",
    copied: "تم النسخ",
    copyFailed: "فشل النسخ. حاول مرة أخرى.",
    viewDetails: "عرض التفاصيل",
    tapToCopy: "اضغط على الإيموجي للنسخ",
    trendingTitle: "الإيموجي الرائجة",
    trendingDescription: "الإيموجي الأكثر استخدامًا في المنصات الاجتماعية والمحادثات حول العالم.",
    categoriesTitle: "فئات الإيموجي",
    categoriesDescription: "استعرض جميع الإيموجي حسب الفئة للوصول أسرع.",
    searchPageTitle: "بحث الإيموجي",
    searchPageDescription: "ابحث في مجموعة الإيموجي الكاملة وانسخ أي إيموجي فورًا.",
    emojiDetails: "تفاصيل الإيموجي",
    relatedEmoji: "إيموجي ذات صلة",
    unicodeVersion: "إصدار Unicode",
    emojiVersion: "إصدار Emoji",
    skinToneSupport: "دعم درجات لون البشرة",
    yes: "نعم",
    no: "لا",
    backToCategory: "العودة إلى الفئة",
    statsEmoji: "إجمالي الإيموجي",
    statsCategory: "عدد الفئات",
    statsLocale: "اللغات المدعومة",
    footerNote: "مبني للأداء وتجربة استخدام ممتازة.",
    exploreCategories: "استعرض الفئات",
    exploreTrending: "استعرض الرائج",
    categoryLabels: {
      "Smileys & Emotion": "الوجوه والمشاعر",
      "People & Body": "الأشخاص والجسم",
      "Animals & Nature": "الحيوانات والطبيعة",
      "Food & Drink": "الطعام والشراب",
      "Travel & Places": "السفر والأماكن",
      Activities: "الأنشطة",
      Objects: "الأشياء",
      Symbols: "الرموز",
      Flags: "الأعلام",
    },
  },
  ru: {
    siteName: "Emoji Atlas",
    tagline: "SEO-сайт про эмодзи: поиск, тренды, категории и карточки эмодзи.",
    metaDescription:
      "Полный каталог эмодзи Unicode с быстрым поиском, страницами категорий, трендами и деталями.",
    nav: {
      home: "Главная",
      search: "Поиск",
      categories: "Категории",
      trending: "Тренды",
    },
    language: "Язык",
    homeTitle: "Глобальная база эмодзи",
    homeDescription:
      "Просматривайте полный набор эмодзи, используемый на платформах по всему миру.",
    searchPlaceholder: "Искать по названию, ключевому слову или символу...",
    searchNoResults: "Ничего не найдено. Попробуйте другой запрос.",
    showingResults: (shown, total) => `Показано ${shown} из ${total} эмодзи`,
    emojiCountLabel: (count) => `${count} эмодзи`,
    loadMore: "Показать больше",
    copy: "Копировать",
    copied: "скопировано",
    copyFailed: "Не удалось скопировать. Попробуйте снова.",
    viewDetails: "Подробнее",
    tapToCopy: "Нажмите на эмодзи, чтобы скопировать",
    trendingTitle: "Трендовые эмодзи",
    trendingDescription:
      "Популярные эмодзи из соцсетей, мессенджеров и мировых сообществ.",
    categoriesTitle: "Категории эмодзи",
    categoriesDescription: "Смотрите эмодзи по категориям для быстрого поиска.",
    searchPageTitle: "Поиск эмодзи",
    searchPageDescription: "Поиск по полному набору эмодзи и копирование в один клик.",
    emojiDetails: "Детали эмодзи",
    relatedEmoji: "Похожие эмодзи",
    unicodeVersion: "Версия Unicode",
    emojiVersion: "Версия Emoji",
    skinToneSupport: "Поддержка оттенков кожи",
    yes: "Да",
    no: "Нет",
    backToCategory: "Назад к категории",
    statsEmoji: "Всего эмодзи",
    statsCategory: "Категории",
    statsLocale: "Поддерживаемые языки",
    footerNote: "Сделано для SEO, скорости и удобного копирования.",
    exploreCategories: "Смотреть категории",
    exploreTrending: "Смотреть тренды",
    categoryLabels: {
      "Smileys & Emotion": "Смайлы и эмоции",
      "People & Body": "Люди и тело",
      "Animals & Nature": "Животные и природа",
      "Food & Drink": "Еда и напитки",
      "Travel & Places": "Путешествия и места",
      Activities: "Активности",
      Objects: "Объекты",
      Symbols: "Символы",
      Flags: "Флаги",
    },
  },
  hi: {
    siteName: "Emoji Atlas",
    tagline: "SEO-तैयार इमोजी वेबसाइट: खोज, ट्रेंडिंग, कैटेगरी और डिटेल पेज।",
    metaDescription:
      "पूरे Unicode इमोजी संग्रह को खोजें, कॉपी करें और कैटेगरी/ट्रेंडिंग के साथ एक्सप्लोर करें।",
    nav: {
      home: "होम",
      search: "खोज",
      categories: "श्रेणियाँ",
      trending: "ट्रेंडिंग",
    },
    language: "भाषा",
    homeTitle: "ग्लोबल इमोजी नॉलेज बेस",
    homeDescription: "दुनिया भर में उपयोग होने वाले सभी इमोजी ब्राउज़ करें और तुरंत कॉपी करें।",
    searchPlaceholder: "नाम, कीवर्ड या चिन्ह से इमोजी खोजें...",
    searchNoResults: "कोई इमोजी नहीं मिला। दूसरा कीवर्ड आज़माएँ।",
    showingResults: (shown, total) => `${total} में से ${shown} इमोजी दिख रहे हैं`,
    emojiCountLabel: (count) => `${count} इमोजी`,
    loadMore: "और दिखाएँ",
    copy: "कॉपी",
    copied: "कॉपी हो गया",
    copyFailed: "कॉपी विफल। कृपया फिर प्रयास करें।",
    viewDetails: "विवरण देखें",
    tapToCopy: "कॉपी करने के लिए इमोजी पर टैप करें",
    trendingTitle: "ट्रेंडिंग इमोजी",
    trendingDescription:
      "सोशल प्लेटफॉर्म, चैट और वैश्विक कम्युनिटी में सबसे ज़्यादा इस्तेमाल होने वाले इमोजी।",
    categoriesTitle: "इमोजी श्रेणियाँ",
    categoriesDescription: "कैटेगरी के आधार पर इमोजी देखें और जल्दी खोजें।",
    searchPageTitle: "इमोजी खोज",
    searchPageDescription: "पूरा इमोजी डेटासेट खोजें और एक क्लिक में कॉपी करें।",
    emojiDetails: "इमोजी विवरण",
    relatedEmoji: "संबंधित इमोजी",
    unicodeVersion: "Unicode संस्करण",
    emojiVersion: "Emoji संस्करण",
    skinToneSupport: "स्किन टोन सपोर्ट",
    yes: "हाँ",
    no: "नहीं",
    backToCategory: "श्रेणी पर वापस जाएँ",
    statsEmoji: "कुल इमोजी",
    statsCategory: "श्रेणियाँ",
    statsLocale: "समर्थित भाषाएँ",
    footerNote: "SEO, स्पीड और स्मूथ कॉपी अनुभव के लिए बनाया गया।",
    exploreCategories: "श्रेणियाँ देखें",
    exploreTrending: "ट्रेंडिंग देखें",
    categoryLabels: {
      "Smileys & Emotion": "स्माइली और भावनाएँ",
      "People & Body": "लोग और शरीर",
      "Animals & Nature": "जानवर और प्रकृति",
      "Food & Drink": "भोजन और पेय",
      "Travel & Places": "यात्रा और स्थान",
      Activities: "गतिविधियाँ",
      Objects: "वस्तुएँ",
      Symbols: "प्रतीक",
      Flags: "झंडे",
    },
  },
  id: {
    siteName: "Emoji Atlas",
    tagline: "Situs emoji SEO dengan pencarian, tren, kategori, dan halaman detail.",
    metaDescription:
      "Jelajahi koleksi emoji Unicode lengkap dengan pencarian cepat, kategori, trending, dan detail emoji.",
    nav: {
      home: "Beranda",
      search: "Cari",
      categories: "Kategori",
      trending: "Trending",
    },
    language: "Bahasa",
    homeTitle: "Basis pengetahuan emoji global",
    homeDescription:
      "Lihat semua emoji yang dipakai secara global dan salin dengan sekali klik.",
    searchPlaceholder: "Cari emoji dengan nama, kata kunci, atau simbol...",
    searchNoResults: "Emoji tidak ditemukan. Coba kata kunci lain.",
    showingResults: (shown, total) => `Menampilkan ${shown} dari ${total} emoji`,
    emojiCountLabel: (count) => `${count} emoji`,
    loadMore: "Muat lebih banyak",
    copy: "Salin",
    copied: "tersalin",
    copyFailed: "Gagal menyalin. Coba lagi.",
    viewDetails: "Lihat detail",
    tapToCopy: "Ketuk emoji untuk menyalin",
    trendingTitle: "Emoji trending",
    trendingDescription:
      "Emoji yang sering dipakai di media sosial, chat, dan komunitas global.",
    categoriesTitle: "Kategori emoji",
    categoriesDescription: "Jelajahi semua emoji berdasarkan kategori.",
    searchPageTitle: "Pencarian emoji",
    searchPageDescription: "Cari di seluruh dataset emoji dan salin dengan cepat.",
    emojiDetails: "Detail emoji",
    relatedEmoji: "Emoji terkait",
    unicodeVersion: "Versi Unicode",
    emojiVersion: "Versi Emoji",
    skinToneSupport: "Dukungan warna kulit",
    yes: "Ya",
    no: "Tidak",
    backToCategory: "Kembali ke kategori",
    statsEmoji: "Total emoji",
    statsCategory: "Kategori",
    statsLocale: "Bahasa didukung",
    footerNote: "Dibuat untuk SEO, performa cepat, dan pengalaman salin yang mulus.",
    exploreCategories: "Jelajahi kategori",
    exploreTrending: "Jelajahi trending",
    categoryLabels: {
      "Smileys & Emotion": "Senyum & emosi",
      "People & Body": "Orang & tubuh",
      "Animals & Nature": "Hewan & alam",
      "Food & Drink": "Makanan & minuman",
      "Travel & Places": "Perjalanan & tempat",
      Activities: "Aktivitas",
      Objects: "Objek",
      Symbols: "Simbol",
      Flags: "Bendera",
    },
  },
  es: {
    siteName: "Emoji Atlas",
    tagline: "Sitio de emoji optimizado para SEO con búsqueda, tendencias y categorías.",
    metaDescription:
      "Explora la colección completa de emoji Unicode con búsqueda rápida, categorías, tendencia y detalles.",
    nav: {
      home: "Inicio",
      search: "Buscar",
      categories: "Categorías",
      trending: "Tendencias",
    },
    language: "Idioma",
    homeTitle: "Base global de emoji",
    homeDescription:
      "Navega por todos los emoji usados globalmente y cópialos al instante.",
    searchPlaceholder: "Buscar emoji por nombre, palabra clave o símbolo...",
    searchNoResults: "No se encontraron emoji. Prueba otra palabra clave.",
    showingResults: (shown, total) => `Mostrando ${shown} de ${total} emoji`,
    emojiCountLabel: (count) => `${count} emoji`,
    loadMore: "Cargar más",
    copy: "Copiar",
    copied: "copiado",
    copyFailed: "Error al copiar. Inténtalo de nuevo.",
    viewDetails: "Ver detalles",
    tapToCopy: "Toca un emoji para copiar",
    trendingTitle: "Emoji en tendencia",
    trendingDescription:
      "Emoji populares en redes sociales, chats y comunidades globales.",
    categoriesTitle: "Categorías de emoji",
    categoriesDescription:
      "Explora todos los emoji por categoría para encontrar más rápido.",
    searchPageTitle: "Búsqueda de emoji",
    searchPageDescription:
      "Busca en el dataset completo y copia cualquier emoji con un clic.",
    emojiDetails: "Detalles del emoji",
    relatedEmoji: "Emoji relacionados",
    unicodeVersion: "Versión Unicode",
    emojiVersion: "Versión Emoji",
    skinToneSupport: "Soporte de tono de piel",
    yes: "Sí",
    no: "No",
    backToCategory: "Volver a la categoría",
    statsEmoji: "Total de emoji",
    statsCategory: "Categorías",
    statsLocale: "Idiomas compatibles",
    footerNote: "Diseñado para SEO, velocidad y excelente experiencia de copia.",
    exploreCategories: "Explorar categorías",
    exploreTrending: "Explorar tendencias",
    categoryLabels: {
      "Smileys & Emotion": "Caritas y emociones",
      "People & Body": "Personas y cuerpo",
      "Animals & Nature": "Animales y naturaleza",
      "Food & Drink": "Comida y bebida",
      "Travel & Places": "Viajes y lugares",
      Activities: "Actividades",
      Objects: "Objetos",
      Symbols: "Símbolos",
      Flags: "Banderas",
    },
  },
  ja: {
    siteName: "Emoji Atlas",
    tagline: "検索・人気・カテゴリを備えた SEO 対応の絵文字サイト。",
    metaDescription:
      "Unicode の全絵文字を高速検索。カテゴリページ、トレンドページ、詳細ページに対応。",
    nav: {
      home: "ホーム",
      search: "検索",
      categories: "カテゴリ",
      trending: "トレンド",
    },
    language: "言語",
    homeTitle: "グローバル絵文字データベース",
    homeDescription: "世界中で使われる絵文字を一覧表示し、ワンクリックでコピー。",
    searchPlaceholder: "名前・キーワード・記号で絵文字を検索...",
    searchNoResults: "絵文字が見つかりません。別のキーワードをお試しください。",
    showingResults: (shown, total) => `${total} 件中 ${shown} 件を表示`,
    emojiCountLabel: (count) => `${count} 件の絵文字`,
    loadMore: "もっと見る",
    copy: "コピー",
    copied: "コピーしました",
    copyFailed: "コピーに失敗しました。再試行してください。",
    viewDetails: "詳細を見る",
    tapToCopy: "絵文字をタップしてコピー",
    trendingTitle: "トレンド絵文字",
    trendingDescription:
      "SNS、チャット、グローバルコミュニティでよく使われる絵文字。",
    categoriesTitle: "絵文字カテゴリ",
    categoriesDescription:
      "カテゴリ別に絵文字を閲覧して、目的の記号を素早く見つけられます。",
    searchPageTitle: "絵文字検索",
    searchPageDescription: "全絵文字データから検索して、すぐにコピーできます。",
    emojiDetails: "絵文字の詳細",
    relatedEmoji: "関連絵文字",
    unicodeVersion: "Unicode バージョン",
    emojiVersion: "Emoji バージョン",
    skinToneSupport: "肌色対応",
    yes: "はい",
    no: "いいえ",
    backToCategory: "カテゴリに戻る",
    statsEmoji: "総絵文字数",
    statsCategory: "カテゴリ数",
    statsLocale: "対応言語数",
    footerNote: "SEO・高速表示・快適なコピー体験のために設計。",
    exploreCategories: "カテゴリを見る",
    exploreTrending: "トレンドを見る",
    categoryLabels: {
      "Smileys & Emotion": "顔と感情",
      "People & Body": "人物と身体",
      "Animals & Nature": "動物と自然",
      "Food & Drink": "食べ物と飲み物",
      "Travel & Places": "旅行と場所",
      Activities: "アクティビティ",
      Objects: "オブジェクト",
      Symbols: "記号",
      Flags: "旗",
    },
  },
  ko: {
    siteName: "Emoji Atlas",
    tagline: "검색, 트렌딩, 카테고리, 상세 페이지를 갖춘 SEO 이모지 사이트.",
    metaDescription:
      "전체 Unicode 이모지를 빠르게 검색하고 카테고리/트렌딩/상세 페이지로 탐색하세요.",
    nav: {
      home: "홈",
      search: "검색",
      categories: "카테고리",
      trending: "트렌딩",
    },
    language: "언어",
    homeTitle: "글로벌 이모지 데이터베이스",
    homeDescription:
      "전 세계 플랫폼에서 사용되는 전체 이모지를 탐색하고 즉시 복사하세요.",
    searchPlaceholder: "이름, 키워드 또는 기호로 이모지를 검색하세요...",
    searchNoResults: "검색 결과가 없습니다. 다른 키워드를 입력해 보세요.",
    showingResults: (shown, total) => `${total}개 중 ${shown}개 표시`,
    emojiCountLabel: (count) => `${count}개 이모지`,
    loadMore: "더 보기",
    copy: "복사",
    copied: "복사됨",
    copyFailed: "복사에 실패했습니다. 다시 시도해 주세요.",
    viewDetails: "상세 보기",
    tapToCopy: "이모지를 눌러 복사",
    trendingTitle: "트렌딩 이모지",
    trendingDescription:
      "소셜 플랫폼, 채팅, 글로벌 커뮤니티에서 자주 사용되는 이모지.",
    categoriesTitle: "이모지 카테고리",
    categoriesDescription:
      "카테고리별로 이모지를 탐색하여 원하는 기호를 빠르게 찾으세요.",
    searchPageTitle: "이모지 검색",
    searchPageDescription: "전체 이모지 데이터셋에서 검색하고 한 번에 복사하세요.",
    emojiDetails: "이모지 상세",
    relatedEmoji: "관련 이모지",
    unicodeVersion: "Unicode 버전",
    emojiVersion: "Emoji 버전",
    skinToneSupport: "피부 톤 지원",
    yes: "예",
    no: "아니오",
    backToCategory: "카테고리로 돌아가기",
    statsEmoji: "전체 이모지",
    statsCategory: "카테고리",
    statsLocale: "지원 언어",
    footerNote: "SEO, 속도, 편리한 복사 경험을 위해 설계되었습니다.",
    exploreCategories: "카테고리 보기",
    exploreTrending: "트렌딩 보기",
    categoryLabels: {
      "Smileys & Emotion": "스마일과 감정",
      "People & Body": "사람과 신체",
      "Animals & Nature": "동물과 자연",
      "Food & Drink": "음식과 음료",
      "Travel & Places": "여행과 장소",
      Activities: "활동",
      Objects: "사물",
      Symbols: "기호",
      Flags: "국기",
    },
  },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}

export function getCategoryLabel(locale: Locale, group: EmojiGroupName) {
  return dictionaries[locale].categoryLabels[group];
}

export function getTextDirection(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

export function getPreferredLocale(acceptLanguageHeader: string | null | undefined): Locale {
  if (!acceptLanguageHeader) {
    return defaultLocale;
  }

  const tags = acceptLanguageHeader
    .split(",")
    .map((part) => part.trim().split(";")[0]?.toLowerCase())
    .filter(Boolean) as string[];

  for (const tag of tags) {
    if (isLocale(tag)) {
      return tag;
    }

    const shortTag = tag.split("-")[0];
    if (shortTag && isLocale(shortTag)) {
      return shortTag;
    }
  }

  return defaultLocale;
}
