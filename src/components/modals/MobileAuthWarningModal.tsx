'use client';

import React, { useState, useEffect } from 'react';
import { X, AlertCircle } from 'lucide-react';
import { useIsMobile } from '@/app/hooks/useIsMobile';

export default function MobileAuthWarningModal() {
  const isMobile = useIsMobile();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const storageKey = 'mobileAuthWarningDismissed';
    const isDismissed = sessionStorage.getItem(storageKey);

    if (isMobile && !isDismissed) {
      setIsVisible(true);
    }
  }, [isMobile]);

  const handleClose = () => {
    sessionStorage.setItem('mobileAuthWarningDismissed', 'true');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-gray-900/60 p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-[340px] rounded-3xl bg-white p-5 shadow-2xl zoom-in-95 animate-in duration-300">

        {/* Yopish tugmasi */}
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 rounded-full p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
          aria-label="Yopish"
        >
          <X size={22} />
        </button>

        {/* Sarlavha */}
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
            <AlertCircle size={24} />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">
            Kichik maslahat!
          </h3>
        </div>

        {/* Asosiy muammo va yechim */}
        <p className="mb-4 text-sm leading-relaxed text-gray-600">
          Agar saytga <strong>Telegram</strong> yoki <strong>Instagram</strong> orqali kirgan bo'lsangiz,
          Platforma
          <span className="text-blue-600 font-medium"> Qulay </span> va
          <span className="text-blue-600 font-medium"> Aniq </span> ishlashi uchun
          <strong> tanlov.app </strong> ga <strong> Google</strong> yoki <strong>Safari </strong>
          orqali kiring.
          Shunda hamma narsa <span className="text-blue-600 font-medium"> ideal </span> ishlashni boshlaydi!
        </p>

        {/* Yo'riqnoma */}
        <div className="mb-4 rounded-2xl bg-blue-50/60 p-4 border border-blue-100/50">
          <p className="text-[13.5px] text-left leading-relaxed text-gray-800">
            Shunchaki bu joydan chiqib keting. <strong>Google</strong> ga kirib <strong>tanlov app</strong> deb qidiring va <strong>https://tanlov.app</strong> saytiga kiring.
          </p>
        </div>

        {/* Qo'shimcha eslatma */}
        <p className="mt-2 text-center text-[12.5px] font-medium text-gray-600">
          Google yoki Safari orqali kirganingizda ham oyna qayta ochilsa, shunchaki yoping.
        </p>

      </div>
    </div>
  );
}