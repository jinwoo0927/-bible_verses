import { useState, useEffect } from 'react';

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('app_favorites');
    if (saved) {
      try {
        setFavorites(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse favorites', e);
      }
    }
  }, []);

  const toggleFavorite = (verseId: string) => {
    setFavorites(prev => {
      const next = prev.includes(verseId)
        ? prev.filter(id => id !== verseId)
        : [...prev, verseId];
      localStorage.setItem('app_favorites', JSON.stringify(next));
      return next;
    });
  };

  const isFavorite = (verseId: string) => favorites.includes(verseId);

  return { favorites, toggleFavorite, isFavorite };
}
