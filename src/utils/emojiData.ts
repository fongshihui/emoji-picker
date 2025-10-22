import type { EmojiCategory } from '../utils/types';

const emojiData: EmojiCategory[] = [
  {
    category: 'Smileys',
    emojis: [
      { emoji: '🤗', name: 'hugging' },
      { emoji: '😇', name: 'angel' },
      { emoji: '😈', name: 'devil' },
      { emoji: '😡', name: 'angry' },
      { emoji: '😂', name: 'laughing' },
      { emoji: '🥳', name: 'party' },
      { emoji: '🤩', name: 'starstruck' },
      { emoji: '😍', name: 'heart eyes' },
      { emoji: '🤔', name: 'thinking' },
      { emoji: '😬', name: 'grimacing' }
    ]
  },
  {
    category: 'Gestures',
    emojis: [
      { emoji: '👏', name: 'clap' },
      { emoji: '👌', name: 'ok hand' },
      { emoji: '🙏', name: 'pray' },
      { emoji: '👍', name: 'thumbs up' },
      { emoji: '✌️', name: 'peace' },
      { emoji: '👋', name: 'wave' },
      { emoji: '🤙', name: 'call me' },
      { emoji: '🤝', name: 'handshake' },
      { emoji: '🤟', name: 'love you' },
      { emoji: '🤘', name: 'rock on' }
    ]
  },
  {
    category: 'Animals',
    emojis: [
      { emoji: '🐱', name: 'cat' },
      { emoji: '🐶', name: 'dog' },
      { emoji: '🐼', name: 'panda' },
      { emoji: '🐸', name: 'frog' },
      { emoji: '🦁', name: 'lion' },
      { emoji: '🦊', name: 'fox' },
      { emoji: '🐵', name: 'monkey' },
      { emoji: '🐨', name: 'koala' },
      { emoji: '🐭', name: 'mouse' },
      { emoji: '🐻', name: 'bear' }
    ]
  }
];

export { emojiData };