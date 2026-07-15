// src/app/dashboard/teacher/edit/useTeacherEdit.ts

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { teacherService } from '@/services/teacherService';
import { UpdateTeacherProfileRequest } from '@/types/teacher';
import toast from 'react-hot-toast';
import { validators } from '@/utils/validators';

interface District {
  id: number;
  name: string;
}
interface Region {
  id: number;
  name: string;
  districts?: District[];
}

export const useTeacherEdit = () => {
  const router = useRouter();

  const [formData, setFormData] = useState<Partial<UpdateTeacherProfileRequest>>({});
  const [currentAvatarUrl, setCurrentAvatarUrl] = useState<string | null>(null);
  const [regions, setRegions] = useState<Region[]>([]);
  const [districts, setDistricts] = useState<District[]>([]);

  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  const [errors, setErrors] = useState<Record<string, any>>({});
  const [globalError, setGlobalError] = useState<string | null>(null);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setInitialLoading(true);
      setFetchError(null);

      const [profileData, regionsData] = await Promise.all([
        teacherService.getProfileData(),
        teacherService.getRegions(),
      ]);

      setRegions(regionsData);

      setFormData({
        full_name: profileData.full_name,
        email: profileData.email,
        phone: profileData.phone || '',
        title: profileData.title,
        bio: profileData.bio,
        experience_years: profileData.experience_years,
        address: profileData.address || '',
        region_id: profileData.region?.id || null,
        district_id: profileData.district?.id || null,
        telegram: profileData.contacts_display?.telegram || '',
        instagram: profileData.contacts_display?.instagram || '',
        linkedin: profileData.contacts_display?.linkedin || '',
        website: profileData.contacts_display?.website || '',
        whatsapp: profileData.contacts_display?.whatsapp || '',
        facebook: profileData.contacts_display?.facebook || '',
        youtube: profileData.contacts_display?.youtube || '',
      });

      setCurrentAvatarUrl(profileData.avatar);

      if (profileData.region?.id) {
        const selectedRegion = regionsData.find((r: Region) => r.id === profileData.region?.id);
        if (selectedRegion) {
          setDistricts(selectedRegion.districts || []);
        }
      }
    } catch (err: any) {
      console.error(err);
      if (!err.response) {
        setFetchError("Internet bilan aloqa yo'q. Iltimos, tarmoqni tekshiring.");
      } else if (err.response.status === 429) {
        setFetchError(
          "Siz qisqa vaqt ichida juda ko'p so'rov yubordingiz. Iltimos, biroz kutib, qayta urinib ko'ring."
        );
      } else if (err.response.status >= 500) {
        setFetchError(
          "Serverda vaqtincha nosozlik yuz berdi. Iltimos, birozdan so'ng qayta urinib ko'ring."
        );
      } else {
        setFetchError("Ma'lumotlarni yuklashda kutilmagan xatolik yuz berdi.");
      }
    } finally {
      setInitialLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.email?.trim()) {
      newErrors.email = 'Frontend tekshiruvi: Email kiritilishi shart.';
    } else if (!validators.email(formData.email)) {
      newErrors.email = "Frontend tekshiruvi: Noto'g'ri email formati. Namuna: ustoz@gmail.com";
    }

    // --- FULL NAME VALIDATSIYASI ---
    if (!formData.full_name?.trim()) {
      newErrors.full_name = 'Frontend tekshiruvi:Ism kiritilishi shart.';
    } else if (validators.hasHtml(formData.full_name)) {
      newErrors.full_name = 'Frontend tekshiruvi:HTML teglar ishlatish mumkin emas.';
    } else if (!validators.maxLength(formData.full_name, 255)) {
      newErrors.full_name = 'Frontend tekshiruvi:Ism 255 ta belgidan oshmasligi kerak.';
    }

    // --- TITLE VALIDATSIYASI ---
    if (formData.title) {
      if (validators.hasHtml(formData.title)) {
        newErrors.title = "Frontend tekshiruvi:Matnda HTML kodlar bo'lmasligi kerak.";
      } else if (!validators.maxLength(formData.title, 255)) {
        newErrors.title = "Frontend tekshiruvi:Mutaxassislik 255 ta belgidan oshmasligi kerak.";
      }
    }

    // --- BIO VALIDATSIYASI ---
    if (formData.bio) {
      if (validators.hasHtml(formData.bio)) {
        newErrors.bio = "Frontend tekshiruvi:Matnda HTML kodlar bo'lmasligi kerak.";
      } else if (!validators.maxLength(formData.bio, 5000)) {
        newErrors.bio = "Frontend tekshiruvi:Ma'lumot 5,000 ta belgidan oshmasligi kerak.";
      }
    }

    // --- ADDRESS VALIDATSIYASI ---
    if (formData.address) {
      if (validators.hasHtml(formData.address)) {
        newErrors.address = "Frontend tekshiruvi:Matnda HTML kodlar bo'lmasligi kerak.";
      } else if (!validators.maxLength(formData.address, 500)) {
        newErrors.address = "Frontend tekshiruvi:Manzil 500 ta belgidan oshmasligi kerak.";
      }
    }


    // YANGI LOGIKA: Kamida 1 ta aloqa vositasi kiritilganligini tekshirish
    const hasAnyContact = Boolean(
      formData.phone?.trim() ||
      formData.telegram?.trim() ||
      formData.instagram?.trim() ||
      formData.linkedin?.trim() ||
      formData.website?.trim() ||
      formData.whatsapp?.trim() ||
      formData.facebook?.trim()
    );

    if (!hasAnyContact) {
      newErrors.phone = "Frontend tekshiruvi: O'qituvchi bilan bog'lanish uchun kamida bitta aloqa vositasini kiritish shart.";
    }


    if (formData.phone && !validators.phone(formData.phone)) {
      newErrors.phone = "Frontend tekshiruvi:Noto'g'ri format. Namuna: +998901234567";
    }

    if (formData.telegram && !validators.telegram(formData.telegram))
      newErrors.telegram =
        "Frontend tekshiruvi:Noto'g'ri format. Namuna: @username yoki t.me/+kanalKodi";
    if (formData.instagram && !validators.instagram(formData.instagram))
      newErrors.instagram = "Frontend tekshiruvi:Noto'g'ri Instagram username";
    if (formData.linkedin && !validators.linkedin(formData.linkedin))
      newErrors.linkedin = "Frontend tekshiruvi:Noto'g'ri LinkedIn URL";
    if (formData.website && !validators.website(formData.website))
      newErrors.website = "Frontend tekshiruvi:Noto'g'ri URL manzil";
    if (formData.whatsapp && !validators.whatsapp(formData.whatsapp))
      newErrors.whatsapp = "Frontend tekshiruvi:Noto'g'ri WhatsApp raqami (+998...)";
    if (formData.facebook && !validators.facebook(formData.facebook))
      newErrors.facebook = "Frontend tekshiruvi:Noto'g'ri Facebook havolasi";

    if (formData.avatar instanceof File) {
      const imgError = validators.isValidImage(formData.avatar);
      if (imgError) newErrors.avatar = imgError;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const newErrs = { ...prev };
        delete newErrs[name];
        return newErrs;
      });
    }
  };

  const handleRegionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    const regionId = value === '' ? null : Number(value);
    setFormData((prev) => ({
      ...prev,
      region_id: regionId,
      district_id: null,
    }));
    if (regionId) {
      const selectedRegion = regions.find((r) => r.id === regionId);
      setDistricts(selectedRegion?.districts || []);
    } else {
      setDistricts([]);
    }
  };

  const handleDistrictChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    const districtId = value === '' ? null : Number(value);
    setFormData((prev) => ({ ...prev, district_id: districtId }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const error = validators.isValidImage(file);
      if (error) {
        setErrors((prev) => ({ ...prev, avatar: error }));
        e.target.value = '';
        return;
      }
      setErrors((prev) => ({ ...prev, avatar: '' }));
      setFormData((prev) => ({ ...prev, avatar: file }));
      if (currentAvatarUrl && currentAvatarUrl.startsWith('blob:')) {
        URL.revokeObjectURL(currentAvatarUrl);
      }
      setCurrentAvatarUrl(URL.createObjectURL(file));
    }
  };

  const handleDeleteAvatar = () => {
    setFormData((prev) => ({ ...prev, avatar: null }));
    setCurrentAvatarUrl(null);
  };

  const clearGlobalError = () => setGlobalError(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Ma'lumotlarda xatolik bor. Iltimos tekshiring.");
      return;
    }

    setLoading(true);
    setErrors({});
    setGlobalError(null);

    try {
      await teacherService.updateProfile(formData as UpdateTeacherProfileRequest);
      toast.success('Profil muvaffaqiyatli yangilandi');
    } catch (err: any) {
      if (!err.response) {
        setGlobalError("Server bilan ulanish yo'q. Internet tarmog'ingizni tekshiring.");
      } else if (err.response.status === 429) {
        setGlobalError(
          "Siz qisqa vaqt ichida juda ko'p o'zgartirish kiritdingiz. Iltimos, biroz kutib, qayta urinib ko'ring."
        );
      } else if (err.response.status >= 500) {
        setGlobalError(
          'Serverda kutilmagan xatolik yuz berdi. Dasturchilarimiz bu ustida ishlamoqda.'
        );
      } else if (err.response.data) {
        setErrors(err.response.data);
        toast.error('Qizil bilan belgilangan joylarni tekshiring.');
      } else {
        setGlobalError('Kutilmagan xatolik yuz berdi.');
      }
    } finally {
      setLoading(false);
    }
  };

  const goBack = () => router.back();

  return {
    data: {
      formData,
      currentAvatarUrl,
      loading,
      initialLoading,
      errors,
      regions,
      districts,
      globalError,
      fetchError,
    },
    actions: {
      handleChange,
      handleRegionChange,
      handleDistrictChange,
      handleFileChange,
      handleSubmit,
      goBack,
      handleDeleteAvatar,
      refetch: fetchData,
      clearGlobalError,
    },
  };
};
