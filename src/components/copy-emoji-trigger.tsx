"use client";

import { type ReactNode, useState } from "react";
import { toast } from "sonner";

import { cn } from "@/src/lib/utils";

type CopyEmojiTriggerProps = {
  emoji: string;
  copyFailedText: string;
  className?: string;
  ariaLabel?: string;
  children: ReactNode;
};

export function CopyEmojiTrigger({
  emoji,
  copyFailedText,
  className,
  ariaLabel,
  children,
}: CopyEmojiTriggerProps) {
  const [isCopying, setIsCopying] = useState(false);

  async function copyWithFallback(text: string) {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Continue to fallback below.
      }
    }

    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      textarea.style.pointerEvents = "none";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      textarea.setSelectionRange(0, textarea.value.length);
      const copied = document.execCommand("copy");
      document.body.removeChild(textarea);
      return copied;
    } catch {
      return false;
    }
  }

  async function handleCopy() {
    if (isCopying) {
      return;
    }

    setIsCopying(true);
    try {
      console.log(1)
      const copied = await copyWithFallback(emoji);
      if (copied) {
        toast.success("copied", { description: emoji });
      } else {
        toast.error(copyFailedText);
      }
    } catch {
      toast.error(copyFailedText);
    } finally {
      setIsCopying(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(className)}
      aria-label={ariaLabel}
      disabled={isCopying}
    >
      {children}
    </button>
  );
}
