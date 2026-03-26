// src/app/dashboard/student/saved_courses/page.tsx
'use client';
import React from 'react';
import { useSavedCourses } from './hooks/useSavedCourses';
import SavedCourseCard from '@/components/cards/courses/SavedCourseCard';
import { BookMarked, Loader2 } from 'lucide-react';
import { ConfirmationModal } from '@/components/ui/ConfirmationModal';
import CoursesGridSkeleton from '@/components/ui/skeletons/CoursesGridSkeleton';
import AlertMessage from '@/components/ui/AlertMessage';

export default function SavedCoursesPage() {
  const { courses, loading, error, hasMore, loadingMore, modalState, actions } = useSavedCourses();

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {error ? (
        <AlertMessage
          title="Ma'lumotlarni yuklab bo'lmadi"
          message={error}
          onRetry={actions.handleRetry}
        />
      ) : loading ? (
        <CoursesGridSkeleton count={6} />
      ) : (
        <>
          {courses.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <SavedCourseCard
                  key={course.id}
                  course={course}
                  onRemove={actions.openDeleteModal}
                />
              ))}
            </div>
          ) : (
            <div className="col-span-full rounded-2xl border border-gray-100 bg-white py-24 text-center shadow-sm">
              <div className="mb-5 inline-flex h-20 w-20 items-center justify-center rounded-full bg-gray-50 text-gray-400">
                <BookMarked size={36} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Saqlangan kurslar yo'q</h3>
              <p className="mx-auto mt-2 max-w-sm font-medium text-gray-500">
                Hozircha siz hech qanday kursni saqlamadingiz. Kurslarni izlab, o'zingizga
                yoqqanlarini saqlab qo'ying.
              </p>
            </div>
          )}

          {hasMore && courses.length > 0 && (
            <div className="mt-10 flex justify-center">
              <button
                onClick={actions.loadMore}
                disabled={loadingMore}
                className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-8 py-3 font-medium text-gray-700 shadow-sm transition-all duration-200 hover:border-gray-300 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loadingMore ? (
                  <>
                    <Loader2 size={18} className="animate-spin" /> Yuklanmoqda...
                  </>
                ) : (
                  'Yana yuklash'
                )}
              </button>
            </div>
          )}
        </>
      )}

      {/* 4. TASDIQLASH MODALI */}
      <ConfirmationModal
        isOpen={modalState.isOpen}
        onClose={modalState.close}
        onConfirm={modalState.confirm}
        isLoading={modalState.isDeleting}
        title="Kursni o'chirish"
        message="Haqiqatan ham ushbu kursni saqlanganlar ro'yxatidan o'chirmoqchimisiz?"
        confirmLabel="Ha, o'chirish"
        cancelLabel="Bekor qilish"
        variant="danger"
      />
    </div>
  );
}
