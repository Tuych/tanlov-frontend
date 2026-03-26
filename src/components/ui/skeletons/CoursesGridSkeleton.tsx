import React from 'react';

interface CoursesGridSkeletonProps {
  count?: number;
}

export default function CoursesGridSkeleton({ count = 6 }: CoursesGridSkeletonProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="flex h-[400px] animate-pulse flex-col rounded-xl border border-gray-200 bg-white p-5"
        >
          {/* Rasm qismi */}
          <div className="mb-4 h-48 w-full flex-shrink-0 rounded-lg bg-gray-200"></div>

          {/* Sarlavha */}
          <div className="mb-3 h-6 w-3/4 rounded bg-gray-200"></div>

          {/* Kichik matnlar */}
          <div className="flex-1 space-y-2">
            <div className="h-4 w-full rounded bg-gray-100"></div>
            <div className="h-4 w-2/3 rounded bg-gray-100"></div>
          </div>

          {/* Pastki qism (Narx yoki status) */}
          <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
            <div className="h-8 w-20 rounded-lg bg-gray-200"></div>
            <div className="h-8 w-8 rounded-full bg-gray-200"></div>
          </div>
        </div>
      ))}
    </div>
  );
}
