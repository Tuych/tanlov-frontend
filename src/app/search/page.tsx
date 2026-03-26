'use client';

import React, { useState, Suspense } from 'react';
import { SearchBlock } from '@/components/features/SearchBlock';
import { CourseCard } from '@/components/cards/courses/CourseCard';
import CourseFeedSkeleton from '@/components/ui/skeletons/CourseFeedSkeleton';
import AlertMessage from '@/components/ui/AlertMessage';
import { useSearchLogic } from './hooks/useSearchLogic';
import { FilterSidebar } from './components/FilterSidebar';
import { SlidersHorizontal } from 'lucide-react';

const SkeletonGrid = () => (
  <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
    {[...Array(9)].map((_, i) => (
      <CourseFeedSkeleton key={i} />
    ))}
  </div>
);

function SearchContent() {
  const {
    query,
    courses,
    facets,
    regionsData,
    loading,
    loadingMore,
    hasNextPage,
    error,
    retryFetch,
    activeFilters,
    setActiveFilters,
    loadMore,
    handleSearch,
  } = useSearchLogic();

  const [isFilterOpen, setIsFilterOpen] = useState(false);

  return (
    <div className="relative flex flex-col">
      {/* 1. STICKY HEADER */}
      <div className="sticky top-0 z-40 w-full  bg-white px-4 py-3 backdrop-blur-md">
        {/* O'ZGARISH: max-w-[1400px] ga almashtirildi */}
        <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-3">
          <div className="hidden flex-1 md:block"></div>

          <div className="flex w-full max-w-3xl flex-grow justify-center">
            <div className="w-full">
              <SearchBlock
                initialValue={query}
                onSearch={handleSearch}
                placeholder="Kurs, ustoz yoki markaz qidiring..."
              />
            </div>
          </div>

          <div className="flex flex-1 justify-end">
            <button
              onClick={() => setIsFilterOpen(true)}
              className="flex flex-shrink-0 items-center gap-2 rounded-xl border border-indigo-100 bg-indigo-50 px-4 py-3 font-medium text-indigo-700 shadow-sm transition-colors hover:bg-indigo-100"
            >
              <SlidersHorizontal size={20} />
              <span className="hidden sm:inline">Filter</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. ASOSIY KONTENT */}
      {/* O'ZGARISH: max-w-[1400px] ga almashtirildi */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-grow items-start gap-8 px-4 py-8 sm:px-6 lg:px-8">
        <div className="w-full">
          {error ? (
            /* XATOLIK HOLATI */
            <AlertMessage title="Aloqa uzildi" message={error} onRetry={retryFetch} />
          ) : loading ? (
            /* YUKLANISH HOLATI (Skeleton) */
            <SkeletonGrid />
          ) : courses.length === 0 ? (
            /* BO'SH HOLAT */
            <div className="rounded-xl border border-gray-100 bg-white py-20 text-center shadow-sm">
              <span className="mb-4 block text-5xl">🔍</span>
              <p className="text-xl font-semibold text-gray-800">Hech narsa topilmadi.</p>
              <p className="mt-2 text-gray-500">
                Boshqa so'z bilan qidirib ko'ring yoki filterlarni tozalang.
              </p>
            </div>
          ) : (
            /* KURS LISITNG HOLATI */
            <>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
                {courses.map((course) => (
                  <CourseCard key={course.id} item={course} />
                ))}
              </div>

              {/* Paginatsiya: Yana yuklash */}
              {hasNextPage && (
                <div className="mt-12 flex justify-center">
                  <button
                    onClick={loadMore}
                    disabled={loadingMore}
                    className={`rounded-xl px-8 py-3 font-medium shadow-md transition-all duration-200 ${
                      loadingMore
                        ? 'cursor-not-allowed bg-gray-400 text-white'
                        : 'bg-indigo-600 text-white hover:bg-indigo-700'
                    }`}
                  >
                    {loadingMore ? 'Yuklanmoqda...' : "Yana ko'rsatish"}
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        <FilterSidebar
          facets={facets}
          activeFilters={activeFilters}
          setActiveFilters={setActiveFilters}
          isOpen={isFilterOpen}
          onClose={() => setIsFilterOpen(false)}
        />
      </div>
    </div>
  );
}

// ASOSIY SAHIFA VA SUSPENSE FALLBACK
export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="relative flex min-h-screen flex-col bg-gray-50">
          {/* Header vizual o'rnini ushlab turuvchi blok (sakrash bo'lmasligi uchun) */}
          <div className="sticky top-0 z-40 h-[74px] w-full border-b border-gray-200 bg-white px-4 py-3 shadow-sm"></div>
          {/* O'ZGARISH: max-w-[1400px] ga almashtirildi */}
          <div className="mx-auto flex w-full max-w-[1440px] flex-grow items-start gap-8 px-4 py-8 sm:px-6 lg:px-8">
            <div className="w-full">
              <SkeletonGrid />
            </div>
          </div>
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}