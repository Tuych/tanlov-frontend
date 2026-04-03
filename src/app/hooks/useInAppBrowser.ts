'use client';

import { useState, useEffect } from 'react';

export const useInAppBrowser = () => {
  const [isInApp, setIsInApp] = useState(false);

  useEffect(() => {
    const checkInAppBrowser = () => {
      const ua = navigator.userAgent || navigator.vendor || (window as any).opera;

      // Kengaytirilgan va aniq ishlaydigan Regex qoidalari
      const rules = [
        'WebView', // Umumiy Android WebView
        '(iPhone|iPod|iPad)(?!.*Safari\/)', // iOS da Safari bo'lmagan barcha holatlar
        'Android.*(wv|\.0\.0\.0)', // Android dagi yashirin WebViewlar
        'Telegram',
        'Instagram',
        'FBAN', // Facebook App Native
        'FBAV', // Facebook App Video/View
        'Viber',
        'Line'
      ];

      const regex = new RegExp(`(${rules.join('|')})`, 'ig');
      return Boolean(ua.match(regex));
    };

    setIsInApp(checkInAppBrowser());
  }, []);

  return { isInApp };
};