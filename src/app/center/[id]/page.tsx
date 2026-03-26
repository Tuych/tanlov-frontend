// src/app/center/[id]/page.tsx
'use client';

import Image from 'next/image';
import { getFullImageUrl } from '@/utils/url';
import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { User, ArrowRight, Flag, Loader2 } from 'lucide-react';

import { usePublicCenterProfile } from './hooks/usePublicCenterProfile';
import CenterHeader from './components/CenterHeader';
import PublicCourseCard from '@/components/cards/courses/PublicCourseCard';
import ContactList from '@/components/features/contacts/ContactList';
import { ReportModal } from '@/components/modals/ReportModal';
import PublicDocumentCard from '@/components/cards/documents/PublicDocumentCard';

import AlertMessage from '@/components/ui/AlertMessage';
import PublicProfileSkeleton from '@/components/ui/skeletons/PublicProfileSkeleton';

export default function CenterPublicProfilePage() {
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  const {
    profile,
    contacts,
    teachers,
    hasMoreTeachers,
    loadingTeachers,
    loadMoreTeachers,
    courses,
    hasMoreCourses,
    loadingCourses,
    loadMoreCourses,
    loading,
    error,
    refetch,
    isReportModalOpen,
    openReportModal,
    closeReportModal,
  } = usePublicCenterProfile(id as string);

  const renderContent = () => {
    if (loading) {
      return <PublicProfileSkeleton />;
    }

    if (error || !profile) {
      return (
        <div className="flex items-center justify-center py-10">
          <AlertMessage
            title="Xatolik yuz berdi"
            message={
              error ||
              "Markaz ma'lumotlarini yuklashning imkoni bo'lmadi. Internet aloqangizni tekshirib, qayta urinib ko'ring."
            }
            onRetry={refetch}
          />
        </div>
      );
    }

    return (
      <>
        <CenterHeader center={profile} />

        {contacts.length > 0 && (
          <div className="mb-8 rounded-xl border border-gray-100 bg-white p-6 shadow-sm backdrop-blur-xl sm:p-8">
            <h2 className="mb-4 text-xl font-bold text-gray-900">Aloqa ma'lumotlari</h2>
            <ContactList contacts={contacts} />
          </div>
        )}

        {profile.documents && profile.documents.length > 0 && (
          <div className="mb-8 rounded-xl border border-gray-100 bg-white p-6 shadow-sm backdrop-blur-xl sm:p-8">
            <h2 className="mb-6 text-xl font-bold text-gray-900">Markaz hujjatlari</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {profile.documents.map((doc) => (
                <PublicDocumentCard key={doc.id} doc={doc} />
              ))}
            </div>
          </div>
        )}

        {teachers.length > 0 && (
          <div className="mb-8 rounded-xl border border-gray-100 bg-white p-6 shadow-sm backdrop-blur-xl sm:p-8">
            <h2 className="mb-6 text-xl font-bold text-gray-900">Markaz o'qituvchilari</h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {teachers.map((t) => (
                <Link
                  key={t.id}
                  href={`/teacher/${t.id}`}
                  className="group relative block h-full border  border-gray-300 rounded-xl bg-white p-5 shadow-sm transition hover:shadow-md"
                >
                  <div className="flex items-center gap-4">
                    {/* <Image fill /> to'g'ri ishlashi uchun 'relative' klassi qo'shildi */}
                    <div className="relative flex h-14 w-14 flex-shrink-0 items-center justify-center overflow-hidden rounded-full bg-gray-100">

                      {t.avatar ? (
                        <Image
                          src={getFullImageUrl(t.avatar)} // Manzilni xavfsiz formatga o'tkazamiz
                          alt={t.full_name}
                          fill // h-full va w-full o'rnida ota divni to'liq qoplaydi
                          unoptimized={true} // Kichik o'lchamdagi rasm xiralashib (blur) qolmasligi uchun
                          className="object-cover"
                        />
                      ) : (
                        // Rasm yuklanmagan holatdagi ikonka o'zgarishsiz qoldi
                        <User size={24} className="text-gray-600" />
                      )}

                    </div>
                    <div>
                      <h3 className="truncate text-lg font-bold text-gray-900 transition">
                        {t.full_name}
                      </h3>
                      <p className="text-sm font-medium text-gray-700">
                        {t.subject || t.title || "O'qituvchi"}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {hasMoreTeachers && (
              <button
                onClick={loadMoreTeachers}
                disabled={loadingTeachers}
                className="mt-6 flex w-full items-center justify-center rounded-xl border border-gray-200 py-3 font-semibold text-gray-600 transition"
              >
                {loadingTeachers ? <Loader2 className="h-5 w-5 animate-spin" /> : "Yana ko'rsatish"}
              </button>
            )}
          </div>
        )}

        {/* Mavjud kurslar  */}
        <div className="mb-8 rounded-xl border border-gray-100 bg-white p-6 shadow-sm backdrop-blur-xl sm:p-8">
          <h2 className="mb-6 text-xl font-bold text-gray-900">Mavjud kurslar</h2>
          {courses.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {courses.map((course) => (
                  <PublicCourseCard key={course.id} course={course} />
                ))}
              </div>
              {hasMoreCourses && (
                <div className="flex justify-center">
                  <button
                    onClick={loadMoreCourses}
                    disabled={loadingCourses}
                    className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-gray-200  px-6 py-2.5 py-3 font-semibold text-gray-800 transition"
                  >
                    {loadingCourses ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      "Yana ko'rsatish"
                    )}
                  </button>
                </div>
              )}
            </>
          ) : (
            <p className="rounded-xl bg-gray-50 p-4 text-center text-gray-500 italic">
              Markaz hali kurs qo'shmagan
            </p>
          )}
        </div>

        {/* Shikoyat yuborish */}
        <div className="mt-8 flex justify-center">
          <button
            onClick={openReportModal}
            className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-2 text-sm font-medium text-red-700 transition-colors"
          >
            Ushbu markaz ustidan shikoyat yuborish
          </button>
        </div>

        <ReportModal
          isOpen={isReportModalOpen}
          onClose={closeReportModal}
          targetId={profile.user_id}
          targetName={profile.name}
          reportType="user"
        />
      </>
    );
  };

  return (
    <div className="px-4 pt-2 pb-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl pb-10">
        {renderContent()}
      </div>
    </div>
  );
}
