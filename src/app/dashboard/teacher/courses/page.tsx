// src/app/dashboard/teacher/courses/page.tsx

'use client';
import React from 'react';
import Link from 'next/link';
import { Plus, BookOpen, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTeacherCoursesLogic } from './hooks/useTeacherCoursesLogic';
import ProfileCourseCard from '@/components/cards/courses/ProfileCourseCard';
import { ConfirmationModal } from '@/components/ui/ConfirmationModal';
import AlertMessage from '@/components/ui/AlertMessage';
import CoursesGridSkeleton from '@/components/ui/skeletons/CoursesGridSkeleton';

export default function TeacherCoursesPage() {
  const { data, modalState, actions } = useTeacherCoursesLogic();
  const { courses, loading, pagination, error } = data;

  return (
    <div className="space-y-6 pb-10">
      {/* 1. HEADER (Minimalist, oq fonda yengil border bilan) */}
      <div className="flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900">Kurslarim</h1>
          <p className="mt-1 text-sm text-gray-500">Jami: {pagination.totalCount} ta kurs</p>
        </div>

        <Link
          href="/dashboard/teacher/courses/add"
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-indigo-600"
        >
          <Plus size={18} />
          <span>Kurs qo'shish</span>
        </Link>
      </div>

      {/* 2. KONTENT */}
      {loading ? (
        <CoursesGridSkeleton count={6} />
      ) : error ? (
        <AlertMessage
          title="Aloqa yo'qolgan ko'rinadi"
          message={error}
          onRetry={() => pagination.fetchMyCourses(pagination.page)}
        />
      ) : courses.length > 0 ? (
        <div className="space-y-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Kurslar Ro'yxati */}
            {courses.map((course) => (
              <ProfileCourseCard
                key={course.id}
                course={course}
                onDelete={actions.openDeleteModal}
                basePath="/dashboard/teacher"
              />
            ))}
          </div>

          {/* PAGINATION UI (Minimalist tugmalar) */}
          {pagination.totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                onClick={() => pagination.handlePageChange(pagination.page - 1)}
                disabled={pagination.page === 1}
                className="rounded-lg border border-gray-200 bg-white p-2 text-gray-600 shadow-sm transition-colors hover:bg-gray-50 disabled:opacity-50"
              >
                <ChevronLeft size={18} />
              </button>
              <span className="px-2 text-sm font-medium text-gray-600">
                {pagination.page} / {pagination.totalPages}
              </span>
              <button
                onClick={() => pagination.handlePageChange(pagination.page + 1)}
                disabled={pagination.page === pagination.totalPages}
                className="rounded-lg border border-gray-200 bg-white p-2 text-gray-600 shadow-sm transition-colors hover:bg-gray-50 disabled:opacity-50"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>
      ) : (
        // --- BO'SH HOLAT (Toza va e'tiborni tortadigan qilib o'zgartirildi) ---
        <div className="flex flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white px-4 py-20 text-center shadow-sm">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-50">
            <BookOpen size={32} className="text-gray-400" />
          </div>
          <h3 className="mb-2 text-lg font-semibold text-gray-900">Hozircha kurslar yo'q</h3>
          <p className="mb-6 max-w-sm text-sm text-gray-500">
            Siz hali Reklama qilish uchun hech qanday kurs yaratmagansiz. Yangi o'quvchilarni
            jalb qilish uchun birinchi
            Reklamangizni  qo'shing.
          </p>
          <Link
            href="/dashboard/teacher/courses/add"
            className="flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-gray-800"
          >
            <Plus size={18} />
            <span>Birinchi kursni qo'shish</span>
          </Link>
        </div>
      )}

      {/* O'CHIRISH MODALI */}
      <ConfirmationModal
        isOpen={modalState.isOpen}
        onClose={modalState.close}
        onConfirm={modalState.confirm}
        title="Kursni o'chirish"
        message="Diqqat! Ushbu kursni o'chirsangiz, barcha ma'lumotlar tiklanmaydi."
        confirmLabel="Ha, o'chirilsin"
        cancelLabel="Bekor qilish"
        isLoading={modalState.isDeleting}
        variant="danger"
      />
    </div>
  );
}
