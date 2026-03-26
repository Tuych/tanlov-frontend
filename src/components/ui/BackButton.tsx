'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

interface BackButtonProps {
  fallbackUrl?: string;
  label?: string;
}

export const BackButton: React.FC<BackButtonProps> = ({ fallbackUrl = '/', label }) => {
  const router = useRouter();

  const handleBack = () => {
    // Brauzer tarixi kamida 2 tadan ko'p bo'lsa (ya'ni haqiqatan ham oldingi sahifa bo'lsa)
    if (window.history.length > 2) {
      router.back();
    } else {
      // Aks holda zaxira manzilga (fallbackUrl) o'tkazib yuboramiz
      router.push(fallbackUrl);
    }
  };

  return (
    <button
      onClick={handleBack}
      className="group flex w-fit items-center gap-2 rounded-lg px-1 py-2 text-gray-500 transition-colors hover:text-gray-900 active:scale-95"
      aria-label="Orqaga qaytish"
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm transition-all group-hover:border-gray-300 group-hover:bg-gray-50">
        <ArrowLeft size={18} />
      </div>
      {label && <span className="text-sm font-semibold">{label}</span>}
    </button>
  );
};
