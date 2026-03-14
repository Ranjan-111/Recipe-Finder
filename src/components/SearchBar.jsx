import { useState } from 'react';

function SearchBar({ onSearch }) {
  const [input, setInput] = useState('');

  const handleChange = (e) => {
    const value = e.target.value;
    setInput(value);
    // call onSearch on every keystroke for live search
    // when input is cleared, pass empty string so parent resets to defaults
    onSearch(value.trim());
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search by ingredient or dish name..."
        value={input}
        onChange={handleChange}
      />
    </div>
  );
}

export default SearchBar;
