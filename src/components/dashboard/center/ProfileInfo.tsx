'use client';
import Image from 'next/image';
import { getFullImageUrl } from '@/utils/url';
import React, { useState } from 'react';
import Link from 'next/link';
import { useMemo } from 'react';
import { ExternalLink, MapPin, Mail } from 'lucide-react';
import { CenterProfile } from '@/types/center';
import { AddDocumentModal } from '@/components/modals/AddDocumentModal';
import DocumentsBlock from '@/components/common/DocumentsBlock';
import { useCenterDocuments } from '@/app/dashboard/center/hooks/useCenterDocuments';
import ContactList, { ContactItemProps } from '@/components/features/contacts/ContactList';
import { formatContact } from '@/utils/formatters';

interface ProfileInfoProps {
  data: CenterProfile;
  onRefresh: () => void;
}

// 1. Toza logikaga o'tkazilgan universal matn qisqartiruvchi komponent
const ExpandableText = ({ text, maxLength = 200 }: { text: string; maxLength?: number }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Agar umuman matn yozilmagan bo'lsa
  if (!text) {
    return <span className="text-gray-700 italic text-sm">Ma'lumot kiritilmagan.</span>;
  }

  const isLongText = text.length > maxLength;

  // Ekranda ko'rsatiladigan qirqilgan yoki to'liq matn
  const displayText = isExpanded || !isLongText
    ? text
    : `${text.slice(0, maxLength).trim()}...`;

  return (
    <div className="flex flex-col items-start w-full">
      <p className="text-[15px] leading-relaxed whitespace-pre-wrap break-words text-gray-700">
        {displayText}
      </p>

      {isLongText && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-3 text-sm font-bold text-indigo-600 transition-colors hover:text-indigo-800"
        >
          {isExpanded ? 'Yashirish' : "Batafsil o'qish"}
        </button>
      )}
    </div>
  );
};

export default function ProfileInfo({ data, onRefresh }: ProfileInfoProps) {
  const [isDocModalOpen, setIsDocModalOpen] = useState(false);

  const { isUploading, handleUploadDocument, handleDeleteDocument } = useCenterDocuments({
    onRefresh,
  });

  const onUploadSubmit = async (formData: FormData) => {
    await handleUploadDocument(formData);
    setIsDocModalOpen(false);
  };

    // 1. Kontaktlar ro'yxatini shakllantirish (Phone ni alohida qo'shish bilan)
    const contactItems = useMemo(() => {
    const items: ContactItemProps[] = [];

    // Asosiy telefon raqamini ro'yxatning boshiga qo'shamiz
    if (data.phone) {
      items.push({
        id: 'phone',
        platform: 'phone',
        value: data.phone,
      });
    }

    // contacts_display dan qolgan ijtimoiy tarmoq va boshqa kontaktlarni qo'shamiz
    Object.entries(data.contacts_display || {}).forEach(([platform, rawValue]) => {
      if (rawValue) {
        items.push({
          id: platform,
          platform: platform,
          value: rawValue as string, // formatContact chaqirilmaydi
        });
      }
    });

    return items;
  }, [data.phone, data.contacts_display]);


  // 2. Manzilni shakllantirish logikasi (1-Viloyat, 2-Tuman, 3-Manzil)
  const fullLocation = useMemo(() => {
    // Faqat mavjud (undefined/null bo'lmagan) qiymatlarni oladi va vergul bilan birlashtiradi
    return [
      data.region?.name,
      data.district?.name,
      data.address
    ].filter(Boolean).join(', ');
  }, [data.region, data.district, data.address]);

  const centerTypeLabels: Record<string, string> = {
    education_center: "O'quv markazi",
    private_school: 'Xususiy maktab',
    university: "Oliy o'quv yurti",
  };

  const displayCenterType = data.center_type ? centerTypeLabels[data.center_type] : "O'quv markazi";
  const initialLetter = data.name ? data.name.charAt(0).toUpperCase() : 'M';



  return (
    <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm backdrop-blur-xl sm:p-8">
      {/* 1. Header (Logo + Info) */}
      <div className="mb-8 flex items-center gap-4 sm:gap-5">
        {/* Rasm qismi */}
        <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-full border-4 border-indigo-50 bg-gray-900 shadow-sm sm:h-24 sm:w-24">
          {data.logo ? (
            <Image
              src={getFullImageUrl(data.logo)}
              alt={data.name}
              fill
              unoptimized={true} // Backend (R2) dagi tiniq logotipni qaytadan siqmaslik uchun
              priority // Sahifa ochilganda logotip birinchi navbatda, tez yuklanishi uchun
              className="object-cover"
            />
          ) : (
            // Rasm bo'lmaganda ota div ni to'liq egallaydigan harf
            <div className="flex h-full w-full items-center justify-center text-2xl font-bold text-white sm:text-3xl">
              {initialLetter}
            </div>
          )}
        </div>

        {/* Matnlar qismi (min-w-0 qatori flexbox ichida truncate ishlashi uchun juda muhim!) */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Nomi va Tasdiqlanganlik belgisi yonma-yon */}
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="truncate text-lg font-bold text-gray-900 sm:text-xl" title={data.name}>
              {data.name}
            </h2>
            {data.is_verified && (
              <span className="shrink-0 rounded-md border border-green-100 bg-green-50 px-2 py-0.5 text-[10px] font-bold tracking-wide text-green-700 uppercase">
                Tasdiqlangan ✓
              </span>
            )}
          </div>

          {/* Markaz Turi (Minimalist ko'rinish) */}
          <div className="mt-0.5 text-sm font-semibold text-indigo-600">{displayCenterType}</div>

          {/* Email va Manzil qismi (Ketma-ket taxlangan, ikonkalari bilan) */}
          <div className="mt-2.5 space-y-1.5">
            {data.email && (
              <div className="flex items-center gap-2 text-xs text-gray-800 sm:text-sm">
                <Mail size={14} className="shrink-0 text-orange-400" />
                <span className="truncate">{data.email}</span>
              </div>
            )}
          </div>
        </div>
      </div>


      {/* 2. Manzil */}
      {fullLocation && (
        <div className="mb-3">
          <h3 className="mb-2 flex items-center gap-2 text-sm font-bold tracking-wider text-gray-900 uppercase">
            Manzil
          </h3>
          <div className="flex items-start gap-3 p-2">
            <MapPin size={18} className="mt-0.5 shrink-0 text-blue-600" />
            <span className="text-[15px] leading-relaxed text-gray-800">
              {fullLocation}
            </span>
          </div>
        </div>
      )}

      {/* 3. Markaz haqida (YANGILANGAN QISM) */}
      <div className="mb-8 rounded-2xl border border-gray-100 p-5 shadow-sm">
        <h3 className="mb-3 flex items-center gap-2 text-sm font-bold tracking-wider text-gray-900 uppercase">
          Markaz haqida
        </h3>
        <ExpandableText text={data.description} maxLength={200} />
      </div>

      {/* 3. Hujjatlar bloki */}
      <div className="relative mb-8 border-t border-gray-100 pt-6">
        <DocumentsBlock
          title="Hujjatlar & Litsenziyalar"
          documents={data.documents}
          onAddClick={() => setIsDocModalOpen(true)}
          onDelete={async (id) => {
            await handleDeleteDocument(id);
          }}
          isReadOnly={false}
        />
      </div>

      {/* 4. Aloqa ma'lumotlari */}
      <div className="border-t border-gray-100 pt-6">
        <h3 className="mb-4 flex items-center gap-2 text-sm font-bold tracking-wider text-gray-900 uppercase">
          Aloqa ma'lumotlari
        </h3>
        <ContactList contacts={contactItems} />
      </div>

      {/* 5. Public Profilga o'tish tugmasi */}
      <div className="mt-6 flex justify-end pt-6">
        <Link
          href={`/center/${data.id}`}
          className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-6 py-2.5 text-sm font-medium text-white shadow-md transition hover:bg-gray-800 hover:shadow-lg"
        >
          Public profilni ko'rish <ExternalLink size={16} />
        </Link>
      </div>

      {/* Hujjat yuklash modali */}
      <AddDocumentModal
        isOpen={isDocModalOpen}
        onClose={() => setIsDocModalOpen(false)}
        onUpload={onUploadSubmit}
        isLoading={isUploading}
      />
    </div>
  );
}
