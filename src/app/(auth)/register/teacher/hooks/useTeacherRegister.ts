// src/app/(auth)/register/teacher/hooks/useTeacherRegister.ts
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { authService } from '@/services/authService';
import { isAxiosError } from 'axios';
import { ApiErrorResponse } from '@/types/auth';
import { validators } from '@/utils/validators';

interface FieldErrors {
  full_name?: string;
  email?: string;
  phone?: string;
  title?: string;
}

export interface GlobalError {
  type: 'NETWORK' | 'SERVER' | 'SPAM' | 'UNKNOWN';
  message: string;
}

export const useTeacherRegister = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [globalError, setGlobalError] = useState<GlobalError | null>(null);

  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    title: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (fieldErrors[e.target.name as keyof FieldErrors]) {
      setFieldErrors({ ...fieldErrors, [e.target.name]: undefined });
    }
  };

  const handleRetry = () => {
    setGlobalError(null);
  };

  // --- FRONTEND VALIDATSIYA LOGIKASI ---
  const validateForm = (): boolean => {
    const errors: FieldErrors = {};

    if (!validators.required(formData.full_name)) {
      errors.full_name = 'Frontend Tekshiruvi: F.I.SH kiritilishi shart.';
    } else if (validators.hasHtml(formData.full_name)) {
      errors.full_name = 'Frontend Tekshiruvi: HTML teglar kiritish ruxsat etilmaydi (XSS himoya).';
    } else if (!validators.maxLength(formData.full_name, 255)) {
      errors.full_name = 'Frontend Tekshiruvi: F.I.SH 255 ta belgidan oshmasligi kerak.';
    }

    if (!validators.required(formData.email)) {
      errors.email = 'Frontend Tekshiruvi: Email kiritilishi shart.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Frontend Tekshiruvi: Yaroqli email manzilini kiriting.';
    } else if (validators.hasHtml(formData.email)) {
      errors.email = "Frontend Tekshiruvi: Noto'g'ri format.";
    }

    if (!validators.required(formData.phone) || formData.phone === '+998') {
      errors.phone = 'Frontend Tekshiruvi: Telefon raqam kiritilishi shart.';
    } else if (!validators.phone(formData.phone)) {
      errors.phone = "Frontend Tekshiruvi: Telefon raqam noto'g'ri formatda. Namuna: +998901234567";
    }

    if (!validators.required(formData.title)) {
      errors.title = 'Frontend Tekshiruvi: Mutaxassislik kiritilishi shart.';
    } else if (validators.hasHtml(formData.title)) {
      errors.title = 'Frontend Tekshiruvi: HTML teglar kiritish ruxsat etilmaydi (XSS himoya).';
    } else if (!validators.maxLength(formData.title, 255)) {
      errors.title = 'Frontend Tekshiruvi: Mutaxassislik 255 ta belgidan oshmasligi kerak.';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return false;
    }

    return true;
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setFieldErrors({});
    setGlobalError(null);
    setLoading(true);

    try {
      await authService.registerTeacher({
        full_name: formData.full_name,
        email: formData.email,
        phone: formData.phone.replace(/\s/g, ''),
        title: formData.title,
      });

      router.push(`/verify?email=${formData.email}&from=teacher`);
    } catch (err: any) {
      if (isAxiosError(err)) {
        if (err.response) {
          const status = err.response.status;
          const data = err.response.data as ApiErrorResponse;

          if (status === 429) {
            setGlobalError({
              type: 'SPAM',
              message:
                "Juda ko'p urinishlar amalga oshirildi. Iltimos, birozdan so'ng qayta urinib ko'ring.",
            });
            return;
          }

          if (status >= 500) {
            setGlobalError({
              type: 'SERVER',
              message:
                "Serverda vaqtinchalik nosozlik yuz berdi. Iltimos, keyinroq qayta urinib ko'ring.",
            });
            return;
          }

          if (status === 400) {
            const errors: FieldErrors = {};

            if (data.email) errors.email = Array.isArray(data.email) ? data.email[0] : data.email;
            if (data.phone) errors.phone = Array.isArray(data.phone) ? data.phone[0] : data.phone;
            if ((data as any).full_name)
              errors.full_name = Array.isArray((data as any).full_name)
                ? (data as any).full_name[0]
                : (data as any).full_name;
            if ((data as any).title)
              errors.title = Array.isArray((data as any).title)
                ? (data as any).title[0]
                : (data as any).title;

            if (data.detail && Object.keys(errors).length === 0) {
              errors.email = data.detail;
            }

            setFieldErrors(errors);
            return;
          }
        } else if (err.request) {
          setGlobalError({
            type: 'NETWORK',
            message: "Server bilan aloqa o'rnatib bo'lmadi. Internet aloqangizni tekshiring.",
          });
          return;
        }
      }

      setGlobalError({
        type: 'UNKNOWN',
        message: "Kutilmagan xatolik yuz berdi. Sahifani yangilang va qayta urinib ko'ring.",
      });
    } finally {
      setLoading(false);
    }
  };

  return {
    formData,
    handleChange,
    handleSubmit,
    handleRetry,
    loading,
    fieldErrors,
    globalError,
  };
};
