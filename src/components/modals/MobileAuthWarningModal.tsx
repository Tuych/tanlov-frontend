'use client';

import React, { useState, useEffect } from 'react';
import { X, AlertCircle, Compass, MoreHorizontal, ExternalLink, MoreVertical } from 'lucide-react';

export default function MobileAuthWarningModal() {
  const [isVisible, setIsVisible] = useState(false);
  const [isIos, setIsIos] = useState(false);

  useEffect(() => {
    const userAgent = typeof window !== 'undefined' ? navigator.userAgent : '';
    const iosCheck = /iPhone|iPad|iPod/i.test(userAgent);
    setIsIos(iosCheck);

    // 1. IN-APP BRAUZERNI ANIQLASH (Eng asosiy qism)
    const checkIsInAppBrowser = () => {
      // Android WebView va mashhur dasturlarning (Instagram, Facebook, TikTok) kalit so'zlari
      const inAppKeywords = /Instagram|FBAV|FBAN|Line|MicroMessenger|Telegram|Snapchat|TikTok|wv/i;
      let isInApp = inAppKeywords.test(userAgent);

      // iOS uchun maxsus qo'shimcha tekshiruv (iOS Telegram ba'zan o'zini yashiradi)
      if (iosCheck) {
        // Haqiqiy Safari, Chrome yoki Firefox o'zini UA (User-Agent) da aniq yozadi
        const isNativeBrowser = /Safari|CriOS|FxiOS|EdgiOS|OPiOS/i.test(userAgent);

        // Agar iOS bo'lsa-yu, lekin Safari yoki Chrome bo'lmasa, demak u 100% ichki brauzer (WebView)
        if (!isNativeBrowser) {
          isInApp = true;
        }
      }

      return isInApp;
    };

    const isInsideApp = checkIsInAppBrowser();

    // 2. Xotirani tekshirish
    const storageKey = 'mobileAuthWarningDismissed';
    const isDismissed = sessionStorage.getItem(storageKey);

    // Diqqat: Endi faqat isInsideApp (Telegram/Instagram) bo'lsagina modal chiqadi!
    if (isInsideApp && !isDismissed) {
      setIsVisible(true);
    }
  }, []);

  const handleClose = () => {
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
          <span className="text-blue-600"> Xavfsiz </span> foydalanish,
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

        {/* Qo'shimcha eslatma */}
        <p className="mt-4 text-center text-[13px] font-medium text-gray-800">
          Ushbu oyna Chrome yoki Safari brauzerlarida ko'rinmaydi.
        </p>

      </div>
    </div>
  );
}