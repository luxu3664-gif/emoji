import { CATEGORY_META, SEO } from "@/lib/category-meta";
import { getAllEmoji } from "@/lib/emoji-data";

export default function sitemap() {
  const now = new Date();
  const allEmoji = getAllEmoji();

  const staticPages = [
    {
      url: `${SEO.siteUrl}/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${SEO.siteUrl}/categories`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${SEO.siteUrl}/trending`,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 0.95,
    },
  ];

  const categoryPages = CATEGORY_META.filter((item) => item.key !== "all").map((item) => ({
    url: `${SEO.siteUrl}/categories/${item.key}`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.9,
  }));

  const emojiPages = allEmoji.map((item) => ({
    url: `${SEO.siteUrl}/emoji/${item.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.72,
  }));

  return [...staticPages, ...categoryPages, ...emojiPages];
}
