import type { MetadataRoute } from "next";

import { allEmojis, categories } from "@/src/lib/emoji-data";
import { locales } from "@/src/lib/i18n";
import { absoluteUrl } from "@/src/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const baseRoutes = ["", "/search", "/categories", "/trending"];

  const baseEntries = locales.flatMap((locale) =>
    baseRoutes.map(
      (route): MetadataRoute.Sitemap[number] => ({
        url: absoluteUrl(`/${locale}${route}`),
        lastModified: now,
        changeFrequency: route === "" ? "daily" : "weekly",
        priority: route === "" ? 1 : 0.8,
      }),
    ),
  );

  const categoryEntries = locales.flatMap((locale) =>
    categories.map(
      (category): MetadataRoute.Sitemap[number] => ({
        url: absoluteUrl(`/${locale}/categories/${category.slug}`),
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.75,
      }),
    ),
  );

  const emojiEntries = locales.flatMap((locale) =>
    allEmojis.map(
      (emoji): MetadataRoute.Sitemap[number] => ({
        url: absoluteUrl(`/${locale}/emoji/${emoji.slug}`),
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.6,
      }),
    ),
  );

  return [...baseEntries, ...categoryEntries, ...emojiEntries];
}
