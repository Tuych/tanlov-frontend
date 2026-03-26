import api from '@/api/axiosInstance';
import { CourseFormData, Region, SimpleTeacher, CourseDetailResponse } from '@/types/course';
import axios from 'axios';

const buildCourseFormData = (
  data: CourseFormData,
  role: 'teacher' | 'center',
  isUpdate: boolean = false
): FormData => {
  const formData = new FormData();

  formData.append('title', data.title);
  formData.append('description', data.description || '');
  formData.append('location_type', data.location_type);
  formData.append('address', data.address || '');

  if (data.language && data.language.length > 0) {
    const uniqueLanguages = Array.from(new Set(data.language));
    uniqueLanguages.forEach((lang) => {
      formData.append('language', lang);
    });
  } else {
    formData.append('language', 'uz');
  }

  const listingType = data.advertisement_type === 'center_promo' ? 'center_promo' : 'course';
  formData.append('listing_type', listingType);

  if (data.price !== undefined && data.price !== null && data.price !== '') {
    const cleanPrice = data.price.toString().replace(/\s/g, '');
    formData.append('price', cleanPrice);
  } else if (isUpdate) {
    formData.append('price', '');
  }

  if (data.phone) {
    let phone = data.phone.replace(/[^\d+]/g, '');
    if (phone.length > 0) {
      if (!phone.startsWith('+')) {
        phone = phone.startsWith('998') ? '+' + phone : '+998' + phone;
      }
      formData.append('phone', phone);
    }
  }

  const contactFields: (keyof CourseFormData)[] = [
    'telegram',
    'instagram',
    'whatsapp',
    'linkedin',
    'website',
  ];
  contactFields.forEach((field) => {
    const value = data[field];
    if (typeof value === 'string' && value.trim()) {
      const cleanValue = field === 'telegram' ? value.replace('@', '').trim() : value.trim();
      formData.append(field, cleanValue);
    } else if (isUpdate) {
      formData.append(field, '');
    }
  });

  if (data.tags && data.tags.trim().length > 0) {
    const tagsArray = data.tags
      .split(',')
      .map((tag) => tag.trim())
      .filter((tag) => tag.length > 0);
    tagsArray.forEach((tag) => formData.append('tags', tag));
  } else if (isUpdate) {
    formData.append('tags', '');
  }

  if (data.selected_regions && data.selected_regions.length > 0) {
    data.selected_regions.forEach((id) => formData.append('region_ids', id.toString()));
  } else if (isUpdate) {
    formData.append('region_ids', '');
  }

  if (data.selected_districts && data.selected_districts.length > 0) {
    data.selected_districts.forEach((id) => formData.append('district_ids', id.toString()));
  } else if (isUpdate) {
    formData.append('district_ids', '');
  }

  if (role === 'center') {
    if (data.instructor_id) {
      formData.append('mentor_ids', data.instructor_id.toString());
    } else if (isUpdate) {
      formData.append('mentor_ids', '');
    }
  }

  if (data.image instanceof File) {
    formData.append('image', data.image);
  }
  if (data.video instanceof File) {
    formData.append('video', data.video);
  }

  return formData;
};

export const courseService = {
  // 1. Videoni R2 ga yuklash uchun ruxsat olish
  getPresignedUrl: async (fileName: string, fileType: string) => {
    const response = await api.post('/courses/upload-video-url/', {
      file_name: fileName,
      file_type: fileType,
    });
    return response.data;
  },

  // 2. Videoni R2 ga to'g'ridan-to'g'ri yuklash
  uploadVideoToR2: async (uploadUrl: string, file: File, onProgress: (p: number) => void) => {
    await axios.put(uploadUrl, file, {
      headers: {
        'Content-Type': file.type,
      },
      onUploadProgress: (progressEvent) => {
        if (progressEvent.total) {
          const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          onProgress(percent);
        }
      },
    });
  },

  createCourse: async (formData: FormData) => {
    const response = await api.post('/courses/create/', formData);
    return response.data;
  },

  getRegions: async (): Promise<Region[]> => {
    const response = await api.get<Region[]>('/common/regions-districts/');
    return response.data;
  },

  getCenterTeachers: async (): Promise<SimpleTeacher[]> => {
    const response = await api.get<SimpleTeacher[]>('/centers/my-teachers-options/');
    return response.data;
  },

  getCourseForEdit: async (slug: string): Promise<CourseDetailResponse> => {
    const response = await api.get<CourseDetailResponse>(`/courses/${slug}/edit/`);
    return response.data;
  },

  updateCourse: async (slug: string, formData: FormData, onProgress?: (p: number) => void) => {
    const response = await api.patch(`/courses/${slug}/edit/`, formData, {
      onUploadProgress: (progressEvent) => {
        if (progressEvent.total && onProgress) {
          const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          onProgress(percent);
        }
      },
    });
    return response.data;
  },
};
