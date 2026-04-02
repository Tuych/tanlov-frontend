'use client';

import { useState, useEffect } from 'react';

export const useInAppBrowser = () => {
  const [isInApp, setIsInApp] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);

    // Foydalanuvchi oldin yopib qo'ygan bo'lsa, qayta ko'rsatmaymiz
    if (sessionStorage.getItem('inAppWarningDismissed') === 'true') {
      setIsDismissed(true);
      return;
    }

    const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;

    // KATTA-KICHIK harflarga farqsiz Regex tekshiruvi (Muammoni hal qiluvchi qism):
    const inAppRegex = /Telegram|FBAV|FBAN|Instagram|Line|Viber/i;

    if (inAppRegex.test(userAgent)) {
      setIsInApp(true);
    }
  }, []);

  const dismissWarning = () => {
    sessionStorage.setItem('inAppWarningDismissed', 'true');
    setIsDismissed(true);
  };

  return { isInApp: isClient ? isInApp : false, isDismissed, dismissWarning };
};