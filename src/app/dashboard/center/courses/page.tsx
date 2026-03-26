// src/app/dashboard/center/courses/page.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import { Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCoursesLogic } from './hooks/useCoursesLogic';
import ProfileCourseCard from '@/components/cards/courses/ProfileCourseCard';
import { ConfirmationModal } from '@/components/ui/ConfirmationModal';
import AlertMessage from '@/components/ui/AlertMessage';
import CoursesGridSkeleton from '@/components/ui/skeletons/CoursesGridSkeleton';

export default function CenterCoursesPage() {
  const { courses, loading, error, pagination, modalState, actions } = useCoursesLogic();

  return (
    <div className="space-y-6">
      {/* 1. STATIK HEADER (Qotib turadi, doim ko'rinadi) */}
      <div className="flex flex-col items-start justify-between gap-4 p-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Mening Kurslarim</h1>
        </div>
        <Link
          href="/dashboard/center/courses/add"
          className="flex items-center gap-2 px-5 py-2.5 text-sm text-blue-600"
        >
          <Plus size={18} />
          <span className="">Kurs qo'shish</span>
        </Link>
      </div>

      {/* 2. DINAMIK KONTENT (Holatga qarab o'zgaradi) */}
      {loading ? (
        <CoursesGridSkeleton count={6} />
      ) : error ? (
        <AlertMessage
          title={error?.includes('Spam') ? 'Limitdan oshib ketildi' : 'Aloqa uzildi'}
          message={error || "Noma'lum xatolik yuz berdi."}
          onRetry={() => actions.fetchMyCourses(pagination.currentPage)}
        />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <ProfileCourseCard
                key={course.id}
                course={course}
                basePath="/dashboard/center"
                onDelete={actions.openDeleteModal}
              />
            ))}

            {/* Agar umuman kurs bo'lmasa */}
            {courses.length === 0 && (
              <div className="col-span-full rounded-2xl border border-gray-200 bg-white py-24 text-center shadow-sm">
                <p className="text-lg font-medium text-gray-800">Sizda hali kurslar mavjud emas.</p>
                <p className="mt-1 text-sm text-gray-500">Yangi kurs qo'shish tugmasini bosing.</p>
              </div>
            )}
          </div>

          {/* Paginatsiya (Agar sahifalar soni 1 dan ko'p bo'lsa) */}
          {pagination.totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-2">
              <button
                onClick={() => pagination.onPageChange(pagination.currentPage - 1)}
                disabled={pagination.currentPage === 1}
                className="rounded-lg border border-gray-200 bg-white p-2 text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ChevronLeft size={20} />
              </button>

              <div className="flex items-center gap-1">
                {Array.from({ length: pagination.totalPages }).map((_, idx) => {
                  const pageNum = idx + 1;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => pagination.onPageChange(pageNum)}
                      className={`h-10 w-10 rounded-lg font-medium transition ${
                        pagination.currentPage === pageNum
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'border border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => pagination.onPageChange(pagination.currentPage + 1)}
                disabled={pagination.currentPage === pagination.totalPages}
                className="rounded-lg border border-gray-200 bg-white p-2 text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </>
      )}

      {/* GLOBAL TASDIQLASH MODALI */}
      <ConfirmationModal
        isOpen={modalState.isOpen}
        onClose={modalState.close}
        onConfirm={modalState.confirm}
        title="Kursni o'chirish"
        message="Haqiqatan ham bu kursni o'chirib yubormoqchimisiz? Kurs bilan birga barcha yozilgan izohlar va statistika o'chib ketadi."
        confirmLabel="Ha, o'chirish"
        cancelLabel="Bekor qilish"
        isLoading={modalState.isDeleting}
        variant="danger"
      />
    </div>
  );
}
