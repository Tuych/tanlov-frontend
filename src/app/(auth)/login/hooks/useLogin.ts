import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { authService } from '@/services/authService';
import { isAxiosError } from 'axios';
import { ApiErrorResponse } from '@/types/auth';

export const useLogin = () => {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [criticalError, setCriticalError] = useState<{ title: string; message: string } | null>(
    null
  );

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await authService.loginInitiate({ email });

      router.push(`/login/verify?email=${email}`);
    } catch (err: any) {
      if (isAxiosError(err)) {
        if (err.response) {
          const status = err.response.status;
          const data = err.response.data as ApiErrorResponse;

          if (status === 429) {
            setCriticalError({
              title: 'Limitdan oshib ketdi',
              message:
                "(Spam himoyasi)Juda ko'p urinishlar amalga oshirildi. Iltimos, biroz kutib, qayta urinib ko'ring.",
            });
          } else if (status >= 500) {
            setCriticalError({
              title: 'Server nosozligi',
              message:
                "Serverda vaqtinchalik nosozlik yuz berdi. Dasturchilarimiz buni to'g'irlashmoqda.",
            });
          } else {
            setError(data.detail || 'Kirishda xatolik yuz berdi.');
          }
        } else {
          setCriticalError({
            title: 'Aloqa uzildi',
            message: "Internet bilan aloqa yo'q yoki serverga ulanib bo'lmayapti.",
          });
        }
      } else {
        setCriticalError({
          title: 'Kutilmagan xatolik',
          message: "Tizimda noma'lum xatolik yuz berdi.",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = () => {
    setError(null);
    setCriticalError(null);
    if (email) {
      handleSubmit();
    }
  };

  return { email, setEmail, handleSubmit, loading, error, criticalError, handleRetry };
};
