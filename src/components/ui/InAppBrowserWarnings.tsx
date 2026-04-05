'use client';

import React, { useState } from 'react';
import { Copy, CheckCircle2, Compass, MoreVertical, Share, ExternalLink } from 'lucide-react';
import { useInAppBrowser } from '@/app/hooks/useInAppBrowser';

export default function InAppBrowserWarning() {
  const { isInApp, isIos } = useInAppBrowser();
  const [isCopied, setIsCopied] = useState(false);

  if (!isInApp) return null;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 3000);
    } catch (err) {
      console.error('Nusxalashda xatolik:', err);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gray-900/90 px-4 backdrop-blur-sm transition-all">
      <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl animate-in zoom-in-95 duration-300">

        {/* Do'stona kirish qismi */}
        <div className="bg-blue-50 p-6 text-center">
          <h2 className="mb-2 text-xl font-bold text-gray-900 sm:text-2xl">
            Asosiy brauzerga o'tamizmi?
          </h2>
          <p className="text-sm leading-relaxed text-gray-600">
            Platformamizdan xavfsiz foydalanish va ro'yxatdan o'tishda xatoliklar bo'lmasligi uchun saytni to'laqonli brauzerda ochishingizni so'raymiz.
          </p>
        </div>

        {/* Dinamik yo'riqnoma qismi */}
        <div className="flex flex-col gap-4 p-6 bg-white">

          <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-4">
            <h3 className="mb-3 flex items-center justify-center gap-2 text-sm font-semibold text-blue-900">
              Qanday qilib o'tish mumkin?
            </h3>

            {/* ANDROID VA IOS UCHUN ALOHIDA MATN */}
            {isIos ? (
              <div className="text-center text-sm leading-relaxed text-blue-800">
                Ekranning <strong>pastki o'ng burchagidagi</strong> Safari (Kompas) belgisini bosing yoki yuqoridagi ulashish
                <span className="mx-1 inline-flex items-center justify-center rounded bg-blue-200/50 p-1">
                  <Share size={14} className="text-blue-900" />
                </span>
                tugmasini bosib, <strong>"Safari'da ochish"</strong> ni tanlang.
              </div>
            ) : (
              <div className="text-center text-sm leading-relaxed text-blue-800">
                Ekranning <strong>yuqori o'ng burchagidagi</strong> 3 ta nuqtani
                <span className="mx-1 inline-flex items-center justify-center rounded bg-blue-200/50 p-1">
                  <MoreVertical size={14} className="text-blue-900" />
                </span>
                bosing va menyudan <strong>"Brauzerda ochish", (Chrome ilovasida ochish)</strong> yoki
                <span className="mx-1 inline-flex items-center gap-1 whitespace-nowrap font-semibold">
                    <ExternalLink size={16} className="text-blue-900"/> ...orqali ochish
                </span> qatorini tanlang.
              </div>
            )}
          </div>

          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-gray-100"></div>
            <span className="mx-4 shrink-0 text-[10px] font-medium uppercase tracking-wider text-gray-400">
              Yoki Havolani nusxalab brawzerda oching
            </span>
            <div className="flex-grow border-t border-gray-100"></div>
          </div>

          <button
            onClick={handleCopyLink}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gray-100 px-4 py-3.5 font-medium text-gray-700 transition hover:bg-gray-200 active:scale-95"
          >
            {isCopied ? (
              <>
                <CheckCircle2 size={20} className="text-green-600" />
                <span className="text-green-700">Link nusxalandi! Endi brauzerga o'ting</span>
              </>
            ) : (
              <>
                <Copy size={20} />
                Havoladan nusxa olish
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}