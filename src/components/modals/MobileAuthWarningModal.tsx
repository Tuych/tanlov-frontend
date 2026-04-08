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
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-gray-900/60 p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl zoom-in-95 animate-in duration-300">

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

        {/* Asosiy muammo */}
        <p className="mb-4 text-sm leading-relaxed text-slate-800">
          Agar saytimizga <strong>Telegram</strong> yoki <strong>Instagram</strong> orqali kirgan bo'lsangiz, platformadan
          <span className="text-blue-600 font-medium"> Qulay</span> va
          <span className="text-blue-600 font-medium"> Xavfsiz </span> foydalanish, shuningdek
          <span className="text-blue-600 font-medium"> Ro'yxatdan o'tish</span> yoki
          <span className="text-blue-600 font-medium"> Kirish</span> jarayonida xatoliklar bo'lmasligi uchun
           <strong> tanlov.app </strong> ni to'laqonli
          brauzerda (<strong>Google yoki Safari</strong>)da ochishingizni so'raymiz.
        </p>

        {/* Yechim va Nusxalash tugmasi */}
        <div className="mb-6 rounded-2xl bg-blue-50/60 p-4 border border-blue-100/50 text-center">
          <p className="text-[14px] leading-relaxed text-slate-800 mb-4 text-left">
            Shunchaki pastdagi tugma orqali sahifa havolasini nusxalab oling. So'ngra bu yerdan chiqib, o'zingizga qulay
            brauzerga(google yoki safariga) kiring va havolani joylang.
            Nusxa olib joylash sizga tushunarsiz bulsa shunchaki  Google yoki Safariga tanlov app deb yozing va tanlov.app saytga kiring.
            Shundan sung hamma narsa ideal ishlashni boshlaydi!
          </p>

          <button
            onClick={handleCopyUrl}
            className={`w-full flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
              copied
                ? 'bg-green-500 text-white shadow-md'
                : 'bg-blue-600 text-white shadow-md hover:bg-blue-700 hover:shadow-lg'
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

        {/* Samimiy uzr so'rash qismi (Inline smaylik bilan) */}
        <div className="mt-2 rounded-xl p-3 text-center border border-gray-100">
          <p className="text-[13px] font-medium leading-relaxed text-slate-800">
            Agar asosiy brauzerga o'tganingizda bu oyna yana ochilsa, shunchaki oynani yopib davom eting.
            Biz ikki marta ochilish muammosini hali to'liq hal qila olmadik 😅🛠️
          </p>
        </div>

        {/* Qo'shimcha eslatma */}
        <p className="mt-4 text-center text-[13px] font-medium text-slate-800">
          Agar shundoq ham Chrome yoki Safari'da bo'lsangiz, shunchaki oynani yoping.
        </p>

      </div>
    </div>
  );
}