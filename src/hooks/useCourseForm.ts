import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { CourseFormData, Region, District, SimpleTeacher } from '@/types/course';
import { courseService } from '@/services/courseService';
import { validators } from '@/utils/validators';

interface UseCourseFormProps {
  role: 'teacher' | 'center';
}

const extractErrorText = (err: any): string => {
  if (!err) return '';
  if (typeof err === 'string') return err;
  if (Array.isArray(err)) {
    for (const item of err) {
      const res = extractErrorText(item);
      if (res) return res;
    }
  }
  if (typeof err === 'object') {
    return (
      Object.values(err)
        .map(extractErrorText)
        .find((t) => t) || ''
    );
  }
  return 'Xatolik';
};

export const useCourseForm = ({ role }: UseCourseFormProps) => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const [generalError, setGeneralError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const [regionsList, setRegionsList] = useState<Region[]>([]);
  const [districtsList, setDistrictsList] = useState<District[]>([]);
  const [teachersList, setTeachersList] = useState<SimpleTeacher[]>([]);

  const [isRegionOpen, setIsRegionOpen] = useState(false);
  const [isDistrictOpen, setIsDistrictOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [previews, setPreviews] = useState<{ image: string | null; video: string | null }>({
    image: null,
    video: null,
  });

  const [isMentorOpen, setIsMentorOpen] = useState(false);

  const [formData, setFormData] = useState<CourseFormData>({
    title: '',
    description: '',
    price: '',
    location_type: 'offline',
    advertisement_type: 'course',
    address: '',
    tags: '',
    phone: '',
    telegram: '',
    instagram: '',
    whatsapp: '',
    linkedin: '',
    website: '',
    selected_regions: [],
    selected_districts: [],
    instructor_id: '',
    mentor_ids: [],
    image: null,
    video: null,
    language: ['uz'],
  });

  const [errors, setErrors] = useState<Record<string, string | undefined>>({});

  const handleLanguageToggle = (langCode: string) => {
    setFormData((prev) => {
      const uniqueLangs = new Set(prev.language);
      if (uniqueLangs.has(langCode)) {
        if (uniqueLangs.size > 1) {
          uniqueLangs.delete(langCode);
        }
      } else {
        uniqueLangs.add(langCode);
      }
      return { ...prev, language: Array.from(uniqueLangs) };
    });
  };
  useEffect(() => {
    const initData = async () => {
      setInitialLoading(true);
      setFetchError(null);

      try {
        const [regions, centerTeachers] = await Promise.all([
          courseService.getRegions(),
          role === 'center' ? courseService.getCenterTeachers() : Promise.resolve([]),
        ]);

        setRegionsList(regions);
        if (role === 'center') {
          setTeachersList(centerTeachers);
        }
      } catch (e) {
        console.error('Critical Fetch Error:', e);
        setFetchError(
          "Server bilan bog'lanishda xatolik yuz berdi. Internet aloqasini tekshiring yoki birozdan so'ng qayta urinib ko'ring."
        );
      } finally {
        setInitialLoading(false);
      }
    };
    initData();
  }, [role]);

  useEffect(() => {
    const selectedRegionObjects = regionsList.filter((r) =>
      formData.selected_regions.includes(r.id)
    );
    let newDistricts: District[] = [];
    selectedRegionObjects.forEach((region) => {
      if (region.districts) {
        newDistricts = [...newDistricts, ...region.districts];
      }
    });
    setDistrictsList(newDistricts);

    const newDistrictIds = newDistricts.map((d) => d.id);
    setFormData((prev) => ({
      ...prev,
      selected_districts: prev.selected_districts.filter((id) => newDistrictIds.includes(id)),
    }));
  }, [formData.selected_regions, regionsList]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'image' | 'video') => {
    if (e.target.files?.[0]) {
      const file = e.target.files[0];

      if (type === 'video' && file.size > 150 * 1024 * 1024) {
        setErrors((prev) => ({ ...prev, video: 'Video hajmi 150 MB dan oshmasligi kerak' }));
        return;
      }

      setFormData((prev) => ({ ...prev, [type]: file }));
      setPreviews((prev) => ({ ...prev, [type]: URL.createObjectURL(file) }));
      if (errors[type]) setErrors((prev) => ({ ...prev, [type]: undefined }));
    }
  };

  const handleRegionToggle = (id: number) => {
    setFormData((prev) => {
      const exists = prev.selected_regions.includes(id);
      const newRegions = exists
        ? prev.selected_regions.filter((rId) => rId !== id)
        : [...prev.selected_regions, id];
      return { ...prev, selected_regions: newRegions };
    });
    if (errors.regions) setErrors((prev) => ({ ...prev, regions: undefined }));
  };

  const handleDistrictToggle = (id: number) => {
    setFormData((prev) => {
      const exists = prev.selected_districts.includes(id);
      const newDistricts = exists
        ? prev.selected_districts.filter((dId) => dId !== id)
        : [...prev.selected_districts, id];
      return { ...prev, selected_districts: newDistricts };
    });
  };

  const handleInstructorSelect = (val: string) => {
    setFormData((prev) => ({ ...prev, instructor_id: val ? parseInt(val) : '' }));
    if (errors.instructor_id) setErrors((prev) => ({ ...prev, instructor_id: undefined }));
  };

  const validateLocal = () => {
    const newErrors: Record<string, string> = {};
    const {
      title,
      description,
      price,
      tags,
      address,
      phone,
      telegram,
      instagram,
      whatsapp,
      linkedin,
      website,
      image,
      video,
      language,
      instructor_id,
      selected_regions,
      selected_districts,
    } = formData;

    if (!validators.required(title)) {
      newErrors.title = 'Frontend tekshiruvi:Kurs nomi kiritilishi shart.';
    } else if (title.length > 255) {
      newErrors.title = 'Frontend tekshiruvi:Kurs nomi 255 belgidan oshmasligi kerak.';
    } else if (validators.hasHtml(title)) {
      newErrors.title = 'Frontend tekshiruvi:Nomda HTML teglar ishlatish mumkin emas.';
    }



    if (description && description.length > 10000) {
      newErrors.description =
        "Frontend tekshiruvi:Batafsil ma'lumot 10000 belgidan oshmasligi kerak.";
    } else if (validators.hasHtml(description)) {
      newErrors.description = 'Frontend tekshiruvi:HTML teglar taqiqlangan.';
    }

    if (tags && validators.hasHtml(tags))
      newErrors.tags = 'Frontend tekshiruvi:HTML teglar mumkin emas.';
    if (tags && tags.length > 100)
      newErrors.tags = 'Frontend tekshiruvi: Qidiruv taglar 100 ta belgidan oshmasligi kerak.';
    if (address && address.length > 500)
      newErrors.address = 'Frontend tekshiruvi:Manzil 500 ta belgidan oshmasligi kerak.';
    if (address && validators.hasHtml(address))
      newErrors.tags = 'Frontend tekshiruvi:HTML teglar mumkin emas.';

    if (language.length === 0) {
      // Bu vizual xato sifatida ko'rinmasligi mumkin, lekin submitni to'sadi
      setGeneralError('Frontend tekshiruvi:Kamida bitta til tanlanishi kerak.');
      return false;
    }

    if (!image) {
      newErrors.image = 'Frontend tekshiruvi:Kurs muqovasi (rasm) yuklanishi shart.';
    } else if (image instanceof File) {
      const imgError = validators.isValidImage(image);
      if (imgError) newErrors.image = imgError;
    }

    if (!video) {
      newErrors.video = 'Frontend tekshiruvi:Promo video yuklanishi shart.';
    } else if (video instanceof File) {
      const vidError = validators.isValidVideo(video);
      if (vidError) newErrors.video = vidError;
    }

    const hasContact =
      (phone && phone.trim()) ||
      (telegram && telegram.trim()) ||
      (instagram && instagram.trim()) ||
      (whatsapp && whatsapp.trim()) ||
      (linkedin && linkedin.trim()) ||
      (website && website.trim());

    if (!hasContact) {
      newErrors.phone =
        'Frontend tekshiruvi:Kamida bitta aloqa turi (Telefon, Telegram va h.k) kiritilishi shart.';
    } else {
      if (phone && !validators.phone(phone))
        newErrors.phone = "Frontend tekshiruvi:Noto'g'ri telefon raqam (+998...)";
      if (telegram && !validators.telegram(telegram))
        newErrors.telegram =
          "Frontend tekshiruvi:Noto'g'ri Telegram havola. Namuna: @username yoki t.me/+kanalKodi";
      if (instagram && !validators.instagram(instagram))
        newErrors.instagram = "Frontend tekshiruvi:Noto'g'ri Instagram havola";
      if (whatsapp && !validators.whatsapp(whatsapp))
        newErrors.whatsapp = "Frontend tekshiruvi:Noto'g'ri WhatsApp raqam (Xalqaro format)";
      if (linkedin && !validators.linkedin(linkedin))
        newErrors.linkedin = "Frontend tekshiruvi:Noto'g'ri LinkedIn havola";
      if (website && !validators.website(website))
        newErrors.website = "Frontend tekshiruvi:Noto'g'ri veb-sayt manzili";
    }

    if (role === 'center') {
      // Markaz uchun Mentor tanlash majburiy bo'lmasa ham, mantiqan tekshirib qo'yish yaxshi
      // Lekin backendda bu 'required=False'.
      // Agar Frontendda majburiy qilmoqchi bo'lsangiz shu yerni oching:
      /*
        if (!instructor_id) {
            newErrors.instructor_id = "Kurs uchun o'qituvchi tanlanishi kerak.";
        }
        */
    }

    if (selected_regions.length > 0 && selected_districts.length > 0) {
      // Tanlangan tumanlar haqiqatdan ham tanlangan viloyatga tegishlimi?
      // Bu tekshiruv backendda bor, lekin frontendda ham bo'lsa yaxshi.
      // (Bu yerda district listni filtrlab tekshirish mumkin, lekin hozircha oddiy qoldiramiz)
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleMentorToggle = (id: number) => {
    setFormData((prev) => {
      const exists = prev.mentor_ids.includes(id);
      if (exists) {
        return { ...prev, mentor_ids: prev.mentor_ids.filter((mId) => mId !== id) };
      } else {
        if (prev.mentor_ids.length >= 3) {
          setGeneralError(
            "Frontend tekshiruvi: Ko'pi bilan 3 ta o'qituvchi biriktirishingiz mumkin."
          );
          return prev;
        }
        return { ...prev, mentor_ids: [...prev.mentor_ids, id] };
      }
    });
    if (errors.mentor_ids) setErrors((prev) => ({ ...prev, mentor_ids: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateLocal()) {
      setGeneralError("Iltimos, barcha majburiy maydonlarni to'g'ri to'ldiring.");
      setSuccessMessage(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setLoading(true);
    setUploadProgress(0);
    setGeneralError(null);
    setSuccessMessage(null);

    let simulatedProgressInterval: NodeJS.Timeout | null = null;

    try {
      let videoKey = null;

      // ----------------------------------------------------
      // 1-BOSQICH: VIDEO DIRECT UPLOAD (CLOUDFLARE R2)
      // ----------------------------------------------------
      if (formData.video) {
        // A) Presigned URL olish
        const presignedData = await courseService.getPresignedUrl(
          formData.video.name,
          formData.video.type
        );

        // B) Videoni R2 ga yuklash
        await courseService.uploadVideoToR2(presignedData.upload_url, formData.video, (percent) =>
          setUploadProgress(Math.round(percent * 0.75))
        );

        // C) Kalitni olish
        videoKey = presignedData.file_key;
      }

      // 2. BACKEND KUTISH BOSQICHI (75% - 99%)
      setUploadProgress(75);
      simulatedProgressInterval = setInterval(() => {
         setUploadProgress((prev) => (prev >= 98 ? 99 : prev + 1));
      }, 400); // Har 400ms da 1% ga oshadi

      // ----------------------------------------------------
      // 2-BOSQICH: MA'LUMOTLARNI TAYYORLASH (FIXED)
      // ----------------------------------------------------
      const submitFormData = new FormData();

      // 1. Matnli maydonlar
      submitFormData.append('title', formData.title.trim());



      submitFormData.append('description', formData.description || '');
      submitFormData.append('location_type', formData.location_type);
      submitFormData.append('listing_type', formData.advertisement_type); // Backendda nomi listing_type

      if (formData.address) submitFormData.append('address', formData.address);

      if (formData.price) {
        submitFormData.append('price', formData.price.toString());
      } else {
        // Bo'sh bo'lsa, hech narsa yubormaymiz (Backend default=null qabul qiladi)
        // yoki bo'sh string yuborsangiz backend serializer to_internal_value da ushlab qolishi kerak.
        // Eng toza yo'li - yubormaslik.
      }

      if (formData.language && formData.language.length > 0) {
        formData.language.forEach((lang) => {
          submitFormData.append('language', lang);
        });
      } else {
        submitFormData.append('language', 'uz');
      }

      if (formData.tags && formData.tags.trim().length > 0) {
        const tagsArray = formData.tags
          .split(',')
          .map((tag) => tag.trim())
          .filter((tag) => tag.length > 0);
        tagsArray.forEach((tag) => submitFormData.append('tags', tag));
      }

      if (formData.phone) submitFormData.append('phone', formData.phone);
      if (formData.telegram) submitFormData.append('telegram', formData.telegram);
      if (formData.instagram) submitFormData.append('instagram', formData.instagram);
      if (formData.whatsapp) submitFormData.append('whatsapp', formData.whatsapp);
      if (formData.linkedin) submitFormData.append('linkedin', formData.linkedin);
      if (formData.website) submitFormData.append('website', formData.website);

      if (formData.mentor_ids && formData.mentor_ids.length > 0) {
        formData.mentor_ids.forEach((id) => submitFormData.append('mentor_ids', id.toString()));
      }

      if (formData.selected_regions && formData.selected_regions.length > 0) {
        formData.selected_regions.forEach((id) =>
          submitFormData.append('region_ids', id.toString())
        );
      }

      if (formData.selected_districts && formData.selected_districts.length > 0) {
        formData.selected_districts.forEach((id) =>
          submitFormData.append('district_ids', id.toString())
        );
      }

      if (formData.image instanceof File) {
        submitFormData.append('image', formData.image);
      }

      // 8. VIDEO KEY (R2 dan kelgan path)
      if (videoKey) {
        submitFormData.append('video_path', videoKey);
      } else {
        // Video majburiy bo'lsa
        throw new Error('Video yuklanmadi. Iltimos qaytadan urining.');
      }

      await courseService.createCourse(submitFormData);

      if (simulatedProgressInterval) clearInterval(simulatedProgressInterval);
      setUploadProgress(100);
      setSuccessMessage('Kurs muvaffaqiyatli yaratildi! Sahifa yangilanmoqda...');
      window.scrollTo({ top: 0, behavior: 'smooth' });

      setTimeout(() => {
        router.push(`/dashboard/${role}/courses`);
        router.refresh();
      }, 1500);
    } catch (err: any) {
      console.error('Submit Error:', err);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setUploadProgress(0);

      if (err.response) {
        const status = err.response.status;
        const data = err.response.data;

        if (status === 400) {
          const newErrors: Record<string, string> = {};
          let hasFieldErrors = false;

          Object.keys(data).forEach((field) => {
            if (field === 'non_field_errors' || field === 'detail') {
              const msg = extractErrorText(data[field]);
              setGeneralError(msg);
            } else {
              const errorMsg = extractErrorText(data[field]);

              if (errorMsg) {
                if (field === 'video_path') {
                  newErrors['video'] = errorMsg;
                } else if (field === 'region_ids') {
                  newErrors['regions'] = errorMsg;
                } else if (field === 'district_ids') {
                  newErrors['districts'] = errorMsg;
                } else {
                  newErrors[field] = errorMsg;
                }

                hasFieldErrors = true;
              }
            }
          });

          setErrors(newErrors);

          if (hasFieldErrors) {
            setGeneralError(
              "Ma'lumotlarda xatolik mavjud. Qizil bilan belgilangan maydonlarni tekshiring."
            );
          }
        } else if (status === 429) {
          const msg = data.detail || 'Bir soatda 10 ta kurs qusha olasiz. ';
          setGeneralError(msg);
        } else {
          setGeneralError("Serverda ichki xatolik yuz berdi. Keyinroq urinib ko'ring.");
        }
      } else {
        setGeneralError("Server bilan bog'lanib bo'lmadi. Internetni tekshiring.");
      }
    } finally {
      setLoading(false);
    }
  };

  return {
    formData,
    errors,
    loading,
    generalError,
    successMessage,
    uploadProgress,
    regionsList,
    districtsList,
    teachersList,
    isRegionOpen,
    setIsRegionOpen,
    isDistrictOpen,
    setIsDistrictOpen,
    previews,
    handleChange,
    handleFileChange,
    handleRegionToggle,
    handleDistrictToggle,
    handleInstructorSelect,
    handleSubmit,
    isLanguageOpen,
    setIsLanguageOpen,
    handleLanguageToggle,
    initialLoading,
    fetchError,
    setGeneralError,
    setSuccessMessage,
    isMentorOpen,
    setIsMentorOpen,
    handleMentorToggle,
  };
};
