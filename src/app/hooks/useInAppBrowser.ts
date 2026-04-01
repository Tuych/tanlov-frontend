'use client';

import { useState, useEffect } from 'react';

export const useInAppBrowser = () => {
  const [isInApp, setIsInApp] = useState(false);
  const [browserName, setBrowserName] = useState<string | null>(null);

  useEffect(() => {
    // Faqat client-side ishlashiga ishonch hosil qilamiz
    if (typeof window === 'undefined') return;

    const userAgent = navigator.userAgent || navigator.vendor;

    // Asosiy In-App brauzerlarni aniqlash uchun Regex
    const rules = [
      { match: /Telegram/i, name: 'Telegram' },
      { match: /Instagram/i, name: 'Instagram' },
      { match: /FBAN|FBAV/i, name: 'Facebook' },
      { match: /Line/i, name: 'Line' },
    ];

    for (const rule of rules) {
      if (rule.match.test(userAgent)) {
        setIsInApp(true);
        setBrowserName(rule.name);
        break;
      }
    }
  }, []);

  return { isInApp, browserName };
};