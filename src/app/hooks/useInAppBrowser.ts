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

      // 1. Kengaytirilgan In-App ro'yxati (Telegram, Instagram, Facebook, TikTok, va h.k.)
      const inAppRegex = /Telegram|Instagram|FBAN|FBAV|FBIOS|Line|Viber|wv|WebView|AlohaBrowser|TikTok|Snapchat|WhatsApp|YaApp_iOS/i;

      // 2. iOS qurilmalarini aniqlash (iPad Desktop rejimini ham o'z ichiga oladi)
      const isIos = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      setIsIosDevice(isIos);

      // 3. Rasmiy brauzer signaturlari
      const isSafari = /Safari/i.test(ua);
      const hasVersion = /Version\//i.test(ua); // Haqiqiy Safari doim Version/X.X qatoriga ega bo'ladi

      const isChromeIos = /CriOS/i.test(ua);
      const isFirefoxIos = /FxiOS/i.test(ua);
      const isEdgeIos = /EdgiOS/i.test(ua);
      const isOperaIos = /OPiOS/i.test(ua);

      // Bular foydalanuvchi o'rnatgan rasmiy to'laqonli brauzerlar
      const isKnownOfficialBrowser = isChromeIos || isFirefoxIos || isEdgeIos || isOperaIos;

      // 4. iOS uchun maxsus Mantiq
      let isIosWebview = false;

      if (isIos) {
        if (!isSafari && !isKnownOfficialBrowser) {
          // Holat 1: Safari so'zi umuman yo'q (Odatda sof WKWebView shunday bo'ladi)
          isIosWebview = true;
        } else if (isSafari && !hasVersion && !isKnownOfficialBrowser) {
          // Holat 2: Safari so'zi bor, lekin Version qatori yo'q (Telegram, Instagram SFSafariViewController shunday yashirinadi)
          isIosWebview = true;
        }
      }

      // 5. Telegram Web App ob'ektlari uchun maxsus tekshiruv
      const hasTelegramObj = typeof window !== 'undefined' && (
        typeof (window as any).TelegramWebview !== 'undefined' ||
        typeof (window as any).Telegram !== 'undefined'
      );

      // Yakuniy xulosa
      return inAppRegex.test(ua) || isIosWebview || hasTelegramObj;
    };

    setIsInApp(checkBrowser());
  }, []);

  return {
    isInApp: isClient ? isInApp : false,
    isIos: isIosDevice
  };
};