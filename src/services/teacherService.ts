// src/services/teacherService.ts

import api from '@/api/axiosInstance';
import {
  TeacherProfile,
  UpdateTeacherProfileRequest,
  TeacherDocument,
  PublicTeacherProfile,
  TeacherPublicCourse,
} from '@/types/teacher';
import { PaginatedResponse, DashboardCourse, Region } from '@/types/course';

type BackendContacts = { [key: string]: string };

export const teacherService = {
  getProfileData: async (): Promise<TeacherProfile> => {
    const response = await api.get<TeacherProfile>('/teachers/profile/');
    return response.data;
  },

  getRegions: async (): Promise<Region[]> => {
    const response = await api.get<Region[]>('/common/regions-districts/');
    return response.data;
  },

  updateProfile: async (data: UpdateTeacherProfileRequest): Promise<TeacherProfile> => {
    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) => {
      if (key === 'avatar') {
        if (value instanceof File) {
          formData.append('avatar', value);
        } else if (value === null) {
          formData.append('avatar', '');
        }
      } else if (value === null) {
        formData.append(key, '');
      } else if (value !== undefined) {
        formData.append(key, String(value));
      }
    });

    const response = await api.patch<TeacherProfile>('/teachers/profile/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  uploadDocument: async (rawFormData: FormData) => {
    const formData = new FormData();

    const file = rawFormData.get('file');
    const title = rawFormData.get('title');
    const documentType = rawFormData.get('document_type');

    if (file instanceof File) {
      formData.append('file', file);
    } else {
      throw new Error('Fayl tanlanmagan');
    }

    if (title) formData.append('title', title as string);
    formData.append('document_type', (documentType as string) || 'other');

    const response = await api.post('/teachers/documents/add/', formData);
    return response.data;
  },

  deleteDocument: async (id: number): Promise<void> => {
    await api.delete(`/teachers/documents/${id}/delete/`);
  },

  getTeacherProfile: async (id: string | number): Promise<PublicTeacherProfile> => {
    const response = await api.get<PublicTeacherProfile>(`/users/public/${id}/`);
    return response.data;
  },

  getMyCourses: async (page: number = 1): Promise<PaginatedResponse<DashboardCourse>> => {
    const response = await api.get<PaginatedResponse<DashboardCourse>>(
      `/teachers/courses/`,
      {
        params: { page },
      }
    );
    return response.data;
  },

  deleteCourse: async (id: number): Promise<void> => {
    await api.delete(`/teachers/courses/${id}/delete/`);
  },

  getPublicProfile: async (id: string | number): Promise<PublicTeacherProfile> => {
    interface BackendProfileResponse extends Omit<PublicTeacherProfile, 'contacts'> {
      contacts: BackendContacts;
    }

    const response = await api.get<BackendProfileResponse>(`/teachers/public/${id}/`);
    const data = response.data;

    const contactsArray = Object.entries(data.contacts || {}).map(([key, value], index) => ({
      id: index,
      platform: key,
      type: key,
      value: value,
      link:
        key === 'phone'
          ? `tel:${value}`
          : key === 'telegram'
            ? `https://t.me/${value.replace('@', '')}`
            : key === 'instagram'
              ? `https://instagram.com/${value}`
              : value,
    }));

    return {
      ...data,
      contacts: contactsArray,
    };
  },

  getPublicCourses: async (
    id: string | number,
    page: number = 1
  ): Promise<PaginatedResponse<TeacherPublicCourse>> => {
    const response = await api.get<PaginatedResponse<TeacherPublicCourse>>(
      `/teachers/public/${id}/courses/`,
      {
        params: { page },
      }
    );
    return response.data;
  },
};
