import React, { useState, useRef, useEffect } from "react";
import EmojiOverlay from "./EmojiOverlay";
import { emojiData } from "../utils/emojiData";
import { filterEmojis, getGroupedEmojis } from "../utils/filterUtils";
import { useClickOutside } from "../hooks/useClickOutside";
import useKeyboardNavigation from "../hooks/useKeyboardNavigation";
import type { EmojiPickerProps } from "../utils/types";

const EmojiPicker: React.FC<EmojiPickerProps> = ({ onEmojiSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const pickerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const filteredEmojis = filterEmojis(searchTerm, emojiData);
  const groupedCategories = getGroupedEmojis(searchTerm, emojiData);

  const resetPicker = () => {
    setIsOpen(false);
    setSearchTerm("");
    setSelectedIndex(0);
  };

  const handleEmojiClick = (emoji: string) => {
    onEmojiSelect(emoji);
    resetPicker();
  };

  const handleEmojiSelect = () => {
    if (filteredEmojis[selectedIndex]) {
      handleEmojiClick(filteredEmojis[selectedIndex].emoji);
    }
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setSelectedIndex(0);
  };

  // Close when clicking outside
  useClickOutside(pickerRef, resetPicker, isOpen);

  // Keyboard navigation
  useKeyboardNavigation(
    isOpen,
    filteredEmojis.length,
    selectedIndex,
    setSelectedIndex,
    handleEmojiSelect,
    resetPicker
  );

  // Focus search input when opened
  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen]);

  // Scroll selected emoji into view
  useEffect(() => {
    if (isOpen && overlayRef.current) {
      const selected = overlayRef.current.querySelector(
        `.emoji-item:nth-child(${selectedIndex + 1})`
      );
      selected?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [selectedIndex, isOpen]);

  return (
    <div className="emoji-picker" ref={pickerRef}>
      <button
        className="emoji-picker-button"
        onClick={() => setIsOpen(!isOpen)}
        type="button"
        aria-label="Open emoji picker"
      >
        😊
      </button>

      {isOpen && (
        <EmojiOverlay
          searchTerm={searchTerm}
          onSearchChange={handleSearchChange}
          filteredEmojis={filteredEmojis}
          groupedCategories={groupedCategories}
          selectedIndex={selectedIndex}
          onEmojiClick={handleEmojiClick}
          searchInputRef={searchInputRef}
          overlayRef={overlayRef}
        />
      )}
    </div>
  );
};

export default EmojiPicker;
