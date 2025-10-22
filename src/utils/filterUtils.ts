import type { Emoji, EmojiCategory } from "./types";

/**
 * Filters emojis based on a search term.
 * Matches both emoji names and the emoji character itself.
 */
export const filterEmojis = (searchTerm: string, emojiData: EmojiCategory[]): Emoji[] => {
  if (!searchTerm.trim()) return [];

  const lower = searchTerm.toLowerCase();
  return emojiData.flatMap((category) =>
    category.emojis.filter(
      (emoji) =>
        emoji.name.toLowerCase().includes(lower) ||
        emoji.emoji.includes(searchTerm)
    )
  );
};

/**
 * Groups emojis by category.
 * If searchTerm is empty, return all categories.
 * Otherwise, returns only categories containing matching emojis.
 */
export const getGroupedEmojis = (searchTerm: string, emojiData: EmojiCategory[]): EmojiCategory[] => {
  if (!searchTerm.trim()) return emojiData;

  const lower = searchTerm.toLowerCase();
  return emojiData
    .map((category) => ({
      ...category,
      emojis: category.emojis.filter(
        (emoji) =>
          emoji.name.toLowerCase().includes(lower) ||
          emoji.emoji.includes(searchTerm)
      ),
    }))
    .filter((category) => category.emojis.length > 0);
};
