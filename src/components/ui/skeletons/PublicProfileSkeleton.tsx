// src/components/ui/skeletons/PublicProfileSkeleton.tsx
import React from 'react';

export default function PublicProfileSkeleton() {
  return (
    <div className="animate-pulse space-y-8">
      {/* 1. Header Skeleton */}
      <div className="flex flex-col items-center gap-6 rounded-3xl border border-gray-100 bg-white/80 p-6 shadow-sm sm:flex-row sm:p-8">
        <div className="h-24 w-24 shrink-0 rounded-full bg-gray-200" />
        <div className="w-full flex-1 space-y-4 text-center sm:text-left">
          <div className="mx-auto h-7 w-1/3 rounded bg-gray-200 sm:mx-0" />
          <div className="mx-auto h-5 w-1/4 rounded bg-gray-200 sm:mx-0" />
          <div className="space-y-2 pt-4">
            <div className="h-3 w-full rounded bg-gray-200" />
            <div className="h-3 w-5/6 rounded bg-gray-200" />
            <div className="h-3 w-4/6 rounded bg-gray-200" />
          </div>
        </div>
      </div>

      {/* 2. Kontaktlar Skeleton */}
      <div className="rounded-3xl border border-gray-100 bg-white/80 p-6 shadow-sm sm:p-8">
        <div className="mb-6 h-6 w-48 rounded bg-gray-200" />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={`contact-skel-${i}`} className="h-[60px] rounded-xl bg-gray-100" />
          ))}
        </div>
      </div>

      {/* 3. Grid Skeleton */}
      <div className="rounded-3xl border border-gray-100 bg-white/80 p-6 shadow-sm sm:p-8">
        <div className="mb-6 h-6 w-56 rounded bg-gray-200" />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={`card-skel-${i}`} className="h-[200px] rounded-2xl bg-gray-100" />
          ))}
        </div>
      </div>
    </div>
  );
}
