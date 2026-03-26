import { useState, useEffect } from 'react';
import { searchService } from '@/services/meiliSearchService';
import { SearchCourseItem } from '@/types/search';
import { useDebounce } from '@/hooks/useDebounce';

export const useAutocomplete = (query: string) => {
  const [suggestions, setSuggestions] = useState<SearchCourseItem[]>([]);
  const [showResults, setShowResults] = useState(false);

  // 300ms kutish logikasi
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (debouncedQuery.length > 1) {
        try {
          const results = await searchService.getSuggestions(debouncedQuery);
          setSuggestions(results);
          setShowResults(true);
        } catch (error) {
          console.error('Meilisearch xatosi:', error);
        }
      } else {
        setSuggestions([]);
        setShowResults(false);
      }
    };

    fetchSuggestions();
  }, [debouncedQuery]);

  return { suggestions, showResults, setShowResults };
};
