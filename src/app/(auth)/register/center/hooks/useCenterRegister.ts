import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { authService } from '@/services/authService';
import { isAxiosError } from 'axios';
import { ApiErrorResponse, RegisterCenterRequest } from '@/types/auth';
import { validators } from '@/utils/validators';

export const useCenterRegister = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [globalError, setGlobalError] = useState<{ title: string; message: string } | null>(null);

  const [formData, setFormData] = useState<RegisterCenterRequest>({
    name: '',
    email: '',
    phone: '',
    address: '',
    center_type: 'education_center',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });

    if (errors[e.target.name]) {
      setErrors((prev) => ({ ...prev, [e.target.name]: '' }));
    }
  };

  const handleRetry = () => {
    setGlobalError(null);
  };

  // --- 1. FRONTEND VALIDATSIYA FUNKSIYASI ---
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!validators.required(formData.name)) {
      newErrors.name = 'Markaz nomi kiritilishi shart.';
    } else if (validators.hasHtml(formData.name)) {
      newErrors.name = 'Frontend Tekshiruvi: HTML teglar ishlatish mumkin emas.';
    } else if (!validators.maxLength(formData.name, 255)) {
      newErrors.name = 'Frontend Tekshiruvi: Markaz nomi 255 belgidan oshmasligi kerak.';
    }

    if (!validators.required(formData.email)) {
      newErrors.email = 'Email kiritilishi shart.';
    }

    if (!validators.required(formData.phone)) {
      newErrors.phone = 'Telefon raqam kiritilishi shart.';
    } else if (!validators.phone(formData.phone)) {
      newErrors.phone = "Frontend Tekshiruvi: Telefon raqam noto'g'ri formatda.Raqam formati: +998991234567";
    }

    if (!validators.required(formData.address)) {
      newErrors.address = 'Manzil kiritilishi shart.';
    } else if (validators.hasHtml(formData.address)) {
      newErrors.address = 'Frontend Tekshiruvi: HTML teglar ishlatish mumkin emas.';
    } else if (!validators.maxLength(formData.address, 500)) {
      newErrors.address = 'Frontend Tekshiruvi: Manzil 500 belgidan oshmasligi kerak.';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      await authService.registerCenter({
        ...formData,
        phone: formData.phone.replace(/\s/g, ''),
      });

      router.push(`/verify?email=${formData.email}&from=center`);
    } catch (err: any) {
      if (isAxiosError(err) && err.response) {
        const status = err.response.status;
        const data = err.response.data as ApiErrorResponse & { non_field_errors?: string[] };

        if (status === 429) {
          setGlobalError({
            title: 'Limit tugadi',
            message:
              "Siz juda ko'p marotaba urindingiz. Xavfsizlik yuzasidan tizim sizni vaqtincha chekladi. Iltimos, birozdan so'ng (taxminan 5 daqiqa) qayta urinib ko'ring.",
          });
        } else if (status >= 500) {
          setGlobalError({
            title: 'Server xatosi',
            message:
              "Tizimda vaqtinchalik nosozlik yuz berdi. Dasturchilarimiz buni bartaraf etishmoqda. Iltimos, birozdan so'ng qayta urinib ko'ring.",
          });
        } else if (status === 400) {
          const newErrors: Record<string, string> = {};

          if (data.name?.length) newErrors.name = data.name[0];
          if (data.email?.length) newErrors.email = data.email[0];
          if (data.phone?.length) newErrors.phone = data.phone[0];
          if (data.address?.length) newErrors.address = data.address[0];
          if (data.center_type?.length) newErrors.center_type = data.center_type[0];

          if (data.detail) newErrors.general = data.detail;
          if (data.non_field_errors?.length) newErrors.general = data.non_field_errors[0];

          setErrors(newErrors);
        } else {
          setGlobalError({
            title: 'Kutilmagan xato',
            message: "Noma'lum xatolik yuz berdi. Iltimos, qaytadan urinib ko'ring.",
          });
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

  return { formData, handleChange, handleSubmit, loading, errors, globalError, handleRetry };
};
