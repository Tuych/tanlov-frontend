'use client';

import { useState, useEffect } from 'react';

export const useInAppBrowser = () => {
  const [isInApp, setIsInApp] = useState(false);
  const [isIosDevice, setIsIosDevice] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);

    const checkBrowser = () => {
      const ua = navigator.userAgent || navigator.vendor || (window as any).opera || '';

      // 1. Kengaytirilgan In-App ro'yxati
      const inAppRegex = /Telegram|Instagram|FBAN|FBAV|FBIOS|Line|Viber|wv|WebView|AlohaBrowser|TikTok|Snapchat|WhatsApp|YaApp_iOS|KAKAOTALK|Threads/i;

      // 2. iOS ni aniqlash
      const isIos = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      setIsIosDevice(isIos);

      // Agar UA o'zini ochiqchasiga In-App deb tan olsa, darhol true qaytaramiz
      if (inAppRegex.test(ua)) return true;

      // 3. Telegram o'ziga xos ob'ektlarini tekshirish
      const hasTelegramObj = typeof window !== 'undefined' && (
        typeof (window as any).TelegramWebview !== 'undefined' ||
        typeof (window as any).Telegram !== 'undefined'
      );

      if (hasTelegramObj) return true;

      // 4. iOS uchun xavfsiz va aniq tekshiruv
      if (isIos) {
        const isSafari = /Safari/i.test(ua);
        const hasVersion = /Version\//i.test(ua);

        // Rasmiy brauzerlar (Chrome, Firefox, Edge, Opera iOS dagi)
        const isKnownOfficialBrowser = /CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua);

        // A holat: Oddiy WKWebView (Safari so'zi umuman yo'q - iOS Telegram va boshqa ko'plab ilovalar shuni ishlatadi)
        if (!isSafari && !isKnownOfficialBrowser) {
          return true;
        }

        // B holat: Safari so'zi bor, lekin Version yo'q
        if (isSafari && !hasVersion && !isKnownOfficialBrowser) {
          return true;
        }
      }

      return false;
    };

    setIsInApp(checkBrowser());
  }, []);

  return {
    isInApp: isClient ? isInApp : false,
    isIos: isIosDevice
  };
};