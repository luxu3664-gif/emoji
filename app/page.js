import HomeClient from "@/components/HomeClient";
import { getAllEmoji, getCategoryStats, summarizeCatalog } from "@/lib/emoji-data";
import { SEO } from "@/lib/category-meta";

export const metadata = {
  title: "Emoji Atlas 首页",
  description: "全球 emoji 目录首页，支持分类浏览、趋势追踪、一键复制和移动端友好体验。",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const allEmoji = getAllEmoji();
  const categories = getCategoryStats();
  const summary = summarizeCatalog();

  const jsonLdWebsite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SEO.siteName,
    url: SEO.siteUrl,
    description: SEO.description,
    inLanguage: "zh-CN",
  };

  const jsonLdCollection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Emoji Atlas 首页",
    url: `${SEO.siteUrl}/`,
    about: "Unicode Emoji",
    isPartOf: {
      "@type": "WebSite",
      name: SEO.siteName,
      url: SEO.siteUrl,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebsite) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdCollection) }} />
      <HomeClient allEmoji={allEmoji} categories={categories} summary={summary} />
    </>
  );
}
