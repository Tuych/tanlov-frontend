'use client';

import React, { useState, useEffect } from 'react';
import { X, AlertCircle, Compass, MoreHorizontal, ExternalLink, MoreVertical, Smile } from 'lucide-react';
import { useIsMobile } from '@/app/hooks/useIsMobile';

export default function MobileAuthWarningModal() {
  const isMobile = useIsMobile();
  const [isVisible, setIsVisible] = useState(false);
  const [isIos, setIsIos] = useState(false);

  useEffect(() => {
    // 1. iOS qurilmani aniqlash (iPhone, iPad, iPod)
    const userAgent = typeof window !== 'undefined' ? navigator.userAgent : '';
    setIsIos(/iPhone|iPad|iPod/i.test(userAgent));

    // 2. Barcha sahifalar uchun bitta umumiy xotira kaliti
    const storageKey = 'mobileAuthWarningDismissed';
    const isDismissed = sessionStorage.getItem(storageKey);

    // Agar foydalanuvchi mobil qurilmada bo'lsa va modal umuman yopilmagan bo'lsa
    if (isMobile && !isDismissed) {
      setIsVisible(true);
    }
  }, [isMobile]);

  const handleClose = () => {
    // Yopilganda tizim xotirasiga yozib qo'yamiz, shunda boshqa sahifaga o'tganda ham chiqmaydi
    const storageKey = 'mobileAuthWarningDismissed';
    sessionStorage.setItem(storageKey, 'true');
    setIsVisible(false);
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

        {/* Asosiy muammo va yechim */}
        <p className="mb-4 text-sm leading-relaxed text-gray-600">
          Agar saytimizga <strong>Telegram</strong> yoki <strong>Instagram</strong> orqali kirgan bo'lsangiz,
          Platformamizdan
          <span className="text-blue-600"> Qulay</span> va
          <span className="text-blue-600">Xavfsiz </span> foydalanish,
          <span className="text-blue-600"> Ro'yxatdan o'tish</span> yoki
          <span className="text-blue-600"> Kirish</span> da xatoliklar bo'lmasligi uchun saytni to'laqonli
          brauzer (<strong>Google, Safari</strong>) da ochishingizni so'raymiz.
        </p>

        {/* OS bo'yicha dinamik yo'riqnoma */}
        <div className="mb-6 rounded-2xl bg-blue-50/60 p-4 border border-blue-100/50">
          {isIos ? (
            <p className="text-sm leading-relaxed text-gray-700">
              Buning uchun ekranning o'ng burchagidagi
              <Compass size={16} className="inline text-blue-600 mx-1 mb-0.5" />
              belgini yoki yuqoridagi
              <span className="mx-1.5 inline-flex items-center justify-center rounded-md bg-white p-1 shadow-sm border border-gray-200">
                <MoreHorizontal size={14} className="text-blue-600" />
              </span>
              tugmani bosib, <strong>"Safari'da ochish"</strong> ni tanlang.
            </p>
          ) : (
            <p className="text-sm leading-relaxed text-gray-700">
              Buning uchun ekranning yuqori o'ng burchagidagi
              <span className="mx-1.5 inline-flex items-center justify-center rounded-md bg-white p-1 shadow-sm border border-gray-200">
                <MoreVertical size={14} className="text-blue-600" />
              </span>
              tugmani bosib, menyudan <strong>"Brauzerda ochish"</strong> yoki
                <span className="mx-1 inline-flex items-center gap-1 whitespace-nowrap font-semibold">
                    <ExternalLink size={16} className="text-blue-900"/> ...orqali ochish
                </span> qatorini tanlang.
            </p>
          )}
        </div>

        {/* Samimiy uzr so'rash qismi (Inline smaylik bilan) */}
        <div className="mt-2 rounded-xl bg-gray-50 p-3 text-center border border-gray-100">
          <p className="text-[13px] font-medium leading-relaxed text-gray-600">
            Agar asosiy brauzerga o'tganingizda bu oyna yana ochilsa, shunchaki oynani yopib davom eting. Biz 2 marta ochilish muammosini hali to'liq hal qila olmadik <Smile size={16} className="inline-block align-text-bottom text-yellow-500 ml-0.5" />
          </p>
        </div>

        {/* Qo'shimcha eslatma */}
        <p className="mt-4 text-center text-[13px] font-medium text-gray-800">
          Agar shundoq ham Google yoki Safari'da bo'lsangiz, shunchaki oynani yoping.
        </p>

      </div>
    </div>
  );
}