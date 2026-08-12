'use client';

import { useEffect, useState } from 'react';
import { searchService } from '@/services/meiliSearchService';
import { SearchCourseItem } from '@/types/search';
import { CourseDetailResponse } from '@/types/courseDetail';

// O'xshash kurslar soni. Bilib turib qat'iy chegara qo'yamiz:
// Meili natijalari o'xshashlik reytingi bo'yicha keladi — dastlabki ~12 ta
// chinakam mos, undan keyin relevantlik tushadi. Shuning uchun cheksiz skroll
// emas, aniq son. O'zgartirish uchun shu bitta qiymat kifoya.
const SIMILAR_LIMIT = 12;

export function useSimilarCourses(course: CourseDetailResponse | null) {
  const [items, setItems] = useState<SearchCourseItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!course?.id) return;

    let cancelled = false;
    setLoading(true);

    searchService
      .getSimilarCourses({
        courseId: course.id,
        tags: course.tags,
        title: course.title,
        regions: course.regions,
        limit: SIMILAR_LIMIT,
      })
      .then((hits) => {
        if (!cancelled) setItems(hits);
      })
      .catch(() => {
        // O'xshash kurslar — ikkilamchi kontent. Meili javob bermasa, asosiy
        // sahifa buzilmasligi uchun jimgina bo'sh qoldiramiz.
        if (!cancelled) setItems([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
    // Faqat kurs o'zgarganda qayta yuklaymiz (id yetarli).
  }, [course?.id]);

  return { items, loading };
}
