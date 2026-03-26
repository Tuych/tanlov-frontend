'use client';

import React from 'react';
import Link from 'next/link';
import { Search, Phone, BookOpen } from 'lucide-react';
import { SearchBlock } from '@/components/features/SearchBlock';
import AlertMessage from '@/components/ui/AlertMessage';
import StatsSkeleton from '@/components/ui/skeletons/StatsSkeleton';
import { useHomeLogic } from '@/app/hooks/useHomeLogic';

export default function Home() {
  const { handleSearchNavigation, stats, loading, error, retry } = useHomeLogic();

  return (
    <div className="relative  text-gray-900">
      <div className="container mx-auto px-4 pb-20 sm:px-6">
        {/* 1. HERO SECTION */}
        <div className="mb-12 text-center">
          {/* SEO uchun H1 tegi va Minimalist dizayn */}
          <h1 className="mx-auto mb-10 max-w-3xl text-xl font-medium text-gray-800 sm:text-2xl md:text-3xl md:leading-relaxed">
            O'zbekistondagi eng yaxshi kurs, o'qituvchi va markazlarni toping
          </h1>

          <div className="mx-auto mb-12 flex max-w-3xl justify-center rounded-xl border border-gray-100 bg-white p-6 shadow-sm backdrop-blur-md">
            <SearchBlock
              onSearch={handleSearchNavigation}
              placeholder="Ingliz tili..."
              buttonText="Qidirish"
            />
          </div>
        </div>

        {/* 2. "3 QADAMDA BOSHLANG" */}
        <div className="mx-auto mb-16 max-w-4xl">
          <div className="mb-12 rounded-xl border border-gray-100/80 bg-white p-8 shadow-sm backdrop-blur-md">
            <h2 className="mb-8 text-center text-3xl font-bold text-gray-900">
              3 qadamda boshlang
            </h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {/* Qadamlar o'zgarishsiz qoladi... */}
              <div className="group text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-200 text-xl font-bold text-indigo-700 transition duration-300 group-hover:bg-indigo-600 group-hover:text-white">
                  <Search size={28} />
                </div>
                <h3 className="mb-2 text-xl font-bold">Qidiring</h3>
                <p className="text-gray-800">O'zingizga mos kursni toping</p>
              </div>

              <div className="group text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-200 text-xl font-bold text-green-700 transition duration-300 group-hover:bg-green-600 group-hover:text-white">
                  <Phone size={28} />
                </div>
                <h3 className="mb-2 text-xl font-bold">Aloqa</h3>
                <p className="text-gray-600">O'qituvchi bilan bog'laning</p>
              </div>

              <div className="group text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-purple-200 text-xl font-bold text-purple-700 transition duration-300 group-hover:bg-purple-600 group-hover:text-white">
                  <BookOpen size={28} />
                </div>
                <h3 className="mb-2 text-xl font-bold">O'rganing</h3>
                <p className="text-gray-600">Bilimingizni oshiring</p>
              </div>
            </div>
          </div>
        </div>

        {/* 3. STATISTIKA BLOKI - Xatolik, Yuklanish va Asosiy holat */}
        <div className="mx-auto mb-16 max-w-4xl">
          <div className="flex min-h-[160px] flex-col justify-center rounded-xl border border-gray-100/80 bg-white p-8 shadow-sm">
            {error ? (
              <AlertMessage title={error.title} message={error.message} onRetry={retry} />
            ) : loading ? (
              <StatsSkeleton />
            ) : (
              <div className="animate-in fade-in grid grid-cols-1 gap-6 text-center duration-500 sm:grid-cols-3">
                <div>
                  <div className="text-3xl font-bold text-indigo-600">{stats?.coursesCount}+</div>
                  <p className="mt-1 text-gray-600">Saytdagi mavjud Kurslar</p>
                </div>

                <div>
                  <div className="text-3xl font-bold text-purple-600">
                    {stats?.teachersAndCentersCount}+
                  </div>
                  <p className="mt-1 text-gray-600">O'qituvchilar va Markazlar</p>
                </div>

                <div>
                  <div className="text-3xl font-bold text-green-600">{stats?.studentsCount}+</div>
                  <p className="mt-1 text-gray-600">Kurs izlovchilar</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 4. TUGMA */}
        <div className="text-center">
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-8 py-4 text-lg font-bold text-gray-900 shadow-md transition hover:bg-gray-50 hover:shadow-lg"
          >
            Barcha kurslarni ko'rish
          </Link>
        </div>
      </div>
    </div>
  );
}
