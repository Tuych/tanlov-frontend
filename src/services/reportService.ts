// src/services/reportService.ts
import api from '@/api/axiosInstance';
import { CreateReportPayload, ReportResponse, PaginatedComplaints } from '@/types/report';

export const reportService = {
  createReport: async (payload: CreateReportPayload): Promise<ReportResponse> => {
    const response = await api.post<ReportResponse>('/complaints/create/', payload, {
      preventRedirect: true,
    } as any);
    return response.data;
  },

  getMyComplaints: async (page: number = 1): Promise<PaginatedComplaints> => {
    const response = await api.get<PaginatedComplaints>(`/complaints/my/?page=${page}`);
    return response.data;
  },

  deleteComplaint: async (id: number): Promise<void> => {
    await api.delete(`/complaints/${id}/delete/`);
  },
};
