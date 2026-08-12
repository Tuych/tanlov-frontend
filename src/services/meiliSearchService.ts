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

  /**
   * Joriy kursga o'xshash kurslarni Meilisearch'dan olib keladi.
   *
   * Nega Meili (DB emas): server/DB'ga umuman yuk tushmaydi, natija xotiradan
   * millisekundlarda keladi, o'xshashlik reytingi Meili ichida tayyor va karta
   * uchun kerak hamma narsa (rasm, author, statistikalar) bitta hujjatda —
   * ya'ni N+1 bo'lishi mumkin emas.
   *
   * Qidiruv so'zi kurs TEGLARI VA NOMIDAN birga yasaladi; Meili uni title/tags/
   * regions bo'yicha relevantlik bilan solishtiradi. Ikkalasi ham bo'sh bo'lsa
   * viloyatga tushamiz.
   */
  async getSimilarCourses(params: {
    courseId: number;
    tags?: string[];
    title?: string;
    regions?: string[];
    limit?: number;
  }): Promise<SearchCourseItem[]> {
    const { courseId, tags = [], title = '', regions = [], limit = 12 } = params;

    // Teglar + nom birlashtiriladi -> o'xshashlik ham mavzu (teg), ham nom
    // bo'yicha aniqlanadi. Ikkalasi ham bo'sh bo'lsagina viloyatga tayanamiz.
    const signals = [...tags];
    if (title) signals.push(title);
    if (signals.length === 0) signals.push(...regions);
    const query = signals.join(' ').trim();

    // Umuman signal bo'lmasa keraksiz so'rov yubormaymiz.
    if (!query) return [];

    const response = await coursesIndex.search<SearchCourseItem>(query, {
      // Joriy kursning o'zi ham natijaga tushishi mumkin (id Meilida filterable
      // emas), shuning uchun bir nechta zaxira olib, JS'da chiqarib tashlaymiz.
      limit: limit + 5,
      attributesToHighlight: [],
    });

    return response.hits.filter((hit) => hit.id !== courseId).slice(0, limit);
  },
};
