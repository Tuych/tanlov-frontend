'use client';

import React, { useState, useEffect } from 'react';
import { useInAppBrowser } from '@/app/hooks/useInAppBrowser'; // Yoki sizdagi to'g'ri manzil
import { ExternalLink, Copy, Check, X } from 'lucide-react';

export default function InAppModal() {
  const { isInApp, browserName } = useInAppBrowser();
  const [copied, setCopied] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  // Next.js SSR da xatolik bermasligi va faqat brauzerda ishlashi uchun
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      console.error('Nusxa olishda xatolik:', err);
    }
  };

  // 1. Agar komponent hali brauzerda yuklanmagan bo'lsa, hech narsa ko'rsatmaymiz
  if (!mounted) return null;

  // 2. Agar in-app brauzer bo'lmasa yoki foydalanuvchi yopgan bo'lsa, yashiramiz
  if (!isInApp || !isVisible) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-gray-900/60 p-4 backdrop-blur-sm transition-all">
      {/* Modal oynasi */}
      <div className="relative w-full max-w-md animate-in zoom-in-95 duration-300 rounded-2xl bg-white p-6 shadow-2xl">

        {/* Yopish tugmasi */}
        <button
          onClick={() => setIsVisible(false)}
          className="absolute right-4 top-4 rounded-full p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
          aria-label="Yopish"
        >
          <X size={20} />
        </button>

        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
          <ExternalLink size={24} />
        </div>

        <h3 className="mb-2 text-xl font-bold text-gray-900">
          Ilovadan tashqarida oching
        </h3>

        <p className="mb-6 text-sm text-gray-600 leading-relaxed">
          Siz hozir saytni <strong>{browserName || 'ichki brauzer'}</strong> ichida ko'ryapsiz.
          Tizimga kirish va hisobingizdan to'liq foydalanish uchun yuqoridagi <strong>3 ta nuqtani</strong> bosib, saytni asosiy brauzerda (Chrome, Safari) oching.
        </p>

        <div className="flex flex-col gap-3">
          <button
            onClick={handleCopy}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}
            {copied ? 'Link nusxalandi!' : 'Sayt linkini nusxalash'}
          </button>

          <button
            onClick={() => setIsVisible(false)}
            className="w-full rounded-xl px-4 py-3 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100"
          >
            Tushundim, davom etish
          </button>
        </div>
      </div>
    </div>
  );
}