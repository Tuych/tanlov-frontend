'use client';

import { useState, useEffect } from 'react';

export const useInAppBrowser = () => {
  const [isInApp, setIsInApp] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);

    // VAQTINCHALIK TEST UCHUN MAJBURAN TRUE QILAMIZ:
    setIsInApp(true);

    // Asl logikani hozircha izohga olib turamiz
    // const ua = navigator.userAgent ...
  }, []);

  return { isInApp: isClient ? isInApp : false };
};