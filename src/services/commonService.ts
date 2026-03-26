import api from '@/api/axiosInstance';
import { Region, LandingStats } from '@/types/common';

export const commonService = {
  getRegionsDistricts: async (): Promise<Region[]> => {
    const response = await api.get('/common/regions-districts/');
    return response.data;
  },

  getLandingStatistics: async (): Promise<LandingStats> => {
    const response = await api.get('/common/statistics/');
    return response.data;
  },
};
