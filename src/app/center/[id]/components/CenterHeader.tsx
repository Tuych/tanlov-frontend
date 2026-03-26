'use client';
import Image from 'next/image';
import { getFullImageUrl } from '@/utils/url';
import React, { useState, useMemo } from 'react';
import { PublicCenterProfile } from '@/types/public';
import { MapPin, CheckCircle } from 'lucide-react';

interface CenterHeaderProps {
  center: PublicCenterProfile;
}

export default function CenterHeader({ center }: CenterHeaderProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const centerTypeLabels: Record<string, string> = {
    education_center: "O'quv markazi",
    private_school: 'Xususiy maktab',
    university: "Oliy o'quv yurti",
  };

  const fullLocation = useMemo(() => {
    return [center.region, center.district, center.address]
      .filter(Boolean)
      .join(', ');
  }, [center.region, center.district, center.address]);

  const displayCenterType =
    center.center_type_display ||
    (center.center_type ? centerTypeLabels[center.center_type] : "O'quv markazi");


  // Matnni cheklash logikasi
  const DESC_LIMIT = 100;
  const descriptionText = center.description || "";
  const isLongDesc = descriptionText.length > DESC_LIMIT;

  const displayDesc = isExpanded || !isLongDesc
    ? descriptionText
    : `${descriptionText.slice(0, DESC_LIMIT).trim()}...`;

  return (
    <div className="mb-8 rounded-xl border border-gray-100 bg-white p-3 shadow-sm backdrop-blur-xl sm:p-8">
      <div className="mb-6 flex flex-row items-start gap-4 sm:gap-6">
        {/* 1. Rasm qismi */}
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-gray-100 bg-gray-900 shadow-sm sm:h-24 sm:w-24">
          {center.logo ? (
            <Image
              src={getFullImageUrl(center.logo)}
              alt={center.name}
              fill
              unoptimized={true} // R2 dagi tiniq logotipni qaytadan siqmaslik uchun
              priority // Sahifa ochilganda logotip kuttirmasdan, birinchi bo'lib yuklanishi uchun
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-2xl font-bold text-white sm:text-3xl">
              {center.name.slice(0, 1).toUpperCase()}
            </div>
          )}
        </div>

        {/* 2. Matn qismi */}
        <div className="flex flex-1 flex-col pt-1">
          {/* NOMI VA TASDIQLANGANLIK BELGISI (flex-wrap qo'shildi, uzun matn tabiiy pastga tushadi) */}
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl leading-snug font-bold text-gray-900 sm:text-2xl">
              {center.name}
            </h1>
            {center.is_verified && (
              <span className="flex shrink-0 items-center gap-1 rounded-md border border-green-100 bg-green-50 px-2 py-0.5 text-[10px] font-bold tracking-wide text-green-700 uppercase sm:text-xs">
                <CheckCircle size={12} />
                Tasdiqlangan
              </span>
            )}
          </div>

          {/* MARKAZ TURI (displayCenterType ishlatildi) */}
          {displayCenterType && (
            <div className="mt-1 text-sm font-semibold text-indigo-600">{displayCenterType}</div>
          )}

        </div>
      </div>

     {/* MANZIL BLOKI - Rasm va header ostida, minimalistik uslubda */}
      {fullLocation && (
        <div className="mt-4 flex items-start gap-1.5 text-[11px] font-medium tracking-wide  sm:text-[13px] sm:text-gray-500">
          <MapPin size={14} className="mt-[1px] shrink-0 text-blue-600 sm:mt-0.5 sm:text-blue-600" />
          <span className="text-gray-800">{fullLocation}</span>
        </div>
      )}

      {/* 3. MARKAZ HAQIDA (DESCRIPTION) */}
      {descriptionText && (
        <div className="mt-4 pt-3">
          <h3 className="mb-3 text-sm font-bold tracking-wider text-gray-900 uppercase">
            Markaz haqida
          </h3>

          {/* Asosiy logikani shu yerda qo'lladik: matn va tugma alohida, toza tuzilgan */}
          <div className="flex flex-col items-start w-full">
            <p className="text-[15px] leading-relaxed whitespace-pre-line text-gray-800 break-words">
              {displayDesc}
            </p>

            {isLongDesc && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="mt-3 text-sm font-bold text-indigo-600 transition-colors hover:text-indigo-800 "
              >
                {isExpanded ? 'Yashirish' : "Batafsil o'qish"}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
