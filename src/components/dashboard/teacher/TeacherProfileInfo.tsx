// src/app/components/dashboard/teacher/TeacherProfileInfo.tsx

'use client';
import Image from 'next/image';
import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Award, MapPin, ChevronDown, ChevronUp, Mail, ExternalLink } from 'lucide-react';
import toast from 'react-hot-toast';

import { TeacherProfile } from '@/types/teacher';
import { teacherService } from '@/services/teacherService';
import { getFullImageUrl } from '@/utils/url';

import { AddDocumentModal } from '@/components/modals/AddDocumentModal';
import ContactList from '@/components/features/contacts/ContactList';
import DocumentsBlock from '@/components/common/DocumentsBlock';
import { formatContact } from '@/utils/formatters';
import ProfileInfoSkeleton from '@/components/ui/skeletons/ProfileInfoSkeleton';

interface TeacherProfileInfoProps {
  data: TeacherProfile;
  isLoading?: boolean;
  refreshData?: () => void;
}

export default function TeacherProfileInfo({
  data,
  isLoading,
  refreshData,
}: TeacherProfileInfoProps) {
  const [isDocModalOpen, setIsDocModalOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const [isBioExpanded, setIsBioExpanded] = useState(false);
  const [showBioButton, setShowBioButton] = useState(false);
  const bioRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (bioRef.current) {
      // Agar matn aslida ajratilgan joydan toshib ketayotgan bo'lsa, tugmani ko'rsatamiz
      if (bioRef.current.scrollHeight > bioRef.current.clientHeight) {
        setShowBioButton(true);
      }
    }
  }, [data.bio]);

  if (isLoading) {
    return <ProfileInfoSkeleton />;
  }

  // --- 1. MANZILNI FORMATLASH ---
  const locationParts = [data.region?.name, data.district?.name, data.address].filter(
    (part) => part && part.trim().length > 0
  );

  // --- 2. HUJJAT QO'SHISH LOGIKASI ---
  const handleOpenAddModal = () => {
    if (data.documents && data.documents.length >= 5) {
      toast.error("5 tadan ko'p hujjat qo'sha olmaysiz");
      return;
    }
    setIsDocModalOpen(true);
  };

  const handleUploadDocument = async (formData: FormData) => {
    try {
      setIsUploading(true);
      await teacherService.uploadDocument(formData);
      toast.success('Hujjat muvaffaqiyatli yuklandi');
      setIsDocModalOpen(false);
      if (refreshData) refreshData();
    } catch (error: any) {
      throw error;
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeleteDocument = async (id: number) => {
    try {
      await teacherService.deleteDocument(id);
      toast.success("Hujjat o'chirildi");
      if (refreshData) refreshData();
    } catch (error) {
      toast.error("O'chirishda xatolik yuz berdi");
    }
  };

  // --- 3. KONTAKTLARNI FORMATLASH (YANGILANGAN) ---
  const allContacts = { ...data.contacts_display };
  if (data.phone) {
    allContacts['phone'] = data.phone;
  }

  const formattedContacts = Object.entries(allContacts)
    .map(([key, rawValue], index) => {
      const { value, link } = formatContact(key, rawValue || '');
      return {
        id: `${key}-${index}`,
        platform: key,
        value: value,
        link: link,
      };
    })
    .filter((c) => c.value);


  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white p-6 backdrop-blur-xl">
        {/* --- HEADER --- */}
        <div className="mb-8 flex flex-col gap-5">
          {/* YUQORI QISM: Rasm, Ma'lumotlar va Tahrirlash tugmasi */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex min-w-0 flex-1 items-start gap-4 sm:gap-6">
              {/* Rasm */}
              <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-full border-4 border-indigo-50 bg-gray-900 shadow-md sm:h-28 sm:w-28">
                {getFullImageUrl(data.avatar) ? (
                  <Image
                    src={getFullImageUrl(data.avatar)}
                    alt={data.full_name}
                    fill
                    unoptimized={true}
                    priority
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-3xl font-bold text-white">
                    {data.full_name.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>

              {/* Asosiy ma'lumotlar */}
              <div className="min-w-0 pt-1 sm:pt-2">
                <h2 className="truncate text-xl font-bold text-gray-900 sm:text-2xl">
                  {data.full_name}
                </h2>

                {/* Mutaxassislik */}
                <p className="mb-1  text-sm font-medium text-gray-800 sm:text-base">
                  {data.title || 'Mutaxassislik kiritilmagan'}
                </p>

                {/* Manzil */}
                {locationParts.length > 0 && (
                  <div className="mt-1 flex items-start gap-1.5 text-xs text-gray-500 sm:text-sm">
                    <MapPin size={16} className="mt-0.5 flex-shrink-0 text-indigo-600" />
                    <span className="leading-snug break-words text-gray-700">
                      {locationParts.join(', ')}
                    </span>
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* PASTKI QISM: Tajriba va Email (Oddiy matn, mobil versiyada ham yonma-yon) */}
          <div className="mt-4 flex w-full flex-wrap items-center gap-4 sm:gap-8">
            {/* Tajriba yili */}
            {data.experience_years > 0 && (
              <div className="flex items-center gap-1.5 text-sm whitespace-nowrap sm:text-base">
                <span className="font-medium text-gray-800">
                  Tajriba: {data.experience_years} yil
                </span>
              </div>
            )}

            {/* Email */}
            {data.email && (
              <div className="flex min-w-0 items-center gap-1.5 text-sm text-gray-700 sm:text-base">
                <Mail size={18} className="shrink-0 text-indigo-500" />
                <span className="truncate font-medium">{data.email}</span>
              </div>
            )}
          </div>
        </div>

        {/* --- BIO (YANGILANGAN) --- */}
        <div className="mb-8 border-b border-gray-400">
          <h3 className="mb-1 text-sm font-bold tracking-wider text-gray-900 uppercase">
            O'zim haqimda
          </h3>
          <div className="px-4 pb-4 pt-1 text-sm leading-relaxed text-gray-700">
            {data.bio ? (
              <div className="flex flex-col items-start">
                <p
                  ref={bioRef}
                  className={`whitespace-pre-line ${!isBioExpanded ? 'line-clamp-3' : ''}`}
                >
                  {data.bio}
                </p>

                {/* Toggle Button */}
                {(showBioButton || isBioExpanded) && (
                  <button
                    onClick={() => setIsBioExpanded(!isBioExpanded)}
                    className="mt-2 inline-flex items-center gap-0.5 pt-2 text-sm font-bold text-gray-800 hover:underline transition-all"
                  >
                    {isBioExpanded ? (
                      <>
                        Yashirish <ChevronUp size={14} />
                      </>
                    ) : (
                      <>
                        Ko'proq ko'rish <ChevronDown size={14} />
                      </>
                    )}
                  </button>
                )}
              </div>
            ) : (
              <span className="text-gray-400 italic">Ma'lumot kiritilmagan.</span>
            )}
          </div>
        </div>

        {/* --- HUJJATLAR --- */}
        <DocumentsBlock
          documents={data.documents || []}
          onAddClick={handleOpenAddModal}
          onDelete={handleDeleteDocument}
        />

        {/* --- KONTAKTLAR --- */}
        <div className="border-t border-gray-400 pt-5">
          <div>
            <h3 className="mb-4 pt-5 pb-2 text-sm font-bold tracking-wider text-gray-900 uppercase">
              Aloqa Ma'lumotlari
            </h3>
            <ContactList contacts={formattedContacts} />
          </div>
        </div>

        <div className="mt-8 flex justify-end border-t border-gray-100 pt-6">
          <Link
            href={`/teacher/${data.id}`}
            className="group inline-flex items-center gap-2 rounded-sm bg-gray-900 px-3 py-1.5 text-sm font-medium text-white transition-all duration-300"
          >
            Ommaviy profilni ko'rish
          </Link>
        </div>
      </div>

      {/* --- MODAL --- */}
      <AddDocumentModal
        isOpen={isDocModalOpen}
        onClose={() => setIsDocModalOpen(false)}
        onUpload={handleUploadDocument}
        isLoading={isUploading}
      />
    </div>
  );
}
