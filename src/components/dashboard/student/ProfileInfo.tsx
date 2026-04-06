'use client';
import Image from 'next/image';
import { getFullImageUrl } from '@/utils/url';
import Link from 'next/link';
import React, { useState, useRef, useEffect} from 'react';
import { StudentProfile } from '@/types/student';
import { Calendar, Mail, User, ExternalLink } from 'lucide-react';
import ContactList, { ContactItemProps } from '@/components/features/contacts/ContactList';
import { formatDate } from '@/utils/formatters';

interface ProfileInfoProps {
  data: StudentProfile;
  onEdit?: () => void;
}

export default function ProfileInfo({ data, onEdit }: ProfileInfoProps) {
  const [isBioExpanded, setIsBioExpanded] = useState(false);
  const [showToggleButton, setShowToggleButton] = useState(false);
  const bioRef = useRef<HTMLParagraphElement>(null);

  const combinedContacts: ContactItemProps[] = [
    ...(data.phone
      ? [
          {
            id: 'contact-phone',
            platform: 'phone',
            value: data.phone,
            link: `tel:${data.phone}`,
          },
        ]
      : []),
    ...data.contacts.map((c) => ({
      id: c.id,
      platform: c.platform,
      value: c.link,
      link: c.link,
    })),
  ];

  // Matn haqiqatan ham 4 qatordan oshib ketganini aniqlaydigan logika
  useEffect(() => {
    const checkOverflow = () => {
      const element = bioRef.current;
      // Agar matn yopiq holatda bo'lsa, uning to'liq uzunligi ko'rinadigan qismidan kattami tekshiramiz
      if (element && !isBioExpanded) {
        setShowToggleButton(element.scrollHeight > element.clientHeight);
      }
    };

    // Dastlabki yuklanishda tekshirish
    checkOverflow();

    // Foydalanuvchi ekranni kattalashtirib-kichiklashtirganda (resize) qayta tekshirish
    window.addEventListener('resize', checkOverflow);
    return () => window.removeEventListener('resize', checkOverflow);
  }, [data.bio, isBioExpanded]);

  return (
    <div className="mb-8 overflow-hidden rounded-2xl border border-gray-100 bg-white pt-12 shadow-sm transition-all">
      <div className="px-5 sm:px-8">
        {/* 2. Rasm va Ism bloki */}
        <div className="relative -mt-10 mb-4 flex items-end gap-4">
          <div className="relative flex-shrink-0">
            <div className="h-20 w-20 rounded-full border border-gray-100 bg-white p-1.5 shadow-sm sm:h-24 sm:w-24">
              {/* Ota div 'relative' bo'lishi shart, shunda Image 'fill' ishlata oladi */}
              <div className="relative h-full w-full overflow-hidden rounded-full bg-slate-50">
                {data.avatar ? (
                  <Image
                    src={getFullImageUrl(data.avatar)}
                    alt={data.full_name}
                    fill
                    className="object-cover"
                    unoptimized={true}
                    priority
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gray-900 text-white text-3xl">
                    {data.full_name ? data.full_name.charAt(0) : '?'}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-hidden pb-1 sm:pb-2">
            <h1 className="truncate text-xl leading-tight font-semibold text-slate-800 sm:text-2xl">
              {data.full_name}
            </h1>
            <p className="mt-1 text-sm font-medium text-indigo-500 sm:text-base">{data.role}</p>
          </div>
        </div>

        {/* 3. Email va Tug'ilgan sana bloki */}
        <div className="mb-6 flex flex-row flex-wrap items-center gap-x-10 gap-y-3 border-b border-gray-100/60 pb-5 pl-1 sm:gap-x-16">
          {data.email && (
            <div className="flex items-center gap-2.5 text-sm text-gray-800">
              <Mail size={16} className="shrink-0 text-gray-800" strokeWidth={1.5} />
              <span className="max-w-[200px] break-all sm:max-w-xs" title={data.email}>
                {data.email}
              </span>
            </div>
          )}

          <div className="flex items-center gap-2.5 text-sm text-gray-800">
            <Calendar size={16} className="shrink-0 text-gray-800" strokeWidth={1.5} />
            <span className="shrink-0">{formatDate(data.birth_date)}</span>
          </div>
        </div>

        {/* Bio bloki */}
        <div className="mb-6 rounded-2xl bg-slate-50/50 p-5 sm:p-6">
          <h3 className="mb-3 text-base font-medium text-slate-800">O'zim haqimda</h3>

          <div className="text-sm leading-relaxed text-gray-600">
            {data.bio ? (
              <>
                <p
                  ref={bioRef}
                  className={`${isBioExpanded ? '' : 'line-clamp-4'} transition-all duration-300`}
                >
                  {data.bio}
                </p>
                {/* Tugma faqatgina haqiqiy overflow bo'lganda ko'rinadi */}
                {showToggleButton && (
                  <button
                    onClick={() => setIsBioExpanded(!isBioExpanded)}
                    className="mt-2 text-sm font-medium text-indigo-500 transition-colors hover:text-indigo-600 focus:outline-none"
                  >
                    {isBioExpanded ? 'Yashirish' : "Ko'proq o'qish"}
                  </button>
                )}
              </>
            ) : (
              <span className="text-slate-400 italic">Bio kiritilmagan.</span>
            )}
          </div>
        </div>

        {/* Aloqa vositalari blok */}
        <div className="pt-2 pb-6">
          <h3 className="mb-4 text-base font-medium text-slate-800">Bog'lanish uchun</h3>
          <ContactList contacts={combinedContacts} />
        </div>

        {/* Public Profile tugmasi */}
        <div className="pb-4 flex justify-end">
          <Link
            href={`/student/${data.id}`}
            className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-6 py-2.5 text-sm font-medium text-white shadow-md transition hover:bg-gray-800 hover:shadow-lg"
          >
            <span>Public profilni ko'rish</span>
          </Link>
        </div>

      </div>
    </div>
  );
}
