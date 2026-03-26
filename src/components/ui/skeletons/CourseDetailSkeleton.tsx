import React from 'react';

export function CourseDetailSkeleton() {
  return (
    <div className="min-h-screen animate-pulse bg-gradient-to-br from-blue-50 via-gray-50 to-purple-50 py-10">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Sarlavha (Title) Skeleton */}
        <div className="mb-8 flex justify-center">
          <div className="h-8 w-3/4 rounded-md bg-gray-200 md:w-1/2"></div>
        </div>

        {/* Media (Video/Rasm) Skeleton */}
        <div className="mb-6 h-[300px] w-full rounded-2xl bg-gray-200 shadow-sm md:h-[450px]"></div>

        {/* Statistika va tugmalar Skeleton */}
        <div className="mb-6 flex items-center justify-between rounded-xl bg-white p-4 shadow-sm">
          <div className="flex gap-6">
            <div className="h-6 w-16 rounded-md bg-gray-200"></div>
            <div className="h-6 w-16 rounded-md bg-gray-200"></div>
            <div className="h-6 w-16 rounded-md bg-gray-200"></div>
          </div>
          <div className="h-10 w-28 rounded-xl bg-gray-200"></div>
        </div>

        {/* Tab navigatsiya Skeleton */}
        <div className="mb-6 flex gap-6 border-b border-gray-200 pb-2">
          <div className="h-8 w-24 rounded-md bg-gray-200"></div>
          <div className="h-8 w-24 rounded-md bg-gray-200"></div>
          <div className="h-8 w-24 rounded-md bg-gray-200"></div>
        </div>

        {/* Asosiy kontent Skeleton */}
        <div className="space-y-4 rounded-xl bg-white p-6 shadow-sm">
          <div className="h-4 w-full rounded bg-gray-200"></div>
          <div className="h-4 w-5/6 rounded bg-gray-200"></div>
          <div className="mb-8 h-4 w-4/6 rounded bg-gray-200"></div>

          <div className="h-4 w-full rounded bg-gray-200"></div>
          <div className="h-4 w-11/12 rounded bg-gray-200"></div>
          <div className="h-4 w-3/4 rounded bg-gray-200"></div>
        </div>
      </div>
    </div>
  );
}
