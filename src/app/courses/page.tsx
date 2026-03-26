// src/app/courses/page.tsx
'use client';

import React from 'react';
import { CourseCard } from '@/components/cards/courses/CourseCard';
import { SearchBlock } from '@/components/features/SearchBlock';
import AlertMessage from '@/components/ui/AlertMessage';
import CourseFeedSkeleton from '@/components/ui/skeletons/CourseFeedSkeleton';
import { useDiscoveryLogic } from './hooks/useDiscoveryLogic';



export default function CoursesPage() {
  const { courses, loading, loadingMore, error, hasNextPage, loadMore, handleSearch, retry } =
    useDiscoveryLogic();

  return (
    <div className="pb-12">
      {/* O'ZGARISH: `container` o'rniga `w-full max-w-[1440px]` ishlatildi.
        Bu chetdagi bo'shliqlarni qisqartirib, sahifadan unumli foydalanish imkonini beradi.
      */}
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">

        {/* Sarlavha */}
        <div className="mb-8 mt-4 text-center">
        </div>

        {/* Qidiruv Paneli */}
        <div className="mb-10 flex justify-center">
          <SearchBlock
            onSearch={handleSearch}
            placeholder="Kurs, ustoz yoki markaz qidiring..."
            buttonText="Qidirish"
          />
        </div>

        {error ? (
          <div className="mt-8">
            <AlertMessage title={error.title} message={error.message} onRetry={retry} />
          </div>
        ) : loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(8)].map((_, index) => (
              <CourseFeedSkeleton key={index} />
            ))}
          </div>
        ) : courses.length === 0 ? (
          <div className="flex flex-col items-center rounded-xl border border-gray-100 bg-white py-20 text-center text-gray-500 shadow-sm">
            <span className="mb-4 text-5xl">🎓</span>
            <p className="text-lg">Hozircha kurslar qo'shilmagan.</p>
          </div>
        ) : (
          <>
            {/* O'ZGARISH: Kengaygan joyga kartalar xunuk cho'zilib ketmasligi uchun `xl:grid-cols-4` qo'shildi */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
              {courses.map((item, index) => (
                <CourseCard key={`${item?.id || 'course'}-${index}`} item={item} />
              ))}
            </div>

            {/* Ko'proq yuklash tugmasi (Cursor Pagination) */}
            {hasNextPage && (
              <div className="mt-12 flex justify-center">
                <button
                  onClick={loadMore}
                  disabled={loadingMore}
                  className={`rounded-lg px-8 py-3 font-medium  transition-all duration-200 ${
                    loadingMore
                      ? 'cursor-not-allowed bg-gray-200 text-gray-900'
                      : 'bg-gray-100 text-gray-900 hover:-translate-y-0.5 border border-gray-200 hover:shadow-lg active:translate-y-0'
                  }`}
                >
                  {loadingMore ? 'Yuklanmoqda...' : "Yana  ko'rsatish"}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}