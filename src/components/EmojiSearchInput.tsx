interface EmojiSearchInputProps {
  value: string;
  onChange: (value: string) => void;
  inputRef: React.RefObject<HTMLInputElement>;
}

const EmojiSearchInput: React.FC<EmojiSearchInputProps> = ({ value, onChange, inputRef }) => {
  return (
    <div className="emoji-search">
      <input
        ref={inputRef}
        type="text"
        placeholder="Search emojis..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="emoji-search-input"
      />
    </div>
  );
};

export default EmojiSearchInput;