'use client';

import { useState, useEffect } from 'react';

export const useInAppBrowser = () => {
  const [isInApp, setIsInApp] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // Next.js dagi Hydration muammolarini oldini olish uchun
    setIsClient(true);

    const checkBrowser = () => {
      const ua = navigator.userAgent || navigator.vendor || (window as any).opera || '';

      // 1. Kengaytirilgan Regex (Android WebView, Telegram, Instagram, Facebook va hokazo)
      const inAppRegex = /Telegram|Instagram|FBAN|FBAV|Line|Viber|wv|WebView|AlohaBrowser/i;

      // 2. iOS uchun maxsus tekshiruv (Agar iOS bo'lsa va Safari bo'lmasa -> demak In-App)
      const isIos = /iPhone|iPad|iPod/i.test(ua);
      const isSafari = /Safari/i.test(ua);
      const isIosWebview = isIos && !isSafari;

      // 3. Telegram JS API obyekti mavjudligini tekshirish (UA qasddan yashirilgan holatlar uchun)
      const hasTelegramObj =
        typeof (window as any).TelegramWebview !== 'undefined' ||
        typeof (window as any).Telegram !== 'undefined';

      return inAppRegex.test(ua) || isIosWebview || hasTelegramObj;
    };

    setIsInApp(checkBrowser());
  }, []);

  return { isInApp: isClient ? isInApp : false };
};