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

      // 1. Kengaytirilgan In-App ro'yxati (Android va ba'zi aniq IOS ilovalar uchun)
      const inAppRegex = /Telegram|Instagram|FBAN|FBAV|FBIOS|Line|Viber|wv|WebView|AlohaBrowser|TikTok|Snapchat|WhatsApp|YaApp_iOS|KAKAOTALK|Threads/i;

      // 2. iOS ni aniqlash
      const isIos = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      setIsIosDevice(isIos);

      // Agar UA o'zini ochiqchasiga In-App deb tan olsa, darhol true qaytaramiz
      if (inAppRegex.test(ua)) return true;

      // 3. Telegram o'ziga xos ob'ektlarini tekshirish (Telegram in-app uchun 100% ishlaydi)
      const hasTelegramObj = typeof window !== 'undefined' && (
        typeof (window as any).TelegramWebview !== 'undefined' ||
        typeof (window as any).Telegram !== 'undefined'
      );
      if (hasTelegramObj) return true;

      // 4. iOS uchun xavfsiz tekshiruv (Notification hiylasi olib tashlandi)
      if (isIos) {
        const isSafari = /Safari/i.test(ua);
        const hasVersion = /Version\//i.test(ua);
        // Boshqa rasmiy brauzerlar (Chrome, Edge, Firefox, Opera)
        const isKnownOfficialBrowser = /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/i.test(ua);

        if (isKnownOfficialBrowser) {
          return false; // Bu aniq Chrome/Firefox va hk.
        }

        // WKWebView (ko'pchilik in-app brauzerlar) User-Agent'da 'Safari' so'zini saqlamaydi.
        if (!isSafari) {
          return true;
        }

        // Safari so'zi bor, lekin 'Version' so'zi yo'q bo'lsa, bu ham odatda in-app yechimlarga xos.
        if (isSafari && !hasVersion) {
          return true;
        }

        // Agar "Safari" va "Version" bo'lsa, bu yo haqiqiy Safari, yoki SFSafariViewController.
        // SFSafariViewController cookie va seans muammolarini haqiqiy Safari darajasida yaxshi boshqara oladi
        // va uni ajrataman deb xato qilish ehtimoli juda katta. Shu sababli uni asosiy brauzerdek qabul qilamiz.
        return false;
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