import { useState } from 'react';

const DEFAULT_SEARCH = 'chicken';

function useSearchTerm() {
  const [searchTerm, setSearchTerm] = useState(DEFAULT_SEARCH);
  return { searchTerm, setSearchTerm, DEFAULT_SEARCH };
}

export default useSearchTerm;
