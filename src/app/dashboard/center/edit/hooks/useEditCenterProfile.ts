import axios from 'axios';
import { useState, useEffect, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { centerService } from '@/services/centerService';
import { CenterProfile, RegionType, DistrictType } from '@/types/center';
import toast from 'react-hot-toast';
import { getFullImageUrl } from '@/utils/url';
import { validators } from '@/utils/validators';

export const useEditCenterProfile = () => {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [profile, setProfile] = useState<CenterProfile | null>(null);
  const [regions, setRegions] = useState<RegionType[]>([]);
  const [availableDistricts, setAvailableDistricts] = useState<DistrictType[]>([]);

  const [logoPreviewUrl, setLogoPreviewUrl] = useState<string | null>(null);
  const [isLogoDeleted, setIsLogoDeleted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);

  const loadData = useCallback(async () => {
    setInitialLoading(true);
    setFetchError(null);
    try {
      const [profileData, regionsData] = await Promise.all([
        centerService.getProfileData(),
        centerService.getRegionsDistricts(),
      ]);

      setProfile(profileData);
      setLogoPreviewUrl(getFullImageUrl(profileData.logo));
      setIsLogoDeleted(false);
      setRegions(regionsData);

      if (profileData.region) {
        const selectedRegion = regionsData.find((r) => r.id === profileData.region?.id);
        if (selectedRegion) {
          setAvailableDistricts(selectedRegion.districts);
        }
      }
    } catch (err) {
      // Xatolik Axios xatoligimi yoki yo'qligini tekshiramiz (Type Guard)
        if (axios.isAxiosError(err)) {
          if (err.response?.status === 429) {
            setFetchError(
              "So'rovlar limiti oshib ketdi! Spam himoyasi ishga tushdi. Iltimos, birozdan so'ng qayta urinib ko'ring."
            );
          }
        } else {
          // API bilan bog'liq bo'lmagan boshqa xatoliklar uchun
          console.error("Kutilmagan xato yuz berdi:", err);
        }
    } finally {
      setInitialLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // --- 2. RASM TANLANGANDA FRONTEND VALIDATSIYA ---
  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      const imageError = validators.isValidImage(file);
      if (imageError) {
        setErrors((prev) => ({ ...prev, logo: imageError }));
        if (fileInputRef.current) fileInputRef.current.value = '';
        return;
      }

      // Memory Leak'ni oldini olish (oldingi xabarga asosan)
      if (logoPreviewUrl && logoPreviewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(logoPreviewUrl);
      }

      const url = URL.createObjectURL(file);
      setLogoPreviewUrl(url);
      setIsLogoDeleted(false);

      if (errors.logo) {
        setErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors.logo;
          return newErrors;
        });
      }
    }
  };

  const handleDeleteLogo = () => {
    if (logoPreviewUrl && logoPreviewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(logoPreviewUrl);
    }
    setLogoPreviewUrl(null);
    setIsLogoDeleted(true);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleRegionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const regionId = Number(e.target.value);
    const selectedRegion = regions.find((r) => r.id === regionId);
    setAvailableDistricts(selectedRegion ? selectedRegion.districts : []);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    const form = e.currentTarget;
    const formData = new FormData(form);
    const newFrontendErrors: Record<string, string> = {};

    // Formadagi qiymatlarni ajratib olish
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const description = formData.get('description') as string;
    const address = formData.get('address') as string;

    const phone = formData.get('phone') as string;
    const telegram = formData.get('telegram') as string;
    const instagram = formData.get('instagram') as string;
    const whatsapp = formData.get('whatsapp') as string;
    const facebook = formData.get('facebook') as string;
    const linkedin = formData.get('linkedin') as string;
    const website = formData.get('website') as string;
    const youtube = formData.get('youtube') as string;

    // A. Majburiy maydonlar va Format qoidalari (YANGILANDI)
    if (!validators.required(name)) {
      newFrontendErrors.name = 'Markaz nomini kiritish majburiy.';
    } else if (!validators.maxLength(name, 255)) {
      newFrontendErrors.name = 'Markaz nomi 255 belgidan oshmasligi kerak.';
    } else if (validators.hasHtml(name)) {
      newFrontendErrors.name = 'HTML teglar qatnashmasligi kerak.';
    }

    if (!validators.required(email)) {
      newFrontendErrors.email = 'Email manzilini kiritish majburiy.';
    } else if (!validators.email(email)) {
      newFrontendErrors.email = "Noto'g'ri email formati kiritildi.";
    }


    if (validators.hasHtml(description))
      newFrontendErrors.description = 'Frontend: HTML teglar qatnashmasligi kerak.';
    if (validators.hasHtml(address))
      newFrontendErrors.address = 'Frontend: HTML teglar qatnashmasligi kerak.';


    if (!validators.maxLength(description, 5000))
      newFrontendErrors.description = "Frontend: Ma'lumot 5000 belgidan oshmasligi kerak.";
    if (!validators.maxLength(address, 500))
      newFrontendErrors.address = 'Frontend: Manzil 500 belgidan oshmasligi kerak.';

    // C. Aloqa vositalari formatlari
    if (!validators.phone(phone))
      newFrontendErrors.phone = "Frontend: Noto'g'ri telefon raqam (+998 99 123 45 67).";
    if (!validators.telegram(telegram))
      newFrontendErrors.telegram =
        "Frontend: Noto'g'ri Telegram havola. Namuna: @username yoki t.me/+kanalKodi";
    if (!validators.instagram(instagram))
      newFrontendErrors.instagram = "Frontend: Noto'g'ri Instagram havola.";
    if (!validators.whatsapp(whatsapp))
      newFrontendErrors.whatsapp = "Frontend: Noto'g'ri WhatsApp raqam.";
    if (!validators.facebook(facebook))
      newFrontendErrors.facebook = "Frontend: Noto'g'ri Facebook havola.";
    if (!validators.website(website))
      newFrontendErrors.website = "Frontend: Noto'g'ri Veb-sayt havola.";

    // D. Majburiylik qoidasi: Kamida bitta aloqa vositasi
    const hasContact =
      phone || telegram || instagram || whatsapp || facebook || linkedin || website || youtube;
    if (!hasContact) {
      newFrontendErrors.global =
        "Frontend tekshiruvi: Markaz bilan bog'lanish uchun kamida 1 ta aloqa vositasini kiritish shart.";
    }

    // --- AGAR XATOLIK BO'LSA, BACKENDGA YUBORMAYMIZ ---
    if (Object.keys(newFrontendErrors).length > 0) {
      setErrors(newFrontendErrors);
      setLoading(false);

      setTimeout(() => {
        if (errorRef.current) {
          errorRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
      return;
    }

    // --- VALIDATSIYADAN O'TSA, BACKENDGA YUBORISH ---
    setLoading(true);

    if (isLogoDeleted) {
      formData.delete('logo');
      formData.append('delete_logo', 'true');
    } else {
      const logoFile = formData.get('logo') as File;
      if (!logoFile || logoFile.size === 0) {
        formData.delete('logo');
      }
    }

    try {
      await centerService.updateProfile(formData);
      toast.success("Ma'lumotlar muvaffaqiyatli saqlandi!");
    } catch (err: any) {
      const status = err.response?.status;
      let serverErrors = err.response?.data || {};

      if (status === 429) {
        serverErrors = {
          global:
            "So'rovlar soni juda ko'payib ketdi.Xavfsizlik yuzasidan profilni 1 daqiqada 5 martta  tahrirlay olasiz",
        };
      } else if (status >= 500) {
        serverErrors = { global: "Serverda xatolik yuz berdi. Iltimos, keyinroq urinib ko'ring." };
      } else {
        if (serverErrors.non_field_errors) {
          serverErrors.global = serverErrors.non_field_errors[0];
        } else if (serverErrors.detail) {
          serverErrors.global = serverErrors.detail;
        } else if (Object.keys(serverErrors).length > 0 && !serverErrors.global) {
          serverErrors.global =
            "Ma'lumotlarni kiritishda xatolik bor, iltimos qizil bilan yozilgan maydonlarni tekshiring.";
        } else if (!serverErrors.global) {
          serverErrors = { global: "Noma'lum xatolik yuz berdi." };
        }
      }

      setErrors(serverErrors);
      toast.error("Xatolik! Ma'lumotlarni tekshiring.");

      setTimeout(() => {
        if (errorRef.current) {
          errorRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
    } finally {
      setLoading(false);
    }
  };

  const goBack = () => router.back();

  return {
    data: {
      profile,
      regions,
      availableDistricts,
      errors,
      loading,
      initialLoading,
      fetchError,
      logoPreviewUrl,
      fileInputRef,
    },
    actions: {
      handleSubmit,
      handleRegionChange,
      goBack,
      retryFetch: loadData,
      errorRef,
      handleLogoChange,
      handleDeleteLogo,
    },
  };
};
