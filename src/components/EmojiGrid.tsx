import type {Emoji} from '../utils/types';
interface EmojiGridProps {
  emojis: Emoji[];
  selectedIndex: number;
  onEmojiClick: (emoji: string) => void;
  startIndex?: number;
}

const EmojiGrid: React.FC<EmojiGridProps> = ({ 
  emojis, 
  selectedIndex, 
  onEmojiClick,
  startIndex = 0 
}) => {
  return (
    <div className="emoji-grid">
      {emojis.map((emoji, index) => {
        const globalIndex = startIndex + index;
        return (
          <button
            key={`${emoji.emoji}-${index}`}
            className={`emoji-item ${globalIndex === selectedIndex ? 'selected' : ''}`}
            onClick={() => onEmojiClick(emoji.emoji)}
            title={emoji.name}
            type="button"
          >
            {emoji.emoji}
          </button>
        );
      })}
    </div>
  );
};

export default EmojiGrid;