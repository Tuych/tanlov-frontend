// src/app/dashboard/center/teachers/add/components/TeacherSearch.tsx

import React from 'react';
import { Search } from 'lucide-react';

interface TeacherSearchProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSearch: (e: React.FormEvent) => void;
  error?: string;
}

export const TeacherSearch = ({ value, onChange, onSearch, error }: TeacherSearchProps) => {
  return (
    <form onSubmit={onSearch} className="relative mb-6">
      <div className="relative flex w-full items-center">
        {/* Chap tomondagi Lupa ikonchasi */}
        <Search className="absolute left-3.5 text-gray-400" size={18} />

        {/* Input maydoni */}
        <input
          type="text"
          value={value}
          onChange={onChange}
          maxLength={50}
          placeholder="Ism yoki email bilan  qidiring..."
          className={`w-full rounded-xl border py-2.5 pr-24 pl-10 text-sm transition-all outline-none ${
            error
              ? 'border-red-300 bg-red-50 text-gray-900 focus:border-red-500 focus:ring-2 focus:ring-red-100'
              : 'border-gray-200 bg-gray-50/30 text-gray-800 hover:bg-white focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50/50'
          }`}
        />

        {/* Qidirish tugmasi - Input ichiga (o'ng tomonga) yopishtirildi */}
        <button
          type="submit"
          className="absolute right-1.5 rounded-lg bg-gray-800 px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-gray-900 focus:ring-2 focus:ring-gray-300 active:scale-95"
        >
          Qidirish
        </button>
      </div>

      {/* Xatolik xabari matni kichraytirilib, input ostiga yaqinlashtirildi */}
      {error && (
        <p className="mt-1.5 ml-1 animate-pulse text-xs font-medium text-red-500">{error}</p>
      )}
    </form>
  );
};
