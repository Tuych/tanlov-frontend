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

  // Saytga tashrifni qayd etish (fire-and-forget). Backend 30 daqiqada bir marta
  // sanaydi; xatolik yuz bersa jimgina o'tkazib yuboramiz (UX ga ta'sir qilmasin).
  trackVisit: async (): Promise<void> => {
    try {
      await api.post('/common/track-visit/');
    } catch {
      // statistika pingi kritik emas — xatolikni yutamiz
    }
  },
};
