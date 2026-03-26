import React from 'react';
import Image from 'next/image';
import { getFullImageUrl } from '@/utils/url';
import Link from 'next/link';
import { User, Trash2 } from 'lucide-react';
import { ICenterTeacher } from '@/types/center';

interface TeacherListProps {
  teachers: ICenterTeacher[] | any[];
  onDeleteClick: (id: number) => void;
}

export default function TeacherList({ teachers, onDeleteClick }: TeacherListProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2">
      {teachers.map((teacher) => (
        <Link
          href={`/teacher/${teacher.id}`}
          key={teacher.id}
          className="group relative block rounded-2xl border border-gray-300 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          <div className="flex items-start gap-4">
            {/* Avatar */}
            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-indigo-50 text-indigo-600 shadow-inner transition-colors duration-300">
              {teacher.avatar ? (
                <Image
                  src={getFullImageUrl(teacher.avatar)}
                  alt={teacher.full_name}
                  fill
                  unoptimized={true} // Backenddan kelgan sifatni buzmaslik uchun
                  className="object-cover"
                />
              ) : (
                <User size={32} />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between">
                {/* Ism-familiya */}
                <h3 className="truncate pr-8 text-lg font-bold text-gray-900 transition-colors">
                  {teacher.full_name}
                </h3>

                {/* O'chirish tugmasi */}
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onDeleteClick(teacher.id);
                  }}
                  className="absolute top-5 right-5 z-10 rounded-xl p-2 text-red-500 transition-all duration-200 hover:bg-red-50 hover:text-red-500"
                  title="Markazdan o'chirish"
                >
                  <Trash2 size={20} />
                </button>
              </div>

              {/* Mutaxassisligi / Fani */}
              <div className="mt-2 flex items-start gap-2">
                <span className="text-sm leading-snug tracking-tighter text-gray-800">
                  {teacher.subject || teacher.title || 'Mutaxassislik kiritilmagan'}
                </span>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
