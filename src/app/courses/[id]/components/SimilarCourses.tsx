'use client';

import React from 'react';
import { CourseCard } from '@/components/cards/courses/CourseCard';
import CourseFeedSkeleton from '@/components/ui/skeletons/CourseFeedSkeleton';
import { CourseDetailResponse } from '@/types/courseDetail';
import { useSimilarCourses } from '../hooks/useSimilarCourses';

/**
 * Course detail sahifasi pastidagi "O'xshash kurslar" bo'limi.
 * Ma'lumot Meilisearch'dan to'g'ridan-to'g'ri olinadi (server/DB'ga yuk yo'q),
 * karta asosiy courses feed'idagi bilan bir xil — CourseCard.
 * Grid: mobil 1 ustun, planshet 2 ustun, desktop 3 ustun (feed bilan bir xil).
 */
export function SimilarCourses({ course }: { course: CourseDetailResponse }) {
  const { items, loading } = useSimilarCourses(course);

  // Yuklab bo'lingach hech narsa topilmasa — butun bo'limni ko'rsatmaymiz.
  if (!loading && items.length === 0) return null;

  return (
    <section className="mt-8 border-t border-gray-200 pt-10">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => <CourseFeedSkeleton key={i} />)
            : items.map((item) => <CourseCard key={item.id} item={item} />)}
        </div>
      </div>
    </section>
  );
}
