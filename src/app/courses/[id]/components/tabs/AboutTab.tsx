import React, { useState } from 'react';
import Link from 'next/link';
import { CourseDetailResponse } from '@/types/courseDetail';
import { formatPrice } from '@/utils/formatters';
import { MapPin, Globe, LayoutGrid, Wallet, ChevronDown, ChevronUp, Flag } from 'lucide-react';

interface AboutTabProps {
  course: CourseDetailResponse;
  onClose: () => void;
  onReport: () => void;
}

export const AboutTab = ({ course, onClose, onReport }: AboutTabProps) => {
  const [isDescExpanded, setIsDescExpanded] = useState(false);
  const authorProfileLink =
    course.author.role === 'CENTER'
      ? `/center/${course.author.profile_id}`
      : `/teacher/${course.author.profile_id}`;

  return (
    <div className="animate-in fade-in zoom-in-95 mb-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm duration-300 sm:p-8">
      <div className="mb-6 flex items-center justify-between border-b border-gray-100 pb-4">
        <h3 className="text-xl font-semibold text-gray-900">Kurs haqida</h3>
        <button
          onClick={onClose}
          className="rounded-full p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-800"
        >
          &times;
        </button>
      </div>

      <div className="space-y-8">
        <div className="grid grid-cols-1 gap-x-6 gap-y-4 text-sm text-gray-700 sm:grid-cols-2">
          <div className="flex items-center gap-2.5">
            <LayoutGrid size={16} className="text-gray-800" />
            <span className="font-medium">Shakl:</span>
            <span>{course.location_type_display}</span>
          </div>

          <div className="flex items-center gap-2.5">
            <Globe size={16} className="text-gray-800" />
            <span className="font-medium">Til:</span>
            <span>{course.language_display.join(', ')}</span>
          </div>

          {(course.regions.length > 0 || course.districts.length > 0 || course.address) && (
            <div className="flex items-start gap-2.5 sm:col-span-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-gray-800" />
              <div>
                {(course.regions.length > 0 || course.districts.length > 0) && (
                  <span>
                    {[
                      ...course.regions,
                      ...course.districts.map((d) => (d.includes(' - ') ? d.split(' - ')[1] : d)),
                    ].join(', ')}
                  </span>
                )}
                {course.address && (
                  <div>
                    <span className="mr-1 font-medium">Manzil: </span>
                    <span className="mt-1 block inline-block rounded-md border border-gray-200 px-2 py-1 text-sm font-medium text-gray-800">
                      {course.address}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="mt-1 flex items-center gap-2.5 border-t border-gray-100 pt-4 sm:col-span-2">
            <Wallet size={16} className="text-gray-800" />
            <span className="font-medium">Narxi:</span>
            <span className="text-base font-semibold text-gray-900">
              {formatPrice(course.price)}
            </span>
          </div>
        </div>

        <div>
          <div
            className={`text-sm leading-relaxed whitespace-pre-line text-gray-600 ${!isDescExpanded ? 'line-clamp-6' : ''}`}
          >
            {course.description}
          </div>

          {course.description.length > 250 && (
            <button
              onClick={() => setIsDescExpanded(!isDescExpanded)}
              className="mt-2 flex items-center gap-1 text-sm font-medium text-gray-900 transition-colors hover:text-gray-800"
            >
              {isDescExpanded ? (
                <>
                  Yashirish <ChevronUp size={14} />
                </>
              ) : (
                <>
                  Ko'proq o'qish <ChevronDown size={14} />
                </>
              )}
            </button>
          )}
        </div>

        <div className="space-y-6 border-t border-gray-100 pt-6">
          <div>
            <h4 className="mb-3 text-xs font-semibold tracking-wider text-gray-800 uppercase">
              {course.author.role === 'CENTER' ? "O'quv markazi" : "Muallif / O'qituvchi"}
            </h4>
            <Link
              href={authorProfileLink}
              className="group -ml-2 inline-flex items-center rounded-xl p-2 transition-colors hover:bg-gray-50"
            >
              {course.author.avatar ? (
                <img
                  src={course.author.avatar}
                  alt={course.author.name}
                  className="h-10 w-10 rounded-full border border-gray-200 object-cover"
                />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-gray-100 text-sm font-bold text-gray-800">
                  {course.author.name.charAt(0)}
                </div>
              )}
              <div className="ml-3">
                <span className="block text-sm font-semibold text-gray-900 transition-colors group-hover:text-gray-600">
                  {course.author.name}
                </span>
                <span className="block text-xs text-gray-800">Profilga o'tish</span>
              </div>
            </Link>
          </div>

          {course.author.role === 'CENTER' && course.mentors.length > 0 && (
            <div className="border-t border-dashed border-gray-800 pt-4">
              <h4 className="mb-3 text-xs font-semibold tracking-wider text-gray-800 uppercase">
                O'qituvchilar (Mentorlar)
              </h4>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {course.mentors.map((mentor) => (
                  <Link
                    key={mentor.id}
                    href={`/teacher/${mentor.id}`}
                    className="group flex items-center rounded-xl border border-transparent p-2 transition-colors hover:border-gray-200 hover:bg-gray-50"
                  >
                    {mentor.avatar ? (
                      <img
                        src={mentor.avatar}
                        alt={mentor.full_name}
                        className="h-8 w-8 shrink-0 rounded-full border border-gray-200 object-cover"
                      />
                    ) : (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-gray-100 text-xs font-bold text-gray-800">
                        {mentor.full_name.charAt(0)}
                      </div>
                    )}
                    <div className="ml-3 overflow-hidden">
                      <span className="block truncate text-sm font-medium text-gray-900 transition-colors group-hover:text-gray-600">
                        {mentor.full_name}
                      </span>
                      {mentor.title && (
                        <span className="block truncate text-[11px] text-gray-800">
                          {mentor.title}
                        </span>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Shikoyat: kartaning eng pastida, nozik matnli havola */}
      <div className="mt-8 flex justify-center border-t border-gray-100 pt-4">
        <button
          onClick={onReport}
          className="flex items-center gap-1.5 text-xs font-medium text-red-600 transition-colors outline-none active:scale-95"
        >
          Kurs haqida shikoyat qilish
        </button>
      </div>
    </div>
  );
};
