'use client';
import Image from 'next/image';
import { getFullImageUrl } from '@/utils/url';
import React from 'react';
import Link from 'next/link';
import { formatDate, formatPrice, formatCompactNumber } from '@/utils/formatters';
import { Eye, Heart, MessageCircle, MapPin, Globe, Languages, Calendar } from 'lucide-react';
import { DashboardCourse } from '@/types/course';

interface PublicCourseCardProps {
  course: DashboardCourse;
}

export default function PublicCourseCard({ course }: PublicCourseCardProps) {
  const LANGUAGE_MAP: Record<string, string> = {
    uz: 'uz',
    ru: 'ru',
    en: 'en',
    other: 'other',
  };

  const languageTitle = Array.isArray(course.language)
    ? course.language.join(', ')
    : course.language || '';

  const displayLanguage = Array.isArray(course.language)
    ? course.language.map((lang) => LANGUAGE_MAP[lang] || lang).join(', ')
    : course.language || 'uz';

  return (
    <Link
      href={`/courses/${course.slug}`}
      title={course.title}
      className="group block flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gray-300 hover:shadow-md"
    >
      {/* 1. Rasm */}
      {/* Rasm balandligi h-48 dan h-36 ga o'zgartirildi */}
      <div className="relative h-36 flex-shrink-0 overflow-hidden bg-gray-50">
        {course.image ? (
          <Image
            src={getFullImageUrl(course.image)}
            alt={course.title}
            fill
            unoptimized={true}
            className="object-cover transition-transform duration-500 hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-gray-400">
            Rasm mavjud emas
          </div>
        )}
      </div>

      {/* Kontent qismi */}
      <div className="flex flex-grow flex-col p-3">
        {/* 2. Statistika va Yaratilgan sana */}
        <div className="mb-2 flex items-center justify-between border-b border-gray-100 pb-1.5 text-[11px] font-medium text-gray-600">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1" title="Ko'rishlar">
              <Eye size={13} className="text-gray-700" /> {formatCompactNumber(course.view_count)}
            </span>
            <span className="flex items-center gap-1" title="Layklar">
              <Heart size={12} className="text-red-400" /> {formatCompactNumber(course.like_count)}
            </span>
            <span className="flex items-center gap-1" title="Izohlar">
              <MessageCircle size={12} className="text-blue-500" />{' '}
              {formatCompactNumber(course.comment_count)}
            </span>
          </div>

          <span className="flex items-center gap-1 text-gray-600" title="Yaratilgan sana">
            <Calendar size={12} /> {formatDate(course.created_at)}
          </span>
        </div>

        {/* 3. Sarlavha va Qisqa tavsif */}
        <div className="mb-1.5">
          <h3 className="mb-1 line-clamp-2 text-sm leading-tight font-bold text-gray-800 transition-colors ">
            {course.title}
          </h3>
        </div>

        {/* 4. Lokatsiya va Til */}
        <div className="mt-auto mb-1.5 flex items-center gap-3 text-[11px] text-gray-600">
          <span className="flex items-center gap-1 whitespace-nowrap">
            <MapPin size={12} className="flex-shrink-0 text-blue-600" />
            {course.location_type_display}
          </span>

          <span className="flex items-center gap-1 truncate" title={languageTitle}>
            <Languages size={12} className="flex-shrink-0 text-indigo-400" />
            {displayLanguage}
          </span>
        </div>

        {/* Mentorlar bloki */}
        {course.mentors && course.mentors.length > 0 && (
          <div className="mt-1 mb-1.5 flex items-center gap-1.5">
            {course.mentors.slice(0, 2).map((mentor) => (
              <div
                key={mentor.id}
                className="flex max-w-[50%] items-center gap-1.5 overflow-hidden rounded border border-gray-100 bg-gray-50 px-1.5 py-0.5"
                title={mentor.full_name}
              >
                {/* Mentor avatari o'lchami kichraytirildi */}
                <div className="relative h-4 w-4 flex-shrink-0 overflow-hidden rounded-full bg-blue-100">
                  {mentor.avatar ? (
                    <Image
                      src={getFullImageUrl(mentor.avatar)}
                      alt={mentor.full_name}
                      fill
                      unoptimized={true}
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[9px] font-bold text-blue-600">
                      {mentor.full_name.charAt(0).toUpperCase()}
                    </div>
                  )}
                </div>
                <span className="truncate text-[10px] font-medium text-gray-600">
                  {mentor.full_name}
                </span>
              </div>
            ))}

            {course.mentors.length > 2 && (
              <span className="flex-shrink-0 rounded border border-gray-200 bg-gray-100 px-1 py-0.5 text-[9px] font-bold text-gray-500">
                +{course.mentors.length - 2}
              </span>
            )}
          </div>
        )}

        {/* 5. Narx yoki E'lon turi */}
        <div className="mt-1 flex h-6 items-center">
          <span className="text-sm font-bold text-gray-800">{formatPrice(course.price)}</span>
        </div>
      </div>
    </Link>
  );
}