import { useEffect } from 'react';
const useKeyboardNavigation = (
  isActive: boolean,
  totalItems: number,
  selectedIndex: number,
  setSelectedIndex: (index: number) => void,
  onSelect: () => void,
  onClose: () => void,
  gridColumns: number = 5
) => {
  useEffect(() => {
    if (!isActive) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Enter') {
        onSelect();
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setSelectedIndex((selectedIndex + 1) % totalItems);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setSelectedIndex((selectedIndex - 1 + totalItems) % totalItems);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        const newIndex = selectedIndex + gridColumns;
        if (newIndex < totalItems) setSelectedIndex(newIndex);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const newIndex = selectedIndex - gridColumns;
        if (newIndex >= 0) setSelectedIndex(newIndex);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isActive, selectedIndex, totalItems, setSelectedIndex, onSelect, onClose, gridColumns]);
};

export default useKeyboardNavigation;