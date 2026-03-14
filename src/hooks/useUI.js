import { useState } from 'react';

function useUI() {
  const [showVegOnly, setShowVegOnly] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);

  const toggleVeg = () => {
    setShowFavorites(false);
    setShowVegOnly((prev) => !prev);
  };

  const toggleFavorites = () => {
    setShowFavorites((prev) => {
      const next = !prev;
      if (next) setShowVegOnly(false);
      return next;
    });
  };

  return { showVegOnly, showFavorites, toggleVeg, toggleFavorites, setShowFavorites, setShowVegOnly };
}

export default useUI;
