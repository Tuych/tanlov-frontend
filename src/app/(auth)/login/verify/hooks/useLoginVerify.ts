// src/app/(auth)/login/verify/hooks/useLoginVerify.ts

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { authService } from '@/services/authService';
import { useAuth } from '@/context/AuthContext';
import { isAxiosError } from 'axios';
import { ApiErrorResponse } from '@/types/auth';

export const useLoginVerify = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();

  const emailParam = searchParams.get('email') || '';
  const [email] = useState(emailParam);
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const [alertError, setAlertError] = useState<{ title: string; message: string } | null>(null);

  useEffect(() => {
    if (!emailParam) {
      router.push('/login');
    }
  }, [emailParam, router]);

  const resetErrors = () => {
    setError(null);
    setAlertError(null);
  };

  const handleRetry = () => {
    resetErrors();
    setOtp('');
  };

  const handleVerify = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setLoading(true);
    resetErrors();

    // 1. Dastlab foydalanuvchining internetini tekshiramiz
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setAlertError({
        title: "Internet aloqasi yo'q",
        message: "Iltimos, internet ulanishingizni tekshirib, qaytadan urinib ko'ring.",
      });
      setLoading(false);
      return;
    }

    try {
      const response = await authService.loginVerify({ email, otp });

      login({
        id: 0,
        email: email,
        full_name: response.full_name,
        role: response.role as any,
      });

      switch (response.role) {
        case 'TEACHER':
          window.location.href = '/dashboard/teacher';
          break;
        case 'CENTER':
          window.location.href = '/dashboard/center';
          break;
        case 'ADMIN':
          window.location.href = '/dashboard/admin';
          break;
        case 'STUDENT':
        default:
          window.location.href = '/dashboard/student';
          break;
      }
    } catch (err: any) {
      if (isAxiosError(err)) {
        if (!err.response) {
          setAlertError({
            title: "Server bilan aloqa yo'q",
            message:
              "Serverga ulanishda xatolik yuz berdi. Iltimos, birozdan so'ng qayta urinib ko'ring.",
          });
        } else if (err.response.status === 429) {
          setAlertError({
            title: "So'rovlar limiti oshdi",
            message:
              "Spam va botlarga qarshi tizim faollashdi. Iltimos, birozdan so'ng qayta urinib ko'ring.",
          });
        } else if (err.response.status >= 500) {
          setAlertError({
            title: 'Serverda nosozlik',
            message:
              "Tizimda vaqtinchalik nosozlik yuz berdi. Dasturchilarimiz buni to'g'rilashmoqda.",
          });
        } else {
          const data = err.response.data as ApiErrorResponse;
          if (data.detail && !data.code) {
            setError(data.detail);
          } else if (data.code === 'process_failed') {
            setError(data.detail || 'Jarayon bekor qilindi.');
            setTimeout(() => router.push('/login'), 3000);
          } else {
            setError("Tasdiqlash kodi noto'g'ri yoxud eskirgan.");
          }
        }
      } else {
        setAlertError({
          title: 'Kutilmagan xatolik',
          message: "Noma'lum xatolik yuz berdi. Iltimos, sahifani yangilab qayta urinib ko'ring.",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return { email, otp, setOtp, loading, error, alertError, handleVerify, handleRetry };
};
