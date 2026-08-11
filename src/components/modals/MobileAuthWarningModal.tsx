'use client';

import React, { useState, useEffect } from 'react';
import { X, TriangleAlert, Chrome } from 'lucide-react';
import { useIsMobile } from '@/app/hooks/useIsMobile';

// Modal har bir tashrifda bir marta ko'rinadi — sessionStorage'da saqlanadi.
// Foydalanuvchi sayt ichida yurganda qayta chiqmaydi, lekin saytdan butunlay
// chiqib (tabni yopib) qaytib kelganda yana ko'rsatiladi.
const STORAGE_KEY = 'mobileAuthWarningDismissed_v1';

type Props = {
  // 'login' -> "Kirish", 'register' -> "Ro'yxatdan o'tish"
  context?: 'login' | 'register';
};

export default function MobileAuthWarningModal({ context = 'register' }: Props) {
  const isMobile = useIsMobile();
  const [isVisible, setIsVisible] = useState(false);

  // Sahifaga qarab matnni moslashtiramiz.
  const actionTitle = context === 'login' ? 'Kirishda' : "Ro'yxatdan o'tishda";
  const actionLower = context === 'login' ? 'kirishda' : "ro'yxatdan o'tishda";

  useEffect(() => {
    // Faqat mobil qurilmalarda va har tashrifda bir marta ko'rsatamiz.
    if (!isMobile) return;

    const isDismissed =
      typeof window !== 'undefined' && sessionStorage.getItem(STORAGE_KEY);

    if (!isDismissed) {
      setIsVisible(true);
    }
  }, [isMobile]);

  const handleClose = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, 'true');
    } catch {
      // sessionStorage mavjud bo'lmasa ham modal yopilaveradi.
    }
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-gray-900/70 p-4 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mobile-auth-warning-title"
    >
      <div className="relative w-full max-w-[360px] overflow-hidden rounded-3xl bg-white p-5 shadow-2xl zoom-in-95 animate-in duration-300">
        {/* Yopish tugmasi */}
        <button
          onClick={handleClose}
          className="absolute right-3.5 top-3.5 z-10 rounded-full p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
          aria-label="Yopish"
        >
          <X size={20} />
        </button>

        {/* Sarlavha — oddiy qora matn */}
        <h3
          id="mobile-auth-warning-title"
          className="mb-4 pr-6 text-lg font-bold text-gray-900 text-center"
        >
          {actionTitle} muammo bo'lmasligi uchun
        </h3>

        {/* Muammo — Instagram / Telegram */}
        <div className="flex items-start gap-3 rounded-2xl border border-amber-100 bg-amber-50/70 p-3.5">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-600">
            <TriangleAlert size={18} />
          </div>
          <p className="text-[13px] leading-relaxed text-gray-700">
            Agar saytga <strong>Instagram</strong> yoki <strong>Telegram</strong> ichidagi
            havola orqali kirgan bo'lsangiz, ularning ichki brauzeri sabab
            {' '}{actionLower} muammo bo'lishi mumkin.
          </p>
        </div>

        {/* Yechim — aniq yo'riqnoma */}
        <div className="mt-3 flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 p-3.5">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
            <Chrome size={18} />
          </div>
          <p className="text-[13px] leading-relaxed text-gray-700">
            Agar {actionLower} muammo bo'lsa
            <strong> Google</strong> yoki <strong>Safari</strong> ga kiring va{' '}
            <strong>tanlov.app</strong> deb qidiring, so'ng{' '}
            <span className="font-semibold">https://tanlov.app</span>{' '}
            saytiga o'ting. Shunda hamma narsa <strong> ideal </strong> ishlashni boshlaydi.
          </p>
        </div>

        {/* Allaqachon to'g'ri brauzerda bo'lsa */}
        <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[12.5px] text-gray-700">
          Allaqachon Chrome yoki Safari orqali saytga kirgan bo'lsangiz Oynani yoping va davom eting.
        </p>

        {/* Tugma */}
        <button
          onClick={handleClose}
          className="mt-4 w-full rounded-xl bg-gray-900 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-gray-800 hover:shadow-lg active:scale-[0.99]"
        >
          Tushunarli, davom etish
        </button>
      </div>
    </div>
  );
}
