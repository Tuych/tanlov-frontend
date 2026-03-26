// src/app/(auth)/register/student/hooks/useStudentRegister.ts

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { authService } from '@/services/authService';
import { RegisterStudentRequest } from '@/types/auth';
import { isAxiosError } from 'axios';
import { validators } from '@/utils/validators';

export const useStudentRegister = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [globalError, setGlobalError] = useState<string | null>(null);
  const [formData, setFormData] = useState<RegisterStudentRequest>({
    full_name: '',
    email: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  // --- FRONTEND VALIDATSIYA LOGIKASI ---
  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!validators.required(formData.full_name)) {
      errors.full_name = "Frontend tekshiruvi: F.I.SH bo'sh bo'lishi mumkin emas.";
    } else if (validators.hasHtml(formData.full_name)) {
      errors.full_name = 'Frontend tekshiruvi: Ruxsat etilmagan belgilar (<, >) kiritildi.';
    } else if (!validators.maxLength(formData.full_name, 255)) {
      errors.full_name = 'Frontend tekshiruvi: F.I.SH 255 ta belgidan oshmasligi kerak.';
    }

    if (!validators.required(formData.email)) {
      errors.email = "Frontend tekshiruvi: Email bo'sh bo'lishi mumkin emas.";
    } else if (validators.hasHtml(formData.email)) {
      errors.email = 'Frontend tekshiruvi: Email formatida ruxsat etilmagan belgilar mavjud.';
    } else if (!validators.email(formData.email)) {
      errors.email = "Frontend tekshiruvi: Noto'g'ri email formati kiritildi.";
    }

    setFieldErrors(errors);

    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setFieldErrors({});
    setGlobalError(null);
    setLoading(true);

    try {
      await authService.registerStudent(formData);
      router.push(`/verify?email=${encodeURIComponent(formData.email)}&redirect=/student`);
    } catch (err: any) {
      if (isAxiosError(err)) {
        if (!err.response || err.response.status >= 500) {
          setGlobalError(
            "Server bilan ulanishda xatolik yuz berdi yoki internet tarmog'i yo'q. Iltimos, keyinroq qayta urinib ko'ring."
          );
          return;
        }

        if (err.response.status === 429) {
          setGlobalError(
            "Juda ko'p urinishlar amalga oshirildi. Iltimos, biroz kutib turing (spam himoyasi faollashdi)."
          );
          return;
        }

        const data = err.response.data as any;

        if (data.detail) {
          if (typeof data.detail === 'string' && data.detail.includes("ko'p urinishlar")) {
            setGlobalError(data.detail);
          } else {
            setGlobalError(data.detail);
          }
          return;
        }

        const newFieldErrors: Record<string, string> = {};

        if (data.email) {
          newFieldErrors.email = Array.isArray(data.email) ? data.email[0] : data.email;
        }
        if (data.full_name) {
          newFieldErrors.full_name = Array.isArray(data.full_name)
            ? data.full_name[0]
            : data.full_name;
        }

        if (Object.keys(newFieldErrors).length === 0) {
          setGlobalError(
            "Ma'lumotlarni yuborishda noma'lum xatolik yuz berdi. Kiritilgan ma'lumotlarni tekshiring."
          );
        } else {
          setFieldErrors(newFieldErrors);
        }
      } else {
        setGlobalError("Kutilmagan xatolik yuz berdi. Dasturda muammo bo'lishi mumkin.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = () => {
    setGlobalError(null);
  };

  return { formData, handleChange, handleSubmit, loading, fieldErrors, globalError, handleRetry };
};
