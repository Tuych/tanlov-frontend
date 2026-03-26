// src/services/studentService.ts

import api from '@/api/axiosInstance';
import { StudentProfile, StudentProfileAPIResponse } from '@/types/student';
import { FavoriteCourse, PaginatedResponse } from '@/types/course';

const transformResponseToProfile = (data: StudentProfileAPIResponse): StudentProfile => {
  const contactMap = data.contacts_display ||
    data.contacts || {
      telegram: data.telegram,
      instagram: data.instagram,
      linkedin: data.linkedin,
      whatsapp: data.whatsapp,
      facebook: data.facebook,
    };

  const contacts = [
    { platform: 'Telegram', link: contactMap.telegram },
    { platform: 'Instagram', link: contactMap.instagram },
    { platform: 'LinkedIn', link: contactMap.linkedin },
    { platform: 'WhatsApp', link: contactMap.whatsapp },
    { platform: 'Facebook', link: contactMap.facebook },
  ]
    .filter((c) => c.link && c.link.trim() !== '')
    .map((c, index) => ({
      id: `social-${index}`,
      platform: c.platform,
      link: c.link || '',
    }));

  return {
    id: data.id,
    full_name: data.full_name,
    email: data.email || '',
    phone: data.phone || '',
    role: data.role || 'Student',
    avatar: data.avatar,
    bio: data.bio,
    birth_date: data.birth_date,
    contacts: contacts,
  };
};

export const studentService = {
  getProfileData: async (): Promise<StudentProfile> => {
    const response = await api.get<StudentProfileAPIResponse>('/students/profile/');
    return transformResponseToProfile(response.data);
  },

  updateProfile: async (formData: FormData): Promise<StudentProfile> => {
    const response = await api.patch<StudentProfileAPIResponse>('/students/profile/', formData);
    return transformResponseToProfile(response.data);
  },

  getSavedCourses: async (page: number = 1): Promise<PaginatedResponse<FavoriteCourse>> => {
    const response = await api.get<PaginatedResponse<FavoriteCourse>>(
      `/students/favorites/?page=${page}`
    );
    return response.data;
  },

  getPublicProfile: async (id: number): Promise<StudentProfile> => {
    const response = await api.get<StudentProfileAPIResponse>(`/students/public/${id}/`);
    return transformResponseToProfile(response.data);
  },
};
