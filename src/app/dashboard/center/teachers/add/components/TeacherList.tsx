// src/app/dashboard/center/teachers/add/components/TeacherList.tsx

import React from 'react';
import Link from 'next/link';
import { IAvailableTeacher } from '@/types/center';
import { ExternalLink } from 'lucide-react';

interface TeacherListProps {
  teachers: IAvailableTeacher[];
  selectedId: number | null;
  onSelect: (id: number) => void;
  loading: boolean;
}

export const TeacherList = ({ teachers, selectedId, onSelect, loading }: TeacherListProps) => {
  if (loading) {
    return <div className="py-8 text-center text-sm text-gray-500">Yuklanmoqda...</div>;
  }

  if (teachers.length === 0) {
    return (
      <div className="rounded-xl border border-gray-100 bg-gray-50/50 py-8 text-center">
        <p className="text-sm text-gray-500">Mavjud o'qituvchilar topilmadi.</p>
      </div>
    );
  }

  return (
    <div className="custom-scrollbar max-h-[420px] divide-y divide-gray-100 overflow-y-auto rounded-xl border border-gray-200 bg-white shadow-sm">
      {teachers.map((teacher) => (
        <label
          key={teacher.id}
          className={`group flex cursor-pointer items-center px-4 py-2.5 transition-colors ${
            selectedId === teacher.id ? 'bg-indigo-50/60' : 'hover:bg-gray-50'
          }`}
        >
          <input
            type="radio"
            name="teacher_id"
            value={teacher.id}
            checked={selectedId === teacher.id}
            onChange={() => onSelect(teacher.id)}
            className="h-4 w-4 shrink-0 cursor-pointer border-gray-300 text-indigo-600 focus:ring-indigo-500"
          />

          <div className="ml-3 flex flex-1 items-center justify-between gap-4">
            <div className="flex min-w-0 flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-3">
              <p className="truncate text-sm font-medium text-gray-800">
                {teacher.full_name || 'Ism kiritilmagan'}
              </p>
              <p className="truncate text-xs text-gray-600">{teacher.email}</p>
            </div>

            <Link
              href={`/teacher/${teacher.id}`}
              onClick={(e) => e.stopPropagation()}
              className="p-1 text-blue-600 transition-colors hover:text-indigo-600"
              title="Profilni ko'rish"
            >
              <ExternalLink size={16} />
            </Link>
          </div>
        </label>
      ))}
    </div>
  );
};
