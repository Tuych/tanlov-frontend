import { useState, useEffect, ChangeEvent, FormEvent, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { courseService } from '@/services/courseService';
import { CourseFormData, Region, District, SimpleTeacher, ValidationErrors } from '@/types/course';
import { validators } from '@/utils/validators';

interface UseCourseEditProps {
  slug: string;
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
  return 'Xatolik yuz berdi';
};

const getFileNameFromUrl = (url: string) => {
  if (!url) return null;
  try {
    const filename = decodeURIComponent(url.split('/').pop() || '');
    return filename.length > 30
      ? filename.substring(0, 25) + '...' + filename.split('.').pop()
      : filename;
  } catch (e) {
    return 'Fayl mavjud';
  }
};

export const useCourseEdit = ({ slug, role }: UseCourseEditProps) => {
  const router = useRouter();

  // States
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Data Lists
  const [regionsList, setRegionsList] = useState<Region[]>([]);
  const [districtsList, setDistrictsList] = useState<District[]>([]);
  const [teachersList, setTeachersList] = useState<SimpleTeacher[]>([]);

  // UI Toggles
  const [isRegionOpen, setIsRegionOpen] = useState(false);
  const [isDistrictOpen, setIsDistrictOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);

  // File Names (Preview uchun)
  const [existingImageName, setExistingImageName] = useState<string | null>(null);
  const [existingVideoName, setExistingVideoName] = useState<string | null>(null);
  const [isMentorOpen, setIsMentorOpen] = useState(false);

  const [formData, setFormData] = useState<CourseFormData>({
    title: '',
    description: '',
    price: '',
    location_type: 'offline',
    advertisement_type: 'course',
    address: '',
    tags: '',
    selected_regions: [],
    selected_districts: [],
    instructor_id: '',
    mentor_ids: [],
    phone: '',
    telegram: '',
    instagram: '',
    whatsapp: '',
    linkedin: '',
    website: '',
    language: ['uz'],
    image: null,
    video: null,
  });

  const loadData = useCallback(async () => {
    setFetching(true);
    setGeneralError(null);
    try {
      const [regions, teachers, courseData] = await Promise.all([
        courseService.getRegions(),
        role === 'center' ? courseService.getCenterTeachers() : Promise.resolve([]),
        courseService.getCourseForEdit(slug),
      ]);

      setRegionsList(regions);
      setTeachersList(teachers);

      setFormData({
        title: courseData.title || '',
        description: courseData.description || '',
        price: courseData.price ? courseData.price.toString() : '',
        location_type: courseData.location_type,
        advertisement_type: courseData.listing_type === 'center_promo' ? 'center_promo' : 'course',
        address: courseData.address || '',
        tags: courseData.tags ? courseData.tags.join(', ') : '',
        selected_regions: courseData.region_ids || [],
        selected_districts: courseData.district_ids || [],
        instructor_id: '',
        mentor_ids: courseData.mentor_ids || [],
        phone: courseData.phone || '',
        telegram: courseData.telegram || '',
        instagram: courseData.instagram || '',
        whatsapp: courseData.whatsapp || '',
        linkedin: courseData.linkedin || '',
        website: courseData.website || '',
        image: null, // Fayl inputlari har doim null bo'lib turadi
        video: null,
        language:
          courseData.language && courseData.language.length > 0
            ? Array.from(new Set(courseData.language))
            : ['uz'],
      });

      if (courseData.image) setExistingImageName(getFileNameFromUrl(courseData.image));
      if (courseData.video) setExistingVideoName(getFileNameFromUrl(courseData.video));

      if (courseData.region_ids && courseData.region_ids.length > 0) {
        const allDistricts: District[] = [];
        regions.forEach((r) => {
          if (courseData.region_ids.includes(r.id) && r.districts) {
            allDistricts.push(...r.districts);
          }
        });
        setDistrictsList(allDistricts);
      }
    } catch (err: any) {
      console.error("Ma'lumot yuklashda xato:", err);
      setGeneralError("Server bilan bog'lanishda xatolik. Iltimos, qayta urinib ko'ring.");
    } finally {
      setFetching(false);
    }
  }, [slug, role]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>, type: 'image' | 'video') => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFormData((prev) => ({ ...prev, [type]: file }));
      if (errors[type]) {
        setErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors[type];
          return newErrors;
        });
      }
    }
  };

  const handleLanguageToggle = (langCode: string) => {
    setFormData((prev) => {
      const uniqueLangs = new Set(prev.language);
      if (uniqueLangs.has(langCode)) {
        if (uniqueLangs.size > 1) uniqueLangs.delete(langCode);
      } else {
        uniqueLangs.add(langCode);
      }
      return { ...prev, language: Array.from(uniqueLangs) };
    });
  };

  const handleRegionToggle = (id: number) => {
    const isAdding = !formData.selected_regions.includes(id);
    let newRegions = [...formData.selected_regions];
    if (isAdding) newRegions.push(id);
    else newRegions = newRegions.filter((r) => r !== id);

    const newDistrictsList: District[] = [];
    regionsList.forEach((region) => {
      if (newRegions.includes(region.id) && region.districts) {
        newDistrictsList.push(...region.districts);
      }
    });
    setDistrictsList(newDistrictsList);

    let newSelectedDistricts = formData.selected_districts;
    if (!isAdding) {
      const removedRegion = regionsList.find((r) => r.id === id);
      if (removedRegion && removedRegion.districts) {
        const districtIdsToRemove = removedRegion.districts.map((d) => d.id);
        newSelectedDistricts = newSelectedDistricts.filter(
          (dId) => !districtIdsToRemove.includes(dId)
        );
      }
    }
    setFormData((prev) => ({
      ...prev,
      selected_regions: newRegions,
      selected_districts: newSelectedDistricts,
    }));
  };

  const handleDistrictToggle = (id: number) => {
    setFormData((prev) => ({
      ...prev,
      selected_districts: prev.selected_districts.includes(id)
        ? prev.selected_districts.filter((d) => d !== id)
        : [...prev.selected_districts, id],
    }));
  };

  const validateLocal = () => {
    const newErrors: ValidationErrors = {};

    const addError = (field: string, msg: string) => {
      newErrors[field] = [msg];
    };

    const {
      title,
      description,
      address,
      tags,
      language,
      phone,
      telegram,
      instagram,
      whatsapp,
      linkedin,
      website,
      image,
      video,
    } = formData;

    if (!validators.required(title))
      addError('title', 'Frontend tekshiruvi: Kurs nomi kiritilishi shart.');
    else if (!validators.maxLength(title, 255))
      addError('title', 'Frontend tekshiruvi: Kurs nomi 255 belgidan oshmasligi kerak.');
    else if (validators.hasHtml(title))
      addError('title', 'Frontend tekshiruvi: Nomda HTML teglar ishlatish mumkin emas.');



    if (description && !validators.maxLength(description, 10000))
      addError(
        'description',
        "Frontend tekshiruvi: Batafsil ma'lumot 10,000 belgidan oshmasligi kerak."
      );
    else if (description && validators.hasHtml(description))
      addError('description', 'Frontend tekshiruvi: HTML teglar taqiqlangan.');

    if (tags && validators.hasHtml(tags))
      addError('tags', 'Frontend tekshiruvi: HTML teglar mumkin emas.');
    if (tags && !validators.maxLength(tags, 100))
      addError('tags', 'Frontend tekshiruvi: Qidiruv teglari 100 ta belgidan oshmasligi kerak');

    if (address && !validators.maxLength(address, 500))
      addError('address', 'Frontend tekshiruvi: Manzil 500 ta belgidan oshmasligi kerak.');
    else if (address && validators.hasHtml(address))
      addError('address', 'Frontend tekshiruvi: HTML teglar taqiqlangan.');

    if (language.length === 0) {
      setGeneralError('Frontend tekshiruvi: Kamida bitta til tanlanishi kerak.');
      return false;
    }

    if (image instanceof File) {
      const imgError = validators.isValidImage(image);
      if (imgError) addError('image', imgError);
    }
    if (video instanceof File) {
      const vidError = validators.isValidVideo(video);
      if (vidError) addError('video', vidError);
    }

    const hasContact = [phone, telegram, instagram, whatsapp, linkedin, website].some(
      (val) => val && String(val).trim().length > 0
    );

    if (!hasContact) {
      addError(
        'phone',
        'Frontend tekshiruvi: Kamida bitta aloqa turi (Telefon, Telegram va h.k) kiritilishi shart.'
      );
    } else {
      if (phone && !validators.phone(phone))
        addError('phone', "Frontend tekshiruvi: Noto'g'ri telefon raqam (+998...)");
      if (telegram && !validators.telegram(telegram))
        addError(
          'telegram',
          "Frontend tekshiruvi: Noto'g'ri Telegram havola. Namuna: @username yoki t.me/+kanalKodi",
        );
      if (instagram && !validators.instagram(instagram))
        addError('instagram', "Frontend tekshiruvi: Noto'g'ri Instagram havola");
      if (whatsapp && !validators.whatsapp(whatsapp))
        addError('whatsapp', "Frontend tekshiruvi: Noto'g'ri WhatsApp raqam (Xalqaro format)");
      if (linkedin && !validators.linkedin(linkedin))
        addError('linkedin', "Frontend tekshiruvi: Noto'g'ri LinkedIn havola");
      if (website && !validators.website(website))
        addError('website', "Frontend tekshiruvi: Noto'g'ri veb-sayt manzili");
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleMentorToggle = (id: number) => {
    setFormData((prev) => {
      const currentMentors = prev.mentor_ids || [];
      const exists = currentMentors.includes(id);

      if (exists) {
        return { ...prev, mentor_ids: currentMentors.filter((mId) => mId !== id) };
      } else {
        if (currentMentors.length >= 3) {
          setGeneralError(
            "Frontend tekshiruvi: Ko'pi bilan 3 ta o'qituvchi biriktirishingiz mumkin."
          );
          return prev;
        }
        return { ...prev, mentor_ids: [...currentMentors, id] };
      }
    });

    if (errors.mentor_ids) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors.mentor_ids;
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setUploadProgress(0);
    setErrors({});
    setGeneralError(null);
    setSuccessMessage(null);

    if (!validateLocal()) {
      setGeneralError("Iltimos, barcha majburiy maydonlarni to'g'ri to'ldiring.");
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setLoading(false);
      return;
    }

    let progressInterval: NodeJS.Timeout | null = null;

    try {
      let videoKey = null;
      const isVideoNew = formData.video instanceof File;
      const isImageNew = formData.image instanceof File;

      // --- BOSQICH 1: Video R2 Upload ---
      if (isVideoNew && formData.video) {
        const presignedData = await courseService.getPresignedUrl(
          formData.video.name,
          formData.video.type
        );

        await courseService.uploadVideoToR2(presignedData.upload_url, formData.video, (percent) => {
          // Video 0% dan 70% gacha egallaydi
          setUploadProgress(Math.round(percent * 0.6));
        });
        videoKey = presignedData.file_key;
      }

      const submitFormData = new FormData();
      submitFormData.append('title', formData.title.trim());
      submitFormData.append('description', formData.description || '');
      submitFormData.append('location_type', formData.location_type);
      submitFormData.append('listing_type', formData.advertisement_type);
      submitFormData.append('price', formData.price ? formData.price.toString() : '');
      if (formData.address) submitFormData.append('address', formData.address);

      (formData.language || ['uz']).forEach((l) => submitFormData.append('language', l));
      const tags = formData.tags
        ? formData.tags
            .split(',')
            .map((t) => t.trim())
            .filter((t) => t.length)
        : [];
      if (tags.length) tags.forEach((t) => submitFormData.append('tags', t));
      else submitFormData.append('tags', '');

      if (formData.phone) submitFormData.append('phone', formData.phone);
      if (formData.telegram) submitFormData.append('telegram', formData.telegram);
      if (formData.instagram) submitFormData.append('instagram', formData.instagram);
      if (formData.whatsapp) submitFormData.append('whatsapp', formData.whatsapp);
      if (formData.linkedin) submitFormData.append('linkedin', formData.linkedin);
      if (formData.website) submitFormData.append('website', formData.website);

      if (formData.mentor_ids && formData.mentor_ids.length > 0) {
        formData.mentor_ids.forEach((id) => submitFormData.append('mentor_ids', id.toString()));
      } else {
        submitFormData.append('mentor_ids', '');
      }
      if (formData.selected_regions.length)
        formData.selected_regions.forEach((id) =>
          submitFormData.append('region_ids', id.toString())
        );
      else submitFormData.append('region_ids', '');
      if (formData.selected_districts.length)
        formData.selected_districts.forEach((id) =>
          submitFormData.append('district_ids', id.toString())
        );
      else submitFormData.append('district_ids', '');

      if (formData.image instanceof File) {
        submitFormData.append('image', formData.image);
      }

      // VIDEO KEY
      if (videoKey) submitFormData.append('video_path', videoKey);

      // --- API CALL (Progress bilan) ---
      await courseService.updateCourse(slug, submitFormData, (percent) => {
        const base = isVideoNew ? 60 : 0;
        const range = isVideoNew ? 25 : 85;
        setUploadProgress(base + Math.round((percent / 100) * range));

        // Payload 100% yetib borganda, backenddan javob kutish boshlanadi
        if (percent === 100 && !progressInterval) {
            progressInterval = setInterval(() => {
                setUploadProgress(prev => prev >= 98 ? 99 : prev + 1);
            }, 400);
        }
      });

      if(progressInterval) clearInterval(progressInterval);
      setUploadProgress(100);
      setSuccessMessage('Kurs muvaffaqiyatli tahrirlandi! Sahifa yangilanmoqda...');
      window.scrollTo({ top: 0, behavior: 'smooth' });

      setTimeout(() => {
        router.back();
        router.refresh();
      }, 1500);
    } catch (err: any) {
      console.error('Update Error:', err);
      setUploadProgress(0);
      window.scrollTo({ top: 0, behavior: 'smooth' });

      if (err.response) {
        const status = err.response.status;
        const data = err.response.data;

        if (status === 400) {
          const newErrors: Record<string, string[]> = {};
          let hasFieldErrors = false;

          Object.keys(data).forEach((field) => {
            if (field === 'non_field_errors' || field === 'detail') {
              setGeneralError(extractErrorText(data[field]));
            } else {
              const errorMsg = extractErrorText(data[field]);

              if (errorMsg) {
                if (field === 'video_path') {
                  newErrors['video'] = [errorMsg];
                } else if (field === 'region_ids') {
                  newErrors['regions'] = [errorMsg];
                } else if (field === 'district_ids') {
                  newErrors['districts'] = [errorMsg];
                } else {
                  newErrors[field] = [errorMsg];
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
          setGeneralError("Juda ko'p urinish! Biroz kuting.");
        } else {
          setGeneralError(
            "Serverda xatolik yuz berdi. Iltimos, ma'lumotlaringizni tekshirib qayta urining."
          );
        }
      } else {
        setGeneralError("Server bilan aloqa yo'q yoki internetingiz uzilgan.");
      }
    } finally {
      if (!successMessage) {
        setLoading(false);
      }
    }
  };

  return {
    formData,
    loading,
    fetching,
    errors,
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
    existingImageName,
    existingVideoName,
    handleChange,
    handleFileChange,
    handleRegionToggle,
    handleDistrictToggle,
    setFormData,
    handleSubmit,
    isLanguageOpen,
    setIsLanguageOpen,
    handleLanguageToggle,
    refetch: loadData,
    isMentorOpen,
    setIsMentorOpen,
    handleMentorToggle,
  };
};
