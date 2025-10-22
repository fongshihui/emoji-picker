

// ============================================
// FILE: utils/emojiFilter.ts
// ============================================

const filterEmojis = (searchTerm: string, data: EmojiCategory[]): Emoji[] => {
  if (!searchTerm) {
    return data.flatMap(category => category.emojis);
  }
  
  const lowerSearch = searchTerm.toLowerCase();
  return data
    .flatMap(category => category.emojis)
    .filter(emoji => emoji.name.toLowerCase().includes(lowerSearch));
};

const getGroupedEmojis = (searchTerm: string, data: EmojiCategory[]): EmojiCategory[] => {
  if (!searchTerm) {
    return data;
  }
  
  const lowerSearch = searchTerm.toLowerCase();
  return data
    .map(category => ({
      category: category.category,
      emojis: category.emojis.filter(emoji => 
        emoji.name.toLowerCase().includes(lowerSearch)
      )
    }))
    .filter(category => category.emojis.length > 0);
};

// ============================================
// FILE: components/EmojiPicker.tsx
// ============================================

const EmojiPicker: React.FC<EmojiPickerProps> = ({ onEmojiSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  
  const pickerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const filteredEmojis = filterEmojis(searchTerm, emojiData);
  const groupedCategories = getGroupedEmojis(searchTerm, emojiData);

  const resetPicker = () => {
    setIsOpen(false);
    setSearchTerm('');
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

  // Custom hooks
  useClickOutside(pickerRef, resetPicker, isOpen);
  
  useKeyboardNavigation(
    isOpen,
    filteredEmojis.length,
    selectedIndex,
    setSelectedIndex,
    handleEmojiSelect,
    resetPicker
  );

  // Focus search input when overlay opens
  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen]);

  // Scroll selected emoji into view
  useEffect(() => {
    if (isOpen && overlayRef.current) {
      const selectedElement = overlayRef.current.querySelector(
        `.emoji-item:nth-child(${selectedIndex + 1})`
      );
      if (selectedElement) {
        selectedElement.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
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

// ============================================
// FILE: components/TextInput.tsx
// ============================================

interface TextInputProps {
  value: string;
  onChange: (value: string) => void;
  inputRef: React.RefObject<HTMLInputElement>;
}

const TextInput: React.FC<TextInputProps> = ({ value, onChange, inputRef }) => {
  return (
    <input
      ref={inputRef}
      type="text"
      className="text-input"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Type here or add emojis..."
    />
  );
};

// ============================================
// FILE: components/FeaturesList.tsx
// ============================================

const FeaturesList: React.FC = () => {
  return (
    <div className="features">
      <h2>Features Implemented</h2>
      <ul>
        <li>✅ Click emoji button to open/close picker</li>
        <li>✅ Click emoji to insert at end of text</li>
        <li>✅ Click outside overlay to close</li>
        <li>✅ <strong>Bonus:</strong> Keyboard navigation (Arrow keys + Enter)</li>
        <li>✅ <strong>Bonus:</strong> Search functionality</li>
        <li>✅ <strong>Bonus:</strong> Category grouping (Smileys, Gestures, Animals)</li>
      </ul>
      
      <div className="keyboard-shortcuts">
        <h3>Keyboard Shortcuts</h3>
        <ul>
          <li><kbd>←</kbd> <kbd>→</kbd> <kbd>↑</kbd> <kbd>↓</kbd> Navigate emojis</li>
          <li><kbd>Enter</kbd> Select emoji</li>
          <li><kbd>Esc</kbd> Close picker</li>
        </ul>
      </div>
    </div>
  );
};

// ============================================
// FILE: styles.css
// ============================================

const styles = `
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
  }

  .app {
    min-height: 100vh;
    padding: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .container {
    background: white;
    border-radius: 16px;
    padding: 40px;
    max-width: 600px;
    width: 100%;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  }

  h1 {
    color: #2d3748;
    margin-bottom: 8px;
    font-size: 28px;
  }

  .subtitle {
    color: #718096;
    margin-bottom: 24px;
    font-size: 14px;
  }

  .input-wrapper {
    position: relative;
    display: flex;
    gap: 8px;
    margin-bottom: 32px;
  }

  .text-input {
    flex: 1;
    padding: 12px 16px;
    font-size: 16px;
    border: 2px solid #e2e8f0;
    border-radius: 8px;
    outline: none;
    transition: border-color 0.2s;
  }

  .text-input:focus {
    border-color: #667eea;
  }

  .emoji-picker {
    position: relative;
  }

  .emoji-picker-button {
    width: 48px;
    height: 48px;
    border: 2px solid #e2e8f0;
    border-radius: 8px;
    background: white;
    cursor: pointer;
    font-size: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;
  }

  .emoji-picker-button:hover {
    background: #f7fafc;
    border-color: #667eea;
    transform: scale(1.05);
  }

  .emoji-overlay {
    position: absolute;
    right: 0;
    top: 56px;
    width: 320px;
    background: white;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
    z-index: 1000;
    overflow: hidden;
  }

  .emoji-search {
    padding: 12px;
    border-bottom: 1px solid #e2e8f0;
  }

  .emoji-search-input {
    width: 100%;
    padding: 8px 12px;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    font-size: 14px;
    outline: none;
  }

  .emoji-search-input:focus {
    border-color: #667eea;
  }

  .emoji-content {
    max-height: 320px;
    overflow-y: auto;
  }

  .emoji-content::-webkit-scrollbar {
    width: 8px;
  }

  .emoji-content::-webkit-scrollbar-track {
    background: #f7fafc;
  }

  .emoji-content::-webkit-scrollbar-thumb {
    background: #cbd5e0;
    border-radius: 4px;
  }

  .emoji-categories {
    padding: 8px;
  }

  .emoji-category {
    margin-bottom: 16px;
  }

  .emoji-category:last-child {
    margin-bottom: 0;
  }

  .category-title {
    font-size: 12px;
    font-weight: 600;
    color: #718096;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 8px;
    padding: 0 4px;
  }

  .emoji-grid-wrapper {
    padding: 8px;
  }

  .emoji-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 4px;
  }

  .emoji-item {
    width: 100%;
    aspect-ratio: 1;
    border: none;
    background: transparent;
    font-size: 28px;
    cursor: pointer;
    border-radius: 6px;
    transition: all 0.15s;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .emoji-item:hover {
    background: #f7fafc;
    transform: scale(1.15);
  }

  .emoji-item.selected {
    background: #edf2f7;
    outline: 2px solid #667eea;
  }

  .no-results {
    padding: 32px;
    text-align: center;
    color: #a0aec0;
    font-size: 14px;
  }

  .features {
    background: #f7fafc;
    border-radius: 8px;
    padding: 24px;
  }

  .features h2 {
    font-size: 18px;
    color: #2d3748;
    margin-bottom: 16px;
  }

  .features h3 {
    font-size: 16px;
    color: #2d3748;
    margin: 20px 0 12px 0;
  }

  .features ul {
    list-style: none;
  }

  .features li {
    color: #4a5568;
    padding: 6px 0;
    font-size: 14px;
  }

  .keyboard-shortcuts {
    margin-top: 16px;
    padding-top: 16px;
    border-top: 1px solid #e2e8f0;
  }

  kbd {
    background: white;
    border: 1px solid #cbd5e0;
    border-radius: 4px;
    padding: 2px 6px;
    font-family: monospace;
    font-size: 12px;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  }

  @media (max-width: 640px) {
    .container {
      padding: 24px;
    }

    .emoji-overlay {
      width: 280px;
    }

    .emoji-grid {
      grid-template-columns: repeat(5, 1fr);
    }

    .emoji-item {
      font-size: 24px;
    }
  }
`;

const styleSheet = document.createElement("style");
styleSheet.textContent = styles;
document.head.appendChild(styleSheet);

// ============================================
// FILE: App.tsx
// ============================================

const App: React.FC = () => {
  const [inputValue, setInputValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleEmojiSelect = (emoji: string) => {
    setInputValue(prev => prev + emoji);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div className="app">
      <div className="container">
        <h1>Emoji Picker Component</h1>
        <p className="subtitle">Click the emoji button to open the picker</p>
        
        <div className="input-wrapper">
          <TextInput
            value={inputValue}
            onChange={setInputValue}
            inputRef={inputRef}
          />
          <EmojiPicker onEmojiSelect={handleEmojiSelect} />
        </div>

        <FeaturesList />
      </div>
    </div>
  );
};

export default App;