'use client';

import { useState, useEffect } from 'react';

export const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const userAgent = typeof window !== 'undefined' ? navigator.userAgent : '';

      // Faqat qurilma turiga qarab tekshiramiz (Desktopda oyna qisqarsa ham bu false bo'ladi)
      const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);

      // Touch screen bor-yo'qligini qo'shimcha tekshirish (iMac/Macbook'larni farqlash uchun yaxshi usul)
      const isTouchScreen = typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0);

      return isMobileUA && isTouchScreen;
    };

    setIsMobile(checkMobile());

    // Resize event kerak emas, chunki foydalanuvchi ish jarayonida telefonni kompyuterga aylantirib qolmaydi :)
  }, []);

  return isMobile;
};