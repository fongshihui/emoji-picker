import { useRef, useState } from "react";
import TextInput from "./components/TextInput";
import EmojiPicker from "./components/EmojiPicker";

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
      </div>
    </div>
  );
};

export default App;