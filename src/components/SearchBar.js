import React, { useState, useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const { isDarkMode } = useContext(ThemeContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search problems..."
          className={`w-full px-4 py-2 pl-10 rounded-lg placeholder-opacity-50 focus:outline-none transition-all duration-300 theme-transition ${
            isDarkMode
              ? 'bg-dark-card border-2 border-usely-green-soft text-dark-text placeholder-dark-text-secondary focus:border-usely-green-softer'
              : 'bg-light-card border-2 border-usely-green-soft text-light-text placeholder-light-text-secondary focus:border-usely-green-softer'
          }`}
        />
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg className="h-5 w-5 text-usely-green-soft" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>
    </form>
  );
};

export default SearchBar;
