// src/services/discoveryService.ts
import api from '@/api/axiosInstance';
import { CursorPaginatedResponse, DiscoveryCourse } from '@/types/discovery';

export const discoveryService = {
  /**
   * Umumiy kurslar lentasini olish
   * @param cursor - Keyingi sahifaga o'tish uchun backenddan kelgan cursor string
   */
  getFeed: async (cursor?: string | null): Promise<CursorPaginatedResponse<DiscoveryCourse>> => {
    const params = cursor ? { cursor } : {};

    const response = await api.get<CursorPaginatedResponse<DiscoveryCourse>>('/discovery/feed/', {
      params,
    });
    return response.data;
  },
};
