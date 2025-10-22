import React from "react";
import EmojiGrid from "./EmojiGrid";
import type {Emoji} from '../utils/types';

interface EmojiCategoryData {
  category: string;
  emojis: Emoji[];
}

interface EmojiCategoryProps {
  category: EmojiCategoryData;
  selectedIndex: number;
  onEmojiClick: (emoji: string) => void;
  startIndex: number;
}

const EmojiCategory: React.FC<EmojiCategoryProps> = ({
  category,
  selectedIndex,
  onEmojiClick,
  startIndex
}) => {
  return (
    <div className="emoji-category">
      <div className="category-title">{category.category}</div>
      <EmojiGrid
        emojis={category.emojis}
        selectedIndex={selectedIndex}
        onEmojiClick={onEmojiClick}
        startIndex={startIndex}
      />
    </div>
  );
};

export default EmojiCategory;
