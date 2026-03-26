// src/components/skeletons/CourseFeedSkeleton.tsx
import React from 'react';

export default function CourseFeedSkeleton() {
  return (
    <div className="flex animate-pulse flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      {/* --- MEDIA QISMI --- */}
      <div className="relative w-full shrink-0 bg-gray-200 pb-[56.25%]"></div>

      {/* --- KONTENT QISMI --- */}
      <div className="flex flex-grow flex-col p-5">
        {/* Statistika va Sana */}
        <div className="mb-4 flex items-center justify-between border-b border-gray-100 pb-3">
          <div className="flex items-center gap-4">
            <div className="h-4 w-6 rounded bg-gray-200"></div>
            <div className="h-4 w-6 rounded bg-gray-200"></div>
            <div className="h-4 w-6 rounded bg-gray-200"></div>
          </div>
          <div className="h-4 w-16 rounded bg-gray-200"></div>
        </div>

        {/* Sarlavha */}
        <div className="mb-2 h-5 w-full rounded bg-gray-200"></div>
        <div className="mb-4 h-5 w-2/3 rounded bg-gray-200"></div>

        {/* Joylashuv va Til */}
        <div className="mb-2 flex gap-4">
          <div className="h-4 w-20 rounded bg-gray-200"></div>
          <div className="h-4 w-16 rounded bg-gray-200"></div>
        </div>

        {/* Viloyat va Tuman */}
        <div className="mb-5 h-4 w-32 rounded bg-gray-200"></div>

        {/* Muallif */}
        <div className="mt-auto mb-5 flex items-center gap-2">
          <div className="h-6 w-6 shrink-0 rounded-full bg-gray-200"></div>
          <div className="h-4 w-24 rounded bg-gray-200"></div>
        </div>

        {/* Footer (Narx va Tugma) */}
        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
          <div className="h-6 w-20 rounded bg-gray-200"></div>
          <div className="h-9 w-24 rounded-lg bg-gray-200"></div>
        </div>
      </div>
    </div>
  );
}
