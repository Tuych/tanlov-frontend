'use client';
import Image from 'next/image';
import { getFullImageUrl } from '@/utils/url';
import React, { use, useRef, useEffect, useState } from 'react';
import { usePublicStudentProfile } from './hooks/usePublicStudentProfile';
import PublicProfileSkeleton from '@/components/ui/skeletons/PublicProfileSkeleton';
import AlertMessage from '@/components/ui/AlertMessage';
import ContactList from '@/components/features/contacts/ContactList';
import { User, ChevronDown, ChevronUp, Calendar, Flag } from 'lucide-react';
import { ReportModal } from '@/components/modals/ReportModal';
import { formatDate } from '@/utils/formatters';

export default function PublicStudentProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const profileId = parseInt(resolvedParams.id, 10);

  const {
    data,
    loading,
    error,
    isBioExpanded,
    toggleBio,
    retryFetch,
    isReportModalOpen,
    openReportModal,
    closeReportModal,
  } = usePublicStudentProfile(profileId);


  const bioRef = useRef<HTMLParagraphElement>(null);
  const [showToggleButton, setShowToggleButton] = useState(false);

  useEffect(() => {
    const checkOverflow = () => {
      const element = bioRef.current;
      // Agar matn yopiq holatda bo'lsa (line-clamp-4) uning umumiy balandligi
      // ko'rinayotgan qutisidan kattami, shuni tekshiramiz.
      if (element && !isBioExpanded) {
        setShowToggleButton(element.scrollHeight > element.clientHeight);
      }
    };

    // Ma'lumotlar kelganda darhol tekshirish
    if (data?.bio) {
        checkOverflow();
    }

    // Ekran o'lchami o'zgarganda ham dinamik tekshirish (masalan telefon aylantirilganda)
    window.addEventListener('resize', checkOverflow);
    return () => window.removeEventListener('resize', checkOverflow);
  }, [data?.bio, isBioExpanded]);



  return (
    <div className="mx-auto mb-12 max-w-4xl p-4">
      {/* 1. Yuklanish holati */}
      {loading && <PublicProfileSkeleton />}

      {/* 2. Xatolik holati */}
      {!loading && error && (
        <AlertMessage title={error.title} message={error.message} onRetry={retryFetch} />
      )}

      {/* 3. Ma'lumotlar muvaffaqiyatli kelgan holat */}
      {!loading && !error && data && (
        <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
          {/* Yuqori qism: Header */}
          <div className="p-6 sm:p-10">
            <div className="flex flex-row items-center gap-4 sm:items-start sm:gap-8">
              {/* Avatar */}
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border border-slate-100 bg-slate-50 shadow-sm sm:h-28 sm:w-28">
                {data.avatar ? (
                  <Image
                    src={getFullImageUrl(data.avatar)}
                    alt={data.fullName}
                    fill
                    className="object-cover"
                    unoptimized={true}
                    priority
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-3xl bg-gray-900 text-white">
                    {data.fullName ? data.fullName.charAt(0) : '?'}
                  </div>
                )}
              </div>

              {/* Ism va Rol */}
              <div className="flex w-full flex-col items-start text-left">
                <h2 className="text-xl leading-tight font-semibold tracking-tight text-slate-900 sm:text-2xl">
                  {data.fullName}
                </h2>

                <div className="mt-2 flex flex-wrap items-center gap-2.5 sm:mt-3">
                  <span className="rounded-full border border-slate-200/50 bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-800 capitalize sm:px-3 sm:py-1">
                    {data.role.toLowerCase()}
                  </span>

                  {data.birthDate && (
                    <div className="mt-1 flex items-center gap-1.5 text-xs text-gray-800 sm:mt-0 sm:text-sm">
                      <Calendar size={14} className="text-gray-800" strokeWidth={1.5} />
                      <span>{formatDate(data.birthDate)}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Bio (O'zi haqida) */}
            {data.bio && (
              <div className="mt-8 border-t border-slate-100 pt-6 sm:mt-10 sm:pt-8">
                <h3 className="mb-4 text-base font-semibold text-gray-800">O'zi haqida</h3>
                <div className="text-[15px] leading-relaxed text-gray-700">
                  {/* YECHIM: ref ulandi va transition-all qo'shildi */}
                  <p
                    ref={bioRef}
                    className={`transition-all duration-300 ${!isBioExpanded ? 'line-clamp-4' : ''} whitespace-pre-wrap`}
                  >
                    {data.bio}
                  </p>

                  {/* YECHIM: Eski sun'iy shart o'rniga haqiqiy overflow sharti */}
                  {showToggleButton && (
                    <button
                      onClick={toggleBio}
                      className="mt-4 flex items-center gap-1.5 text-sm font-bold text-gray-900 transition-colors hover:text-blue-700 focus:outline-none"
                    >
                      {isBioExpanded ? (
                        <>
                           Yashirish
                        </>
                      ) : (
                        <>
                           Ko'proq ko'rish
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Aloqa vositalari */}
          {data.contacts && data.contacts.length > 0 && (
            <div className="border-t border-slate-100 bg-slate-50/50 p-6 sm:p-10">
              <h3 className="mb-5 text-base font-semibold text-slate-800">Aloqa ma'lumotlari</h3>
              <ContactList contacts={data.contacts} />
            </div>
          )}



          <ReportModal
            isOpen={isReportModalOpen}
            onClose={closeReportModal}
            targetId={data.user_id || 0}
            targetName={data.fullName || ""}
            reportType="user"
          />
        </div>
      )}
      {/* Shikoyat yuborish qismi */}
          <div className="flex justify-center border-t border-slate-100 bg-white p-5">
            <button
              onClick={openReportModal}
              className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition-colors"
            >
              <span>Ushbu profildan shikoyat qilish</span>
            </button>
          </div>
    </div>
  );
}
