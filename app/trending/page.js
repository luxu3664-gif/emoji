import TrendingClient from "@/components/TrendingClient";
import { getAllEmoji } from "@/lib/emoji-data";

export const metadata = {
  title: "Emoji Trending 榜单",
  description: "查看 24 小时、7 天、30 天和历史维度的 Emoji Trending 榜单，点击即可复制。",
  alternates: {
    canonical: "/trending",
  },
};

export default function TrendingPage() {
  const allEmoji = getAllEmoji();
  return <TrendingClient allEmoji={allEmoji} />;
}
