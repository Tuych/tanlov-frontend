'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Search } from 'lucide-react';
import { useAutocomplete } from './hooks/useAutocomplete';
import { SearchCourseItem } from '@/types/search';

interface SearchBlockProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  initialValue?: string;
  buttonText?: string;
}

export const SearchBlock: React.FC<SearchBlockProps> = ({
  onSearch,
  placeholder = 'Kurs, ustoz yoki markaz qidiring...',
  initialValue = '',
  buttonText = 'Qidirish',
}) => {
  const [query, setQuery] = useState(initialValue);
  const [isFocused, setIsFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const { suggestions, showResults, setShowResults } = useAutocomplete(query);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false);
        setIsFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [setShowResults]);

  const handleSearchClick = () => {
    setShowResults(false);
    setIsFocused(false);
    onSearch(query);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearchClick();
    }
  };

  const handleSuggestionClick = (suggestion: SearchCourseItem) => {
    setQuery(suggestion.title);
    setShowResults(false);
    setIsFocused(false);
  };

  return (
    <div ref={searchRef} className="relative w-full max-w-2xl">
      <div className="flex items-center gap-2">
        <div className="relative flex-grow">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsFocused(true)}
            placeholder={placeholder}
            className="w-full rounded-xl border border-gray-400 py-3 pr-4 pl-4 placeholder-gray-600 shadow-sm transition-all outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          />
        </div>

        <button
          onClick={handleSearchClick}
          className="flex items-center gap-2 rounded-xl bg-gray-900 px-6 py-3 font-medium text-white shadow-md transition-colors hover:bg-gray-700"
        >
          <Search size={20} />
          <span className="hidden sm:inline">{buttonText}</span>
        </button>
      </div>

      {/* YANGI: showResults dan tashqari isFocused ham true bo'lishi shart */}
      {showResults && isFocused && suggestions.length > 0 && (
        <div className="absolute top-full right-0 left-0 z-50 mt-2 overflow-hidden rounded-xl border border-gray-100 bg-white shadow-xl">
          {suggestions.map((item) => (
            <div
              key={item.id}
              onClick={() => handleSuggestionClick(item)}
              className="flex cursor-pointer flex-col border-b border-gray-50 px-4 py-3 last:border-0 hover:bg-indigo-50"
            >
              <div className="flex items-center gap-2 font-medium text-gray-800">
                <Search size={14} className="text-gray-400" />
                {item.title}
              </div>
              <span className="ml-6 text-xs text-gray-500">
                {item.author?.full_name}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
