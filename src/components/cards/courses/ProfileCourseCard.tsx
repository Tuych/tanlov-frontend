'use client';
import Image from 'next/image';
import React from 'react';
import Link from 'next/link';
import { formatPrice } from '@/utils/formatters';
import { formatDate, formatCompactNumber } from '@/utils/formatters';
import {
  Eye,
  Heart,
  MessageCircle,
  Edit,
  Trash2,
  MapPin,
  Globe,
  Languages,
  ExternalLink,
  Users,
  Calendar,
} from 'lucide-react';
import { DashboardCourse } from '@/types/course';
import { getFullImageUrl } from '@/utils/url';

interface ProfileCourseCardProps {
  course: DashboardCourse;
  onDelete: (id: number) => void;
  basePath: string;
}

export default function ProfileCourseCard({ course, onDelete, basePath }: ProfileCourseCardProps) {
  // Status ranglarini belgilash
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'rejected':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'archived':
        return 'bg-gray-100 text-gray-700 border-gray-200';
      default:
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
    }
  };

  const LANGUAGE_MAP: Record<string, string> = {
    uz: "O'zbek",
    ru: 'Rus',
    en: 'Ingliz',
    other: 'Boshqa',
  };

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl">
      {/* 1. Rasm va Status */}
      <div className="relative h-40 flex-shrink-0 overflow-hidden bg-gray-100">
        {course.image ? (
          <Image
            src={getFullImageUrl(course.image)}
            alt={course.title}
            fill
            unoptimized={true}
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-gray-400">
            Rasm yuklanmagan
          </div>
        )}
      </div>

      {/* Kontent qismi */}
      <div className="flex flex-grow flex-col p-3">
        {/* 2. Statistika va Yaratilgan sana */}
        <div className="mb-2 flex items-center justify-between border-b border-gray-50 pb-1.5 text-[11px] font-medium text-gray-800">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1" title="Ko'rishlar">
              <Eye size={14} className="text-gray-800" /> {formatCompactNumber(course.view_count)}
            </span>
            <span className="flex items-center gap-1" title="Layklar">
              <Heart size={13} className="text-red-400" /> {formatCompactNumber(course.like_count)}
            </span>
            <span className="flex items-center gap-1" title="Izohlar">
              <MessageCircle size={13} className="text-blue-600" />{' '}
              {formatCompactNumber(course.comment_count)}
            </span>
          </div>

          <span className="flex items-center gap-1 text-gray-800" title="Yaratilgan sana">
            <Calendar size={12} /> {formatDate(course.created_at)}
          </span>
        </div>

        {/* 3. Sarlavha va Qisqa tavsif */}
        <div className="mb-1">
          <h3
            className="mb-1 line-clamp-1 text-sm leading-tight font-bold text-gray-900"
            title={course.title}
          >
            {course.title}
          </h3>
        </div>

        {/* 4. Lokatsiya va Til */}
        <div className="mt-auto mb-1 flex items-center gap-2 p-1 text-[11px] text-gray-600">
          <span className="flex items-center gap-1 font-medium whitespace-nowrap">
            {course.location_type === 'online' ? (
              <Globe size={12} className="text-blue-500" />
            ) : (
              <MapPin size={12} className="text-blue-500" />
            )}
            {course.location_type_display}
          </span>

          <span
            className="flex items-center gap-1 truncate font-medium"
            title={course.language?.join(', ')}
          >
            <Languages size={12} className="flex-shrink-0 text-indigo-500" />
            {course.language?.map((lang) => LANGUAGE_MAP[lang] || lang).join(', ') || "O'zbek"}
          </span>
        </div>

        {/* Mentorlar bloki */}
        {course.mentors && course.mentors.length > 0 && (
          <div className="mt-0.5 mb-1.5 flex items-center gap-1.5">
            {course.mentors.slice(0, 2).map((mentor) => (
              <div
                key={mentor.id}
                className="flex w-1/2 items-center gap-1 overflow-hidden rounded-md border border-gray-100 bg-gray-50 px-1.5 py-0.5"
                title={mentor.full_name}
              >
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
                <span className="truncate text-[10px] font-medium text-gray-700">
                  {mentor.full_name}
                </span>
              </div>
            ))}

            {course.mentors.length > 2 && (
              <span className="flex-shrink-0 rounded-md border border-gray-200 bg-gray-100 px-1 py-0.5 text-[9px] font-bold text-gray-500">
                +{course.mentors.length - 2}
              </span>
            )}
          </div>
        )}

        {/* 5. Narx yoki E'lon turi */}
        <div className="mb-1.5 flex h-6 items-center">
          <span className="text-[13px] font-bold text-gray-800">{formatPrice(course.price)}</span>
        </div>

        {/* 6. Harakatlar */}
        <div className="flex items-center justify-between gap-1.5 pt-1.5">
          <Link
            href={`/courses/${course.slug}`}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-transparent bg-gray-200 py-1.5 text-gray-800 transition hover:bg-gray-800 hover:text-white"
            title="Ko'rish"
          >
            <ExternalLink size={14} />
            <span className="text-[12px] font-medium">Ko'rish</span>
          </Link>

          <Link
            href={`${basePath}/courses/edit/${course.slug}`}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-transparent bg-blue-200 py-1.5 text-blue-700 transition hover:bg-gray-800 hover:text-white"
            title="Tahrirlash"
          >
            <Edit size={14} />
            <span className="text-[12px] font-medium">Tahrirlash</span>
          </Link>

          <button
            onClick={() => onDelete(course.id)}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-transparent bg-red-200 py-1.5 text-red-700 transition hover:border-red-100 hover:bg-gray-800 hover:text-white"
            title="O'chirish"
          >
            <Trash2 size={14} />
            <span className="text-[12px] font-medium">O'chirish</span>
          </button>
        </div>
      </div>
    </div>
  );
}