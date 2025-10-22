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

export default TextInput;