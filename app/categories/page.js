import CategoriesClient from "@/components/CategoriesClient";
import { getAllEmoji, getCategoryMeta, getCategoryStats } from "@/lib/emoji-data";

export const metadata = {
  title: "Emoji 分类页",
  description: "按笑脸、人物、食物、活动、符号、旗帜等分类浏览 emoji，支持搜索、排序与一键复制。",
  alternates: {
    canonical: "/categories",
  },
};

export default function CategoriesPage() {
  const allEmoji = getAllEmoji();
  const categoryStats = getCategoryStats();
  const categoryMeta = getCategoryMeta("all");

  return (
    <CategoriesClient
      allEmoji={allEmoji}
      categoryStats={categoryStats}
      initialCategory="all"
      title={categoryMeta.name}
      description={categoryMeta.description}
    />
  );
}
