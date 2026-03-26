// src/services/publicService.ts

import api from '@/api/axiosInstance';
import {
  PublicCenterProfile,
  CenterPublicTeacher,
  PublicTeacherProfile,
  TeacherPublicCourse,
  StudentPublicProfile,
  StudentPublicProfileAPIResponse,
  SocialContact,
} from '@/types/public';
import { DashboardCourse, PaginatedResponse } from '@/types/course';

export const publicService = {
  getCenterProfile: async (id: string | number): Promise<PublicCenterProfile> => {
    const response = await api.get<PublicCenterProfile>(`/centers/public/${id}/`);
    return response.data;
  },

  getCenterTeachers: async (
    id: string | number,
    page: number = 1
  ): Promise<PaginatedResponse<CenterPublicTeacher>> => {
    const response = await api.get<PaginatedResponse<CenterPublicTeacher>>(
      `/centers/public/${id}/teachers/`,
      {
        params: { page },
      }
    );
    return response.data;
  },

  getCenterCourses: async (
    id: string | number,
    page: number = 1
  ): Promise<PaginatedResponse<DashboardCourse>> => {
    const response = await api.get<PaginatedResponse<DashboardCourse>>(
      `/centers/public/${id}/courses/`,
      {
        params: { page },
      }
    );
    return response.data;
  },

  getTeacherProfile: async (id: string | number): Promise<PublicTeacherProfile> => {
    interface BackendProfileResponse extends Omit<PublicTeacherProfile, 'contacts'> {
      contacts: Record<string, string>;
    }
    const response = await api.get<BackendProfileResponse>(`/teachers/public/${id}/`);
    const data = response.data;

    const contactsArray = Object.entries(data.contacts || {}).map(([key, value], index) => ({
      id: index,
      platform: key,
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

  getTeacherCourses: async (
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

  getStudentProfile: async (id: number): Promise<StudentPublicProfile> => {
    const response = await api.get<StudentPublicProfileAPIResponse>(`/students/public/${id}/`);
    const data = response.data;

    const contactsArr: SocialContact[] = [];
    let counter = 0;

    if (data.phone) {
      contactsArr.push({
        id: `contact-phone-${counter++}`,
        platform: 'phone',
        value: data.phone,
        link: `tel:${data.phone.replace(/\s+/g, '')}`,
      });
    }

    if (data.contacts) {
      Object.entries(data.contacts).forEach(([key, val]) => {
        if (val) {
          contactsArr.push({
            id: `contact-${key}-${counter++}`,
            platform: key.toLowerCase(),
            value: val,
            link: val,
          });
        }
      });
    }

    return {
      id: data.id,
      user_id: data.user_id,
      fullName: data.full_name,
      role: data.role || 'Student',
      avatar: data.avatar,
      bio: data.bio,
      birthDate: data.birth_date,
      contacts: contactsArr,
    };
  },
};
