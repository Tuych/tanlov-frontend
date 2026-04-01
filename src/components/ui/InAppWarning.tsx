'use client';

import React, { useState } from 'react';
import { useInAppBrowser } from '@/app/hooks/useInAppBrowser';
import { ExternalLink, Copy, Check, X } from 'lucide-react';

export default function InAppWarning() {
  const { isInApp, browserName } = useInAppBrowser();
  const [copied, setCopied] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  // Agar oddiy brauzerda bo'lsa yoki foydalanuvchi bannerni yopgan bo'lsa, hech narsa ko'rsatmaymiz
  if (!isInApp || !isVisible) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      console.error('Nusxa olishda xatolik:', err);
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] bg-indigo-600 px-4 py-3 text-white shadow-md animate-in slide-in-from-top duration-500">
      <div className="container mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row">

        <div className="flex items-start gap-3">
          <div className="mt-0.5 rounded-full bg-indigo-500 p-1.5">
            <ExternalLink size={18} />
          </div>
          <div className="text-sm md:text-base">
            <p className="font-medium">
              Siz hozir saytni {browserName} ichida ochiq holatda ko'ryapsiz.
            </p>
            <p className="text-indigo-100 mt-1 text-xs md:text-sm">
              Tizimga kirish va kurslarni saqlashda muammo bo'lmasligi uchun, iltimos, yuqoridagi <strong>3 ta nuqtani</strong> bosib <strong>"Brauzerda ochish"</strong>ni tanlang.
            </p>
          </div>
        </div>

        <div className="flex w-full items-center justify-end gap-3 sm:w-auto">
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 rounded-lg bg-indigo-500/50 px-3 py-2 text-sm font-medium transition-colors hover:bg-indigo-500"
          >
            {copied ? <Check size={16} className="text-green-300" /> : <Copy size={16} />}
            {copied ? 'Nusxa olindi' : 'Linkni nusxalash'}
          </button>

          <button
            onClick={() => setIsVisible(false)}
            className="rounded-lg p-2 transition-colors hover:bg-indigo-500"
            aria-label="Yopish"
          >
            <X size={20} />
          </button>
        </div>

      </div>
    </div>
  );
}