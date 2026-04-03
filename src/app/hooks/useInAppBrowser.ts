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

      const inAppRegex = /Telegram|Instagram|FBAN|FBAV|Line|Viber|wv|WebView|AlohaBrowser/i;

      const isIos = /iPhone|iPad|iPod/i.test(ua);
      const isSafari = /Safari/i.test(ua);
      const isIosWebview = isIos && !isSafari;

      const hasTelegramObj =
        typeof (window as any).TelegramWebview !== 'undefined' ||
        typeof (window as any).Telegram !== 'undefined';

      // OS turini saqlab qo'yamiz
      setIsIosDevice(isIos);

      return inAppRegex.test(ua) || isIosWebview || hasTelegramObj;
    };

    setIsInApp(checkBrowser());
  }, []);

  return {
    isInApp: isClient ? isInApp : false,
    isIos: isIosDevice
  };
};