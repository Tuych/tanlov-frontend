'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';

export const useContactActions = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (text: string, id: string) => {
    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      toast.success('Nusxa olindi!');

      // 2 soniyadan so'ng 'Check' ikonkasini 'Copy' ga qaytarish
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      toast.error('Nusxa olishda xatolik yuz berdi');
    }
  };

  return { copiedId, handleCopy };
};
