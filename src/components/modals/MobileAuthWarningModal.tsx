'use client';

import React, { useState, useEffect } from 'react';
import { X, AlertCircle, Copy, Check } from 'lucide-react';
import { useIsMobile } from '@/app/hooks/useIsMobile';

export default function MobileAuthWarningModal() {
  const isMobile = useIsMobile();
  const [isVisible, setIsVisible] = useState(false);
  const [copied, setCopied] = useState(false);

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

  const handleCopyUrl = async () => {
    try {
      // Joriy turgan sahifa manzilini nusxalash
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);

      // 3 soniyadan keyin "Nusxalandi" yozuvini qayta tiklash
      setTimeout(() => {
        setCopied(false);
      }, 3000);
    } catch (err) {
      console.error('Nusxalashda xatolik yuz berdi:', err);
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-gray-900/60 p-3 backdrop-blur-sm animate-in fade-in duration-200">

      {/* O'ZGARISH: max-h-[85dvh] va flex-col qo'shildi */}
      <div className="relative w-full max-w-sm flex flex-col rounded-2xl bg-white shadow-2xl zoom-in-95 animate-in duration-300 max-h-[85dvh]">

        {/* Qotirilgan Yopish tugmasi */}
        <button
          onClick={handleClose}
          className="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-gray-50 text-gray-500 shadow-sm border border-gray-200 transition-colors hover:bg-gray-100 hover:text-gray-800"
          aria-label="Yopish"
        >
          <X size={18} />
        </button>

        {/* O'ZGARISH: Scroll bo'ladigan hudud */}
        <div className="overflow-y-auto p-4 sm:p-5 custom-scrollbar">

          {/* Sarlavha */}
          <div className="mb-3 flex items-center gap-3 pr-8">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
              <AlertCircle size={20} />
            </div>
            <h3 className="text-[17px] font-semibold text-gray-900">
              Kichik maslahat!
            </h3>
          </div>

          {/* Asosiy muammo */}
          <p className="mb-4 text-[13.5px] leading-relaxed text-slate-800">
            Agar saytimizga <strong>Telegram</strong> yoki <strong>Instagram</strong> orqali kirgan bo'lsangiz, platformadan
            <span className="text-blue-600 font-medium"> Qulay</span> va
            <span className="text-blue-600 font-medium"> Xavfsiz </span> foydalanish, shuningdek
            <span className="text-blue-600 font-medium"> Ro'yxatdan o'tish</span> yoki
            <span className="text-blue-600 font-medium"> Kirish</span> jarayonida xatoliklar bo'lmasligi uchun
            <strong> tanlov.app </strong> ni to'laqonli brauzerda (<strong>Google yoki Safari</strong>)da ochishingizni so'raymiz.
          </p>

          {/* Yechim va Nusxalash tugmasi */}
          <div className="mb-4 rounded-xl bg-blue-50/60 p-3.5 border border-blue-100/50">
            <p className="text-[13.5px] leading-relaxed text-slate-800 mb-3">
            Shunchaki pastdagi tugma orqali sahifa havolasini nusxalab oling. So'ngra bu yerdan chiqib, o'zingizga qulay
            brauzerga(google yoki safariga) kiring va havolani joylang.
            Nusxa olib joylash sizga tushunarsiz bulsa shunchaki  Google yoki Safariga tanlov app deb yozing va tanlov.app saytga kiring.
            Shundan sung hamma narsa ideal ishlashni boshlaydi!
            </p>

            <button
              onClick={handleCopyUrl}
              className={`w-full flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-[14px] font-medium transition-all duration-200 ${
                copied
                  ? 'bg-green-500 text-white shadow-sm'
                  : 'bg-blue-600 text-white shadow-sm hover:bg-blue-700'
              }`}
            >
              {copied ? (
                <>
                  <Check size={18} />
                  Nusxalandi!
                </>
              ) : (
                <>
                  <Copy size={18} />
                  Havolani nusxalash
                </>
              )}
            </button>
          </div>

          {/* Qo'shimcha eslatmalar (ikkita blok bitta ixcham blokga birlashtirildi) */}
          <div className="rounded-xl bg-gray-50 p-3 border border-gray-100 text-center space-y-2">
            <p className="text-[12.5px] font-medium leading-relaxed text-slate-700">
              Agar brauzerga o'tganingizda bu oyna yana ochilsa, shunchaki oynani yopib davom eting. Biz 2 marta ochilish muammosini hal qilyapmiz 😅🛠️
            </p>
            <div className="h-px w-full bg-gray-200"></div>
            <p className="text-[12.5px] font-medium text-slate-700">
              Shundoq ham Google/Safari'da bo'lsangiz, yopish tugmasini bosing.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}