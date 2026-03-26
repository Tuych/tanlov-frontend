'use client';
import Image from 'next/image';
import { getFullImageUrl } from '@/utils/url';
import React from 'react';
import Link from 'next/link';
import { FavoriteCourse } from '@/types/course';
import { Eye, ThumbsUp, MessageCircle, Trash2, ArrowUpRight, Heart, Calendar, MapPin, Globe } from 'lucide-react';
import { formatPrice, formatDate, formatCompactNumber } from '@/utils/formatters';

interface SavedCourseCardProps {
  course: FavoriteCourse;
  onRemove: (id: number) => void;
}

export default function SavedCourseCard({ course, onRemove }: SavedCourseCardProps) {
  const formatLanguages = (langs: string[]) => {
    if (!langs || langs.length === 0) return '';
    return langs.map((lang) => (lang === 'other' ? 'Other' : lang.toUpperCase())).join(', ');
  };

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:shadow-md">
      {/* 1. Rasm qismi (Hech qanday yozuvsiz toza) */}
      <Link
        href={`/courses/${course.slug}`}
        className="relative block aspect-video w-full flex-shrink-0 overflow-hidden bg-gray-100"
      >
        {course.image ? (
          <Image
            src={getFullImageUrl(course.image)}
            alt={course.title}
            fill
            unoptimized={true}
            // YECHIM: object-contain o'rniga object-cover object-center ishlatildi
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-gray-400">
            Rasm yuklanmagan
          </div>
        )}
      </Link>

      {/* Kontent qismi */}
      <div className="flex flex-1 flex-col p-5">
        {/* 2. Statistika va Sana (Bir qatorda, sana o'ngda) */}
        <div className="mb-3 flex items-center justify-between text-gray-800">
          <div className="flex items-center gap-4 text-xs font-medium">
            <span className="flex items-center gap-1.5">
              <Eye size={14} className="text-gray-600" /> {formatCompactNumber(course.view_count)}
            </span>
            <span className="flex items-center gap-1.5">
              <Heart size={15} className="text-red-400" /> {formatCompactNumber(course.like_count)}
            </span>
            <span className="flex items-center gap-1.5">
              <MessageCircle size={14} className="text-indigo-400" />{' '}
              {formatCompactNumber(course.comment_count)}
            </span>
          </div>
          <span className="flex items-center gap-1.5 text-xs text-gray-800" title="Yaratilgan sana">
            <Calendar size={14} /> {formatDate(course.created_at)}
          </span>
        </div>

        {/* 3. Sarlavha */}
        <Link href={`/courses/${course.slug}`} className="mb-2">
          <h3 className="line-clamp-1 text-[15px] leading-snug font-semibold text-gray-900 transition-colors">
            {course.title}
          </h3>
        </Link>

        {/* 4. Turi va Tillari (Ko'k ikonkalar bilan) */}
        <div className="mb-auto mt-1 flex flex-wrap items-center gap-4 text-xs font-medium text-gray-600">
          {/* Lokatsiya */}
          <span className="flex items-center gap-1.5">
            <MapPin size={15} className="text-blue-500" strokeWidth={2.5} />
            {course.location_type_display}
          </span>

          {/* Til */}
          <span className="flex items-center gap-1.5 tracking-wider">
            <Globe size={15} className="text-blue-500" strokeWidth={2.5} />
            {formatLanguages(course.language)}
          </span>
        </div>

        {/* 5. Eng pastki qism (Price va Tugmalar) */}
        <div className="mt-5 flex flex-col gap-4 border-t border-gray-50">
          {/* Narx chap burchakda */}
          <div className="text-lg font-bold text-gray-900">{formatPrice(course.price)}</div>

          {/* Ko'rish va O'chirish tugmalari bir qatorda */}
          <div className="flex items-center gap-2">
            <Link
              href={`/courses/${course.slug}`}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-indigo-100 py-2.5 text-sm font-medium text-indigo-700 transition-colors"
            >
              Ko'rish
              <ArrowUpRight size={16} />
            </Link>

            <button
              onClick={() => onRemove(course.id)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-red-200 py-2.5 text-sm font-medium text-red-700 transition-colors"
            >
              <Trash2 size={16} />
              O'chirish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
