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

    // Eng keng tarqalgan ichki brauzerlar ro'yxati (Telegram asosiysi)
    const inAppAgents = [
      'Telegram',
      'FBAV', // Facebook
      'FBAN',
      'Instagram',
      'Line',
      'Viber'
    ];

    const isMatch = inAppAgents.some((agent) => userAgent.includes(agent));
    setIsInApp(isMatch);
  }, []);

  const dismissWarning = () => {
    sessionStorage.setItem('inAppWarningDismissed', 'true');
    setIsDismissed(true);
  };

  // isClient orqali Next.js dagi Hydration muammosining oldini olamiz
  return { isInApp: isClient ? isInApp : false, isDismissed, dismissWarning };
};