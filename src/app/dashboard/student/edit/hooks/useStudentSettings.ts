// src/app/dashboard/student/edit/hooks/useStudentSettings.ts
import { useState, useEffect, ChangeEvent, FormEvent, useCallback } from 'react';
import { studentService } from '@/services/studentService';
import toast from 'react-hot-toast';
import { validators } from '@/utils/validators';

export interface StudentSettingsForm {
  full_name: string;
  email: string;
  phone: string;
  bio: string;
  birth_date: string;
  telegram: string;
  instagram: string;
  whatsapp: string;
  linkedin: string;
  facebook: string;
}

export const useStudentSettings = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [fetchError, setFetchError] = useState<{ title: string; message: string } | null>(null);
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState<StudentSettingsForm>({
    full_name: '',
    email: '',
    phone: '',
    bio: '',
    birth_date: '',
    telegram: '',
    instagram: '',
    whatsapp: '',
    linkedin: '',
    facebook: '',
  });

  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  const [deleteAvatar, setDeleteAvatar] = useState(false);
  const [errorScrollTrigger, setErrorScrollTrigger] = useState(0);

  const handleRemoveAvatar = () => {
    setAvatarFile(null);
    setAvatarPreview(null);
    setDeleteAvatar(true);
  };

  const loadData = useCallback(async () => {
    setLoading(true);
    setFetchError(null);
    try {
      const data = await studentService.getProfileData();

      const getLink = (platform: string) =>
        data.contacts?.find((c) => c.platform.toLowerCase() === platform.toLowerCase())?.link || '';

      setFormData({
        full_name: data.full_name || '',
        email: data.email || '',
        phone: data.phone || '',
        bio: data.bio || '',
        birth_date: data.birth_date || '',
        telegram: getLink('telegram'),
        instagram: getLink('instagram'),
        whatsapp: getLink('whatsapp'),
        linkedin: getLink('linkedin'),
        facebook: getLink('facebook'),
      });

      if (data.avatar) {
        setAvatarPreview(data.avatar);
      }
    } catch (error: any) {
      console.error(error);
      const status = error.response?.status;

      if (status === 429) {
        setFetchError({
          title: 'Limit oshib ketdi',
          message: "Juda ko'p so'rov yuborildi. Iltimos, birozdan so'ng qayta urinib ko'ring.",
        });
      } else if (status >= 500) {
        setFetchError({
          title: 'Server xatoligi',
          message: "Serverda vaqtinchalik nosozlik. Iltimos, keyinroq qayta urinib ko'ring.",
        });
      } else {
        setFetchError({
          title: 'Aloqa uzildi',
          message: "Internet tarmog'ini tekshirib, qayta urinib ko'ring.",
        });
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
    if (generalError) setGeneralError(null);
  };

  // Rasm yuklash
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];

      const imageError = validators.isValidImage(file);

      if (imageError) {
        setErrors((prev) => ({ ...prev, avatar: imageError }));
        setErrorScrollTrigger((prev) => prev + 1);
        return;
      }
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
      setDeleteAvatar(false);

      // Xato bo'lmasa eski rasm xatosini o'chiramiz
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors.avatar;
        return newErrors;
      });
    }
  };

  // Formani Frontend validatsiyadan o'tkazuvchi funksiya
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!validators.required(formData.full_name)) {
      newErrors.full_name = 'Ism va familiya kiritish majburiy.';
    } else if (validators.hasHtml(formData.full_name)) {
      newErrors.full_name = 'Matnda HTML teglar ishlatish mumkin emas.';
    } else if (!validators.maxLength(formData.full_name, 100)) {
      newErrors.full_name = 'Ism 100 belgidan oshmasligi kerak.';
    }

    if (!validators.required(formData.email)) {
      newErrors.email = 'Email manzilini kiritish majburiy.';
    }else if (validators.hasHtml(formData.email)) {
      newErrors.email = 'Matnda HTML teglar ishlatish mumkin emas.';
    }else if (!validators.email(formData.email)) {
      newErrors.email = "Noto'g'ri email formatida kiritdingiz.";
    }

    if (formData.bio) {
      if (validators.hasHtml(formData.bio)) {
        newErrors.bio = "Bio'da HTML teglar ishlatish mumkin emas.";
      } else if (!validators.maxLength(formData.bio, 1000)) {
        newErrors.bio = 'Bio 1000 belgidan oshmasligi kerak.';
      }
    }

    if (formData.phone && !validators.phone(formData.phone)) {
      newErrors.phone = "Noto'g'ri raqam. Masalan: +998901234567 formatida kiriting.";
    }

    if (formData.telegram && !validators.telegram(formData.telegram)) {
      newErrors.telegram = "Noto'g'ri Telegram username. (Nuqta ishlatish mumkin emas, 5-32 belgi)";
    }

    if (formData.instagram && !validators.instagram(formData.instagram)) {
      newErrors.instagram = "Noto'g'ri Instagram foydalanuvchi nomi.";
    }

    if (formData.facebook && !validators.facebook(formData.facebook)) {
      newErrors.facebook =
        "Noto'g'ri Facebook foydalanuvchi nomi. (Pastki chiziq ishlatish mumkin emas)";
    }

    if (formData.whatsapp && !validators.whatsapp(formData.whatsapp)) {
      newErrors.whatsapp = "Noto'g'ri WhatsApp raqami formati.";
    }

    if (formData.linkedin && !validators.linkedin(formData.linkedin)) {
      newErrors.linkedin = 'LinkedIn havolasini kiritish talab etiladi.';
    }


    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // Xatolik bo'lmasa `true` qaytaradi
  };

  // Formani jo'natish
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrors({});
    setGeneralError(null);

    // --- FRONTEND VALIDATSIYA CHAQIRILUVCHI QISM ---
    if (!validateForm()) {
      setGeneralError(
        "Iltimos, qizil bilan belgilangan maydonlarni tekshiring va xatoliklarni to'g'rilang."
      );
      setErrorScrollTrigger((prev) => prev + 1); // Xato bor joyga avtomatik scroll qildiramiz [cite: 1294]
      return;
    }

    setSaving(true);

    try {
      const dataToSend = new FormData();

      // ✅ YECHIM: Barcha qiymatlarni (bo'sh bo'lsa ham) qo'shamiz
      Object.entries(formData).forEach(([key, value]) => {
        dataToSend.append(key, value);
      });

      if (deleteAvatar) {
        dataToSend.append('delete_avatar', 'true');
      }

      if (avatarFile) {
        dataToSend.append('avatar', avatarFile);
      }

      await studentService.updateProfile(dataToSend);
      toast.success('Profil muvaffaqiyatli saqlandi!');

      setDeleteAvatar(false);
    } catch (error: any) {
      console.error('Profile Update Error:', error);
      const status = error.response?.status;
      const responseData = error.response?.data;

      if (status === 429) {
        setGeneralError(
          "Juda ko'p urinishlar! Spamdan himoya tizimi ishladi. Iltimos, 1 daqiqadan so'ng 'Saqlash' tugmasini qayta bosing."
        );
      } else if (status === 400 && responseData) {
        const normalizedErrors: Record<string, string> = {};
        let hasFieldErrors = false;

        for (const [key, val] of Object.entries(responseData)) {
          if (key === 'non_field_errors' || key === 'detail') {
            setGeneralError(Array.isArray(val) ? val[0] : String(val));
          } else {
            normalizedErrors[key] = Array.isArray(val) ? val[0] : String(val);
            hasFieldErrors = true;
          }
        }

        setErrors(normalizedErrors);

        if (hasFieldErrors && !normalizedErrors['non_field_errors']) {
          toast.error('Xatolik mavjud qizil bilan belgilangan maydonlarni tekshiring');
        }
      } else if (status >= 500) {
        toast.error("Serverda xatolik. Keyinroq urinib ko'ring.");
      } else {
        toast.error("Tarmoq xatoligi yoki noma'lum muammo yuz berdi.");
      }
    } finally {
      setSaving(false);
    }
  };

  return {
    formData,
    loading,
    saving,
    fetchError,
    generalError,
    errors,
    avatarPreview,
    handleChange,
    handleFileChange,
    handleSubmit,
    loadData,
    handleRemoveAvatar,
    errorScrollTrigger,
  };
};
