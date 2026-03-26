// src/app/teacher/[id]/components/TeacherHeader.tsx

'use client';
import Image from 'next/image';
import { getFullImageUrl } from '@/utils/url';

import React, { useState, useRef, useEffect } from 'react';
import { PublicTeacherProfile } from '@/types/public';
import PublicDocumentCard from '@/components/cards/documents/PublicDocumentCard';

interface PublicDocument {
  id: string;
  url: string;
  name: string;
}

interface TeacherHeaderProps {
  teacher: PublicTeacherProfile;
  documents: any[];
}

export default function TeacherHeader({ teacher, documents }: TeacherHeaderProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const bioRef = useRef<HTMLParagraphElement>(null);

  const locationString = [teacher.district, teacher.region].filter(Boolean).join(', ');
  const fullAddress = [teacher.address, locationString].filter(Boolean).join(' • ');

  // Kiritilgan o'zgarish: Shartlarni aniq o'zgaruvchilarga olamiz (Senior approach)
  const hasExperience = (teacher.experience_years ?? 0) > 0;
  const hasAddress = Boolean(fullAddress);


  // DOM yuklangandan so'ng matn 3 qatordan toshayotganini tekshirish
  useEffect(() => {
    if (bioRef.current) {
      // scrollHeight - matnning asl to'liq balandligi
      // clientHeight - vizual ko'rinib turgan balandligi (line-clamp cheklovi bilan)
      if (bioRef.current.scrollHeight > bioRef.current.clientHeight) {
        setShowButton(true);
      }
    }
  }, [teacher.bio]);

  return (
    <div className="mb-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
      {/* 1. Yuqori qism: Rasm va Ism/Soha */}
      <div className="flex flex-row items-center gap-5">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-gray-100 bg-gray-50 sm:h-20 sm:w-20">
          {teacher.avatar ? (
            <Image
              src={getFullImageUrl(teacher.avatar)}
              alt={teacher.full_name}
              fill //
              unoptimized={true}
              priority
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xl font-medium text-white bg-gray-900 sm:text-2xl">
              {teacher.full_name.charAt(0).toUpperCase()}
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-col">
          <h1 className="text-lg font-semibold tracking-tight break-words text-gray-800 sm:text-xl">
            {teacher.full_name}
          </h1>
          {(teacher.title || teacher.role) && (
            <p className="text-sm break-words text-gray-800">{teacher.title || teacher.role}</p>
          )}
        </div>
      </div>

      {/* 2. Tajriba va Manzil (Rasm blokidan pastda) */}
      {/* Kiritilgan o'zgarish: Faqatgina ma'lumot bo'lsagina bu blok render qilinadi */}
      {(hasExperience || hasAddress) && (
        <div className="mt-6 flex flex-col gap-1.5">
          {hasExperience && (
            <p className="text-sm font-medium text-gray-800">
              Tajriba: {teacher.experience_years} yil
            </p>
          )}

          {hasAddress && (
            <p className="text-sm text-gray-800">
              <span>Manzil: </span>
              {fullAddress}
            </p>
          )}
        </div>
      )}

      {/* 3. Bio qismi */}
      {teacher.bio && (
        <div className="mt-6 border-t border-gray-200 pt-2">
          <h3 className="text=sm text-gray-800 font-bold "> O'qituvchi haqida: </h3>
          <p
            ref={bioRef}
            className={`text-sm leading-relaxed whitespace-pre-line text-gray-800 transition-all ${!isExpanded ? 'line-clamp-3' : ''}`}
          >
            {teacher.bio}
          </p>

          {/* Tugma faqat matn toshib ketgan bo'lsa YOKI matn hozir ochiq holatda bo'lsa ko'rinadi */}
          {(showButton || isExpanded) && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="mt-2 pt-2 text-xs font-bold text-indigo-600 transition-colors"
            >
              {isExpanded ? 'Yashirish' : "Ko'proq ko'rish"}
            </button>
          )}
        </div>
      )}

      {/* 4. Hujjatlar qismi */}
      {documents && documents.length > 0 && (
        <div className="mt-8 border-t border-gray-50 pt-6">
          <h3 className="mb-4 text-sm font-medium text-gray-800">Sertifikat va Hujjatlar</h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {documents.map((doc) => (
              <PublicDocumentCard key={doc.id} doc={doc} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
