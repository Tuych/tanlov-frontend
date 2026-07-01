import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { authService } from '@/services/authService';
import { useAuth } from '@/context/AuthContext';
import { isAxiosError } from 'axios';
import { ApiErrorResponse } from '@/types/auth';

export const useVerify = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();

  const emailParam = searchParams.get('email') || '';
  const fromPage = searchParams.get('from') || 'student';

  const [email] = useState(emailParam);
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [globalError, setGlobalError] = useState<{ title: string; message: string } | null>(null);

  useEffect(() => {
    if (!emailParam) {
      if (fromPage === 'teacher') router.push('/register/teacher');
      else if (fromPage === 'center') router.push('/register/center');
      else router.push('/register/student');
    }
  }, [emailParam, fromPage, router]);
  const handleRetry = () => {
    setGlobalError(null);
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await authService.verifyOtp({ email, otp });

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
        case 'STUDENT':
          window.location.href = '/dashboard/student';
          break;
        case 'ADMIN':
          window.location.href = '/dashboard/admin';
          break;
        default:
          window.location.href = '/';
      }
    } catch (err: any) {
      if (isAxiosError(err) && err.response) {
        const data = err.response.data as ApiErrorResponse;
        const status = err.response.status;
        if (status >= 500) {
          setGlobalError({
            title: 'Server xatosi',
            message:
              "Tizimda vaqtinchalik nosozlik yuz berdi. Iltimos, birozdan so'ng qayta urinib ko'ring.",
          });
          return;
        }

        if (data.otp) {
          setError(Array.isArray(data.otp) ? data.otp[0] : data.otp);
        } else if (data.detail) {
          setError(data.detail);
          if (data.code === 'process_failed') {
            setTimeout(() => {
              if (fromPage === 'teacher') router.push('/register/teacher');
              else if (fromPage === 'center') router.push('/register/center');
              else router.push('/register/student');
            }, 3000);
          }
        } else {
          setError('Xatolik yuz berdi.');
        }
      } else {
        setGlobalError({
          title: 'Aloqa uzildi',
          message:
            "Internet bilan aloqa yo'q yoki server javob bermayapti. Qurilmangiz tarmog'ini tekshiring.",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return { email, otp, setOtp, loading, error, handleVerify, globalError, handleRetry };
};
