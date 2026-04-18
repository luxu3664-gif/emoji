import { notFound } from "next/navigation";
import CategoriesClient from "@/components/CategoriesClient";
import { CATEGORY_KEY_SET } from "@/lib/category-meta";
import { getAllEmoji, getCategoryMeta, getCategoryStats } from "@/lib/emoji-data";

export function generateStaticParams() {
  return getCategoryStats().map((item) => ({ category: item.key }));
}

export async function generateMetadata({ params }) {
  const { category } = await params;
  if (!CATEGORY_KEY_SET.has(category) || category === "all") {
    return {
      title: "Emoji 分类页",
      description: "按分类浏览 emoji。",
    };
  }

  const meta = getCategoryMeta(category);
  return {
    title: `${meta.name} Emoji 分类`,
    description: `${meta.description}，支持搜索、排序和一键复制。`,
    alternates: {
      canonical: `/categories/${category}`,
    },
  };
}

export default async function CategoryDetailPage({ params }) {
  const { category } = await params;

  if (!CATEGORY_KEY_SET.has(category) || category === "all") {
    notFound();
  }

  const allEmoji = getAllEmoji();
  const categoryStats = getCategoryStats();
  const meta = getCategoryMeta(category);

  return (
    <CategoriesClient
      allEmoji={allEmoji}
      categoryStats={categoryStats}
      initialCategory={category}
      title={meta.name}
      description={meta.description}
    />
  );
}
