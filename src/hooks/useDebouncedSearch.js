import { useRef, useCallback } from 'react';

function useDebouncedSearch(onChange, onExitFavorites, defaultSearch = 'chicken') {
  const debounceTimer = useRef(null);

  return useCallback(
    (term) => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
      if (typeof onExitFavorites === 'function') onExitFavorites();
      debounceTimer.current = setTimeout(() => {
        if (term === '') onChange(defaultSearch);
        else onChange(term);
      }, 300);
    },
    [onChange, onExitFavorites, defaultSearch]
  );
}

export default useDebouncedSearch;
