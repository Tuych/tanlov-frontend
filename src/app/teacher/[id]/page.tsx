// src/app/teacher/[id]/page.tsx

'use client';
import React from 'react';
import { useParams } from 'next/navigation';
import { Flag, BookOpen } from 'lucide-react';
import { usePublicTeacherProfile } from './hooks/usePublicTeacherProfile';
import TeacherHeader from './components/TeacherHeader';
import PublicCourseCard from '@/components/cards/courses/PublicCourseCard';
import ContactList from '@/components/features/contacts/ContactList';
import { ReportModal } from '@/components/modals/ReportModal';
import PublicProfileSkeleton from '@/components/ui/skeletons/PublicProfileSkeleton';
import AlertMessage from '@/components/ui/AlertMessage';

export default function TeacherPublicProfilePage() {
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  const {
    teacher,
    contacts,
    documents,
    courses,
    totalCourses,
    hasMore,
    loadingMore,
    loadMoreCourses,
    isCoursesLoading,
    loading,
    error,
    refetch,
    isReportModalOpen,
    openReportModal,
    closeReportModal,
  } = usePublicTeacherProfile(id as string);

  if (loading)
    return (
      <div className="min-h-screen bg-gray-50/50 px-4 py-8 pt-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl pb-10">
          <h1 className="mb-6 px-2 text-2xl font-bold text-gray-900 sm:text-3xl">
            O'qituvchi profili
          </h1>
          <PublicProfileSkeleton />
        </div>
      </div>
    );

  if (error || !teacher)
    return (
      <div className="min-h-screen bg-gray-50/50 px-4 py-8 pt-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl pb-10">
          <h1 className="mb-6 px-2 text-2xl font-bold text-gray-900 sm:text-3xl">
            O'qituvchi profili
          </h1>

          <div className="flex min-h-[50vh] items-center justify-center">
            <AlertMessage
              title={error?.title || "Ma'lumot topilmadi"}
              message={error?.message || "O'qituvchi profili mavjud emas yoki xatolik yuz berdi."}
              onRetry={error?.type !== '404' ? refetch : undefined}
            />
          </div>
        </div>
      </div>
    );

  return (
    <div className="px-4 pb-8 pt-2 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl pb-10">
        <TeacherHeader teacher={teacher} documents={documents} />

        {contacts.length > 0 && (
          <div className="mb-8 rounded-xl border border-gray-100 bg-white p-6 shadow-sm backdrop-blur-xl sm:p-8">
            <h2 className="mb-4 text-xl font-bold text-gray-900">Aloqa ma'lumotlari</h2>
            <ContactList contacts={contacts} />
          </div>
        )}

        <div className="mb-8 min-h-[400px] rounded-xl border border-gray-100 bg-white p-6 shadow-sm backdrop-blur-xl sm:p-8">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-xl font-bold text-gray-900">
              Mualliflik kurslari
              <span className="ml-2  px-2.5 py-0.5 text-sm text-gray-800">
                {totalCourses}
              </span>
            </h2>
          </div>

          {/* Kurslar hali ham yuklanayotgan bo'lsa (Dastlabki yuklanishda bo'lmaydi, chunki Promise.all ishlatdik) */}
          {isCoursesLoading ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-[320px] animate-pulse rounded-2xl border border-gray-100 bg-gray-100 bg-white p-4"
                ></div>
              ))}
            </div>
          ) : courses && courses.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {courses.map((course) => (
                  <PublicCourseCard key={course.id} course={course as any} />
                ))}
              </div>

              {hasMore && (
                <div className="mt-10 flex justify-center border-t border-gray-100 pt-6">
                  <button
                    onClick={loadMoreCourses}
                    disabled={loadingMore}
                    className="flex items-center gap-2 rounded-xl bg-indigo-50 px-6 py-2.5 font-semibold text-indigo-600 transition hover:bg-indigo-100 disabled:opacity-50"
                  >
                    {loadingMore ? (
                      <>
                        <div className="h-5 w-5 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent"></div>
                        Yuklanmoqda...
                      </>
                    ) : (
                      'Yana yuklash'
                    )}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-200 bg-gray-50 py-12 text-center">
              <BookOpen size={48} className="mb-3 text-gray-300" />
              <p className="font-medium text-gray-500">O'qituvchi hali kurs qo'shmagan</p>
            </div>
          )}
        </div>

        <div className="mt-8 flex justify-center">
          <button
            onClick={openReportModal}
            className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition-colors"
          >
            Ushbu profildan shikoyat qilish
          </button>
        </div>
      </div>
      <ReportModal
        isOpen={isReportModalOpen}
        onClose={closeReportModal}
        targetId={teacher.user_id}
        targetName={teacher.full_name}
        reportType="user"
      />
    </div>
  );
}
