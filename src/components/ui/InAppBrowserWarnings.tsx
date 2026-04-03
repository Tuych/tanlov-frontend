'use client';

import React, { useState } from 'react';
import { ExternalLink, Copy, CheckCircle2, AlertTriangle } from 'lucide-react';
import { useInAppBrowser } from '@/app/hooks/useInAppBrowser';

export default function InAppBrowserWarning() {
  const { isInApp } = useInAppBrowser();
  const [isCopied, setIsCopied] = useState(false);

  // Agar oddiy brauzerda bo'lsa, bu komponent hech narsa render qilmaydi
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

  // Android foydalanuvchilari uchun to'g'ridan-to'g'ri Chrome dasturini ochib beruvchi maxsus URL
  const getAndroidIntentUrl = () => {
    if (typeof window !== 'undefined') {
      const host = window.location.host;
      const pathname = window.location.pathname;
      return `intent://${host}${pathname}#Intent;scheme=https;package=com.android.chrome;end`;
    }
    return '#';
  };

  return (
    // Z-index eng baland qilingan va pointer-events butun ekranni egallaydi
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gray-900/95 px-4 backdrop-blur-md transition-all">
      <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl animate-in zoom-in-95 duration-300">

        {/* Yuqori xabar qismi */}
        <div className="bg-red-50 p-6 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-600">
            <AlertTriangle size={32} />
          </div>
          <h2 className="mb-2 text-2xl font-bold text-gray-900">
            Cheklangan Brauzer!
          </h2>
          <p className="text-sm leading-relaxed text-gray-600">
            Siz hozir ilova ichki brauzeridasiz. Platformadan to'liq foydalanish va ro'yxatdan o'tishda xatoliklar chiqmasligi uchun saytni <strong>Google Chrome</strong> yoki <strong>Safari</strong> da ochishingiz shart.
          </p>
        </div>

        {/* Amallar (Tugmalar) qismi */}
        <div className="flex flex-col gap-3 p-6 bg-white">
          <a
            href={getAndroidIntentUrl()}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3.5 font-medium text-white shadow-sm transition hover:bg-blue-700 active:scale-95"
          >
            <ExternalLink size={20} />
            Asosiy brauzerda ochish
          </a>

          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-gray-200"></div>
            <span className="mx-4 shrink-0 text-sm text-gray-400">yoki</span>
            <div className="flex-grow border-t border-gray-200"></div>
          </div>

          <button
            onClick={handleCopyLink}
            className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-gray-100 bg-gray-50 px-4 py-3.5 font-medium text-gray-700 transition hover:bg-gray-100 active:scale-95"
          >
            {isCopied ? (
              <>
                <CheckCircle2 size={20} className="text-green-600" />
                <span className="text-green-700">Link nusxalandi!</span>
              </>
            ) : (
              <>
                <Copy size={20} />
                Linkni nusxalash
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}