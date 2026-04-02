'use client';

import React, { useState } from 'react';
import { X, ExternalLink, Copy, CheckCircle2, AlertTriangle } from 'lucide-react';
import { useInAppBrowser } from '@/app/hooks/useInAppBrowser';

export default function InAppBrowserWarning() {
  const { isInApp, isDismissed, dismissWarning } = useInAppBrowser();
  const [isCopied, setIsCopied] = useState(false);

  // Agar ichki brauzer bo'lmasa yoki yopilgan bo'lsa, hech narsa qaytarmaydi
  if (!isInApp || isDismissed) return null;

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
    <div className="fixed bottom-0 left-0 z-[999] w-full p-4 sm:bottom-4 sm:p-0 transition-all duration-500 animate-in slide-in-from-bottom-10">
      <div className="mx-auto max-w-2xl overflow-hidden rounded-2xl border border-yellow-200 bg-white shadow-2xl">
        {/* Yuqori qism (Sariq chiziq) */}
        <div className="h-1.5 w-full bg-gradient-to-r from-yellow-400 to-orange-500" />

        <div className="relative p-5 sm:p-6">
          <button
            onClick={dismissWarning}
            className="absolute right-4 top-4 text-gray-400 transition hover:text-gray-700"
            aria-label="Yopish"
          >
            <X size={20} />
          </button>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-yellow-100 text-yellow-600">
              <AlertTriangle size={24} />
            </div>

            <div className="flex-1">
              <h3 className="mb-1.5 text-lg font-semibold text-gray-900">
                Telegram brauzeridasiz!
              </h3>
              <p className="mb-4 text-sm leading-relaxed text-gray-600">
                Avtorizatsiya va platformaning barcha imkoniyatlaridan muammosiz foydalanish uchun saytni <strong>Chrome</strong> yoki <strong>Safari</strong> brauzerida ochishni tavsiya qilamiz. (Yuqoridagi 3 nuqtani bosib <i>"Brauzerda ochish"</i>ni tanlang).
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={handleCopyLink}
                  className="flex items-center gap-2 rounded-xl bg-gray-100 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-200 active:scale-95"
                >
                  {isCopied ? (
                    <>
                      <CheckCircle2 size={18} className="text-green-600" />
                      <span className="text-green-700">Nusxalandi!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={18} />
                      Nusxa olish
                    </>
                  )}
                </button>

                {/* Majburiy external link - Androidlarda ishlashi mumkin */}
                <a
                  href={`intent://${window.location.host}${window.location.pathname}#Intent;scheme=https;package=com.android.chrome;end`}
                  className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700 active:scale-95"
                >
                  <ExternalLink size={18} />
                  Chrome'da ochish
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}