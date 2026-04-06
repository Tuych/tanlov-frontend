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

      // 4. iOS uchun chuqurlashtirilgan tekshiruv (Senior Logic)
      if (isIos) {
        const isSafari = /Safari/i.test(ua);
        const hasVersion = /Version\//i.test(ua);

        // Rasmiy qo'shimcha brauzerlar
        const isKnownOfficialBrowser = /CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua);

        // A holat: Oddiy WKWebView (Safar va Version so'zlari yo'q)
        if (!isSafari && !isKnownOfficialBrowser) {
          return true;
        }

        // B holat: Safari bor, lekin Version yo'q (Telegram ba'zan shu formatni ishlatadi)
        if (isSafari && !hasVersion && !isKnownOfficialBrowser) {
          return true;
        }

        // C holat: SFSafariViewController (Yashirin qotil)
        // UA to'liq Safari bilan bir xil. Uni aniqlash uchun Notification API hiylasidan foydalanamiz.
        // iOS 16.4+ dagi haqiqiy Safari Notification API'ni qo'llab-quvvatlaydi, lekin In-App brauzerlarda bu API bloklangan bo'ladi.
        const isProbablySFSafari = isSafari && hasVersion && !isKnownOfficialBrowser;

        if (isProbablySFSafari && typeof window !== 'undefined') {
            const isModernIos = /OS 1[6-9]_\d/i.test(ua) || /OS [2-9]\d_\d/i.test(ua);

            // Agar iOS yangi bo'lsa, va Notification ob'ekti yo'q bo'lsa -> Bu In-App brauzer!
            if (isModernIos && !('Notification' in window)) {
               return true;
            }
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