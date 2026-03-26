import api from '@/api/axiosInstance';
import { CenterProfile,
    CenterDocument,
     RegionType,
    IPaginatedResponse,
    IAvailableTeacher} from '@/types/center';
import { DashboardCourse } from '@/types/course';

export const centerService = {
  getProfileData: async (): Promise<CenterProfile> => {
    const response = await api.get<CenterProfile>('/centers/profile/');
    return response.data;
  },

  updateProfile: async (formData: FormData): Promise<CenterProfile> => {
    const response = await api.patch<CenterProfile>('/centers/profile/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  uploadDocument: async (formData: FormData): Promise<CenterDocument> => {
    const response = await api.post<CenterDocument>('/centers/documents/add/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  deleteDocument: async (id: number): Promise<void> => {
    await api.delete(`/centers/documents/${id}/delete/`);
  },

  getRegionsDistricts: async (): Promise<RegionType[]> => {
    const response = await api.get<RegionType[]>('/common/regions-districts/');
    return response.data;
  },

  getAvailableTeachers: async (
    query: string,
    page: number = 1
  ): Promise<IPaginatedResponse<IAvailableTeacher>> => {
    const response = await api.get<IPaginatedResponse<IAvailableTeacher>>(
      '/centers/teachers/search/',
      {
        params: { q: query, page },
      }
    );
    return response.data;
  },

  sendTeacherInvite: async (data: {
    teacher_id: number;
    subject: string;
  }): Promise<{ detail: string }> => {
    const response = await api.post('/centers/teachers/invite/send/', data);
    return response.data;
  },

  verifyTeacherInvite: async (data: {
    teacher_id: number;
    code: string;
  }): Promise<{ detail: string }> => {
    const response = await api.post('/centers/teachers/invite/verify/', data);
    return response.data;
  },

  getMyTeachers: async (page: number = 1) => {
    const response = await api.get(`/centers/my-teachers/?page=${page}`);
    return response.data;
  },

  removeTeacher: async (teacherId: number): Promise<void> => {
    await api.delete(`/centers/my-teachers/${teacherId}/remove/`);
  },

  getCenterCourses: async (page: number = 1): Promise<IPaginatedResponse<DashboardCourse>> => {
    const response = await api.get<IPaginatedResponse<DashboardCourse>>('/centers/courses/', {
      params: { page },
    });
    return response.data;
  },

  deleteCourse: async (id: number): Promise<void> => {
    await api.delete(`/centers/courses/${id}/delete/`);
  },
};
