"use client";

import Link from "next/link";
import { copyEmoji } from "@/lib/client-utils";
import { useI18n } from "@/components/I18nProvider";

export default function EmojiGrid({
  items,
  showCodepoint = false,
  showDetailLink = true,
  onCopied,
  emptyText,
}) {
  const { t } = useI18n();

  if (!items.length) {
    return <div className="empty-state">{emptyText || t("emojiGrid.empty")}</div>;
  }

  return (
    <div className="emoji-grid" aria-live="polite">
      {items.map((item) => (
        <div key={item.slug} style={{ display: "grid", gap: "0.32rem" }}>
          <button
            type="button"
            className="emoji-card"
            title={`${item.name} | ${t("emojiGrid.clickCopy")}`}
            aria-label={`${item.name} ${t("emojiGrid.clickCopy")}`}
            onClick={async () => {
              const copied = await copyEmoji(item.emoji);
              if (copied) {
                onCopied?.(item);
              }
            }}
          >
            <span className="emoji">{item.emoji}</span>
            {showCodepoint ? <span className="tag">{item.codepoint.split(" ")[0]}</span> : null}
          </button>

          {showDetailLink ? (
            <Link
              className="chip"
              href={`/emoji/${item.slug}`}
              style={{
                padding: "0.2rem 0.55rem",
                fontSize: "0.73rem",
                textAlign: "center",
              }}
            >
              {t("common.detail")}
            </Link>
          ) : null}
        </div>
      ))}
    </div>
  );
}
