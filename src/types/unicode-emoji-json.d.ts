declare module "unicode-emoji-json" {
  interface UnicodeEmojiMeta {
    name: string;
    slug: string;
    group: string;
    emoji_version: string;
    unicode_version: string;
    skin_tone_support: boolean;
  }

  const data: Record<string, UnicodeEmojiMeta>;
  export default data;
}
