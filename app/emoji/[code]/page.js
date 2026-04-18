import EmojiDetailClient from "@/components/EmojiDetailClient";
import { getAllEmoji, getEmojiBySlug } from "@/lib/emoji-data";

export function generateStaticParams() {
  return getAllEmoji().map((item) => ({ code: item.slug }));
}

export async function generateMetadata({ params }) {
  const { code } = await params;
  const target = getEmojiBySlug(code);

  if (!target) {
    return {
      title: "Emoji 未找到",
      description: "这个 emoji 不存在，请从分类页或 Trending 页重新选择。",
      alternates: {
        canonical: `/emoji/${code}`,
      },
    };
  }

  return {
    title: `${target.emoji} ${target.name}`,
    description: `查看 ${target.emoji}（${target.name}）的分类、编码并一键复制到剪贴板。`,
    alternates: {
      canonical: `/emoji/${target.slug}`,
    },
    openGraph: {
      title: `${target.emoji} ${target.name} | Emoji Atlas`,
      description: `查看 ${target.emoji} 的分类、编码并一键复制。`,
      url: `/emoji/${target.slug}`,
    },
  };
}

export default async function EmojiDetailPage({ params }) {
  const { code } = await params;
  const allEmoji = getAllEmoji();
  const target = getEmojiBySlug(code);

  if (!target) {
    const fallback = allEmoji
      .slice()
      .sort((left, right) => right.baseScore - left.baseScore)
      .slice(0, 90);

    return <EmojiDetailClient item={null} related={[]} fallback={fallback} />;
  }

  const related = allEmoji
    .filter((item) => item.category === target.category && item.slug !== target.slug)
    .slice(0, 120);

  return <EmojiDetailClient item={target} related={related} fallback={[]} />;
}
