import React from "react";
import EmojiGrid from "./EmojiGrid";
import EmojiSearchInput from "./EmojiSearchInput";
import EmojiCategoryComponent from "./EmojiCategory";
import { emojiData } from "../utils/emojiData"; 
import type { Emoji, EmojiCategory } from "../utils/types";
interface EmojiOverlayProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  filteredEmojis: Emoji[];
  groupedCategories: EmojiCategory[];
  selectedIndex: number;
  onEmojiClick: (emoji: string) => void;
  searchInputRef: React.RefObject<HTMLInputElement>;
  overlayRef: React.RefObject<HTMLDivElement>;
}

const EmojiOverlay: React.FC<EmojiOverlayProps> = ({
  searchTerm,
  onSearchChange,
  filteredEmojis,
  groupedCategories,
  selectedIndex,
  onEmojiClick,
  searchInputRef,
  overlayRef
}) => {
  return (
    <div className="emoji-overlay" ref={overlayRef}>
      <EmojiSearchInput
        value={searchTerm}
        onChange={onSearchChange}
        inputRef={searchInputRef}
      />

      <div className="emoji-content">
        {searchTerm ? (
          <div className="emoji-grid-wrapper">
            {filteredEmojis.length > 0 ? (
              <EmojiGrid
                emojis={filteredEmojis}
                selectedIndex={selectedIndex}
                onEmojiClick={onEmojiClick}
              />
            ) : (
              <div className="no-results">No emojis found</div>
            )}
          </div>
        ) : (
          <div className="emoji-categories">
            {groupedCategories.map((category, categoryIndex) => {
              const startIndex = emojiData
                .slice(0, categoryIndex)
                .reduce((sum, cat) => sum + cat.emojis.length, 0);

              return (
                <EmojiCategoryComponent
                  key={category.category}
                  category={category}
                  selectedIndex={selectedIndex}
                  onEmojiClick={onEmojiClick}
                  startIndex={startIndex}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default EmojiOverlay;
