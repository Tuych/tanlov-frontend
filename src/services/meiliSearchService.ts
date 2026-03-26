import { MeiliSearch } from 'meilisearch';
import { SearchCourseItem } from '@/types/search';

const client = new MeiliSearch({
  host: process.env.NEXT_PUBLIC_MEILISEARCH_HOST as string,
  apiKey: process.env.NEXT_PUBLIC_MEILISEARCH_SEARCH_KEY as string,
});

const coursesIndex = client.index('courses');

export const searchService = {
  async getSuggestions(query: string) {
    if (!query.trim()) return [];
    const response = await coursesIndex.search<SearchCourseItem>(query, {
      limit: 5,
      attributesToRetrieve: ['id', 'title', 'author_name'],
    });
    return response.hits;
  },

  async searchCourses(
    query: string,
    filters: string[] = [],
    offset: number = 0,
    limit: number = 9
  ) {
    return await coursesIndex.search<SearchCourseItem>(query, {
      facets: ['price', 'language', 'location_type', 'regions', 'districts'],
      filter: filters,
      offset: offset,
      limit: limit,
    });
  },
};
