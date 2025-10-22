interface Emoji {
  emoji: string;
  name: string;
}

interface EmojiCategory {
  category: string;
  emojis: Emoji[];
}

interface EmojiPickerProps {
  onEmojiSelect: (emoji: string) => void;
}

export type { Emoji, EmojiCategory, EmojiPickerProps };
