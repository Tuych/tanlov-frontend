import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { searchService } from '@/services/meiliSearchService';
// Hududlar xizmatini import qildik (Manzilini yoki nomini o'zingizning API ga moslang)
import { commonService } from '@/services/commonService';
import { SearchCourseItem, SearchFacets } from '@/types/search';
import { Region, District } from '@/types/common';

export interface FilterState {
  language: string[];
  location_type: string[];
  region: string | null;
  districts: string[];
  priceMin: number | '';
  priceMax: number | '';
  isFree: boolean;
  isNotSpecified: boolean;
}

export const useSearchLogic = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [courses, setCourses] = useState<SearchCourseItem[]>([]);
  const [facets, setFacets] = useState<SearchFacets>({});
  // Hududlar ro'yxatini saqlash uchun state qo'shildi
  const [regionsData, setRegionsData] = useState<Region[]>([]);

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Paginatsiya
  const limit = 18;
  const [offset, setOffset] = useState(0);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [activeFilters, setActiveFilters] = useState<FilterState>({
    language: [],
    location_type: [],
    region: null,
    districts: [],
    priceMin: '',
    priceMax: '',
    isFree: false,
    isNotSpecified: false,
  });

  // Komponent birinchi marta ishlaganda hududlarni yuklab olish
  useEffect(() => {
    const fetchRegions = async () => {
      try {
        // Agar backenddan hududlarni oluvchi funksiyangiz nomi boshqacha bo'lsa, shuni almashtiring
        const data = await commonService.getRegionsDistricts();
        setRegionsData(data);
      } catch (err) {
        console.error('Hududlarni yuklashda xatolik:', err);
      }
    };

    fetchRegions();
  }, []);

  const buildMeiliFilters = (filters: FilterState): string[] => {
    const meiliFilters: string[] = [];

    if (filters.language.length > 0) {
      meiliFilters.push(`language IN [${filters.language.map((l) => `"${l}"`).join(', ')}]`);
    }
    if (filters.location_type.length > 0) {
      meiliFilters.push(
        `location_type IN [${filters.location_type.map((l) => `"${l}"`).join(', ')}]`
      );
    }
    if (filters.region) {
      meiliFilters.push(`regions = "${filters.region}"`);
    }
    if (filters.districts.length > 0) {
      meiliFilters.push(`districts IN [${filters.districts.map((d) => `"${d}"`).join(', ')}]`);
    }
    const priceConditions: string[] = [];

    if (filters.priceMin !== '' || filters.priceMax !== '') {
      const range: string[] = [];
      if (filters.priceMin !== '') range.push(`price >= ${filters.priceMin}`);
      if (filters.priceMax !== '') range.push(`price <= ${filters.priceMax}`);
      priceConditions.push(`(${range.join(' AND ')})`);
    }

    // 2. Bepul kurslar
    if (filters.isFree) {
      priceConditions.push(`price = 0`);
    }

    // 3. Narx ko'rsatilmaganlar (Umumiy markaz/ustoz reklamalari)
    if (filters.isNotSpecified) {
      // Meilisearch 1.2+ versiyasida null qiymatlarni shunday qidiramiz
      priceConditions.push(`price IS NULL`);
    }

    // Barcha narx shartlarini OR bilan bitta guruhga yig'amiz
    if (priceConditions.length > 0) {
      meiliFilters.push(`(${priceConditions.join(' OR ')})`);
    }

    return meiliFilters;
  };

  const fetchResults = useCallback(
    async (query: string, currentOffset: number, isLoadMore = false) => {
      if (!isLoadMore) setLoading(true);
      else setLoadingMore(true);

      setError(null);

      try {
        const filterArray = buildMeiliFilters(activeFilters);
        const response = await searchService.searchCourses(
          query,
          filterArray,
          currentOffset,
          limit
        );

        if (isLoadMore) {
          setCourses((prev) => [...prev, ...response.hits]);
        } else {
          setCourses(response.hits);
          setFacets(response.facetDistribution || {});
        }

        // Agar kelgan ma'lumotlar limitga teng bo'lsa, demak keyingi sahifa ham bor
        setHasNextPage(response.hits.length === limit);
      } catch (error) {
        console.error('Qidiruvda xatolik:', error);
        setError(
          "Ma'lumotlarni yuklashda xatolik yuz berdi. Iltimos, internet aloqangizni tekshiring yoki birozdan so'ng qayta urinib ko'ring."
        );
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [activeFilters]
  );

  // URL dagi 'q' o'zgarganda yoki Filterlar o'zgarganda ishlaydi
  useEffect(() => {
    setOffset(0); // Qidiruv o'zgarsa, boshidan yuklaymiz
    fetchResults(initialQuery, 0);
  }, [initialQuery, activeFilters, fetchResults]);

  // Yana yuklash tugmasi uchun
  const loadMore = () => {
    const newOffset = offset + limit;
    setOffset(newOffset);
    fetchResults(initialQuery, newOffset, true);
  };

  // Qayta urinish funksiyasi
  const retryFetch = () => {
    setOffset(0);
    fetchResults(initialQuery, 0);
  };

  // Yangi qidiruv amalga oshirilganda
  const handleSearch = (query: string) => {
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return {
    query: initialQuery,
    courses,
    facets,
    regionsData, // <--- Sahifaga hududlar ro'yxatini uzatamiz
    loading,
    loadingMore,
    hasNextPage,
    activeFilters,
    setActiveFilters,
    loadMore,
    handleSearch,
    error,
    retryFetch,
  };
};