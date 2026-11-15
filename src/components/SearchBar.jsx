import React, { useState } from 'react';

const SearchBar = React.memo(({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search recipes, ingredients, or cuisines..."
          aria-label="Search recipes"
          className="w-full min-w-0 rounded-full bg-white py-3 pl-12 pr-4 text-base text-cafe-noir shadow-lg transition-all duration-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-hunter-green focus:shadow-xl sm:py-4 sm:pl-14 sm:pr-6 sm:text-lg"
        />
        <button
          type="submit"
          aria-label="Submit recipe search"
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors hover:text-hunter-green"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
      </form>
    </div>
  );
});

export default SearchBar;
