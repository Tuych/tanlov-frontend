import api from '@/api/axiosInstance';
import { CourseDetailResponse } from '@/types/courseDetail';
import { PaginatedResponse } from '@/types/course';
import { PaginatedReviews, Review } from '@/types/review';

export const courseDetailService = {
  getCourseDetail: async (slug: string): Promise<CourseDetailResponse> => {
    const response = await api.get<CourseDetailResponse>(`/courses/${slug}/`);
    return response.data;
  },

  // Ko'rishni qayd etish GET dan ataylab ajratilgan: SEO metadata fetch,
  // Link prefetch va botlarning GET so'rovlari view_count ni oshirmasligi kerak.
  // "counted" — backend haqiqatan hisobladimi (spam-himoya bloklamagan bo'lsa true)
  trackView: async (courseId: number): Promise<{ counted: boolean }> => {
    const response = await api.post<{ counted: boolean }>(`/courses/${courseId}/view/`);
    return response.data;
  },

  toggleLike: async (courseId: number): Promise<{ is_liked: boolean; like_count: number }> => {
    const response = await api.post(`/courses/${courseId}/like/`, {}, {
      preventRedirect: true,
    } as any);
    return response.data;
  },

  getReviews: async (courseId: number, page: number = 1): Promise<PaginatedReviews> => {
    const response = await api.get<PaginatedReviews>(`/courses/${courseId}/reviews/?page=${page}`);
    return response.data;
  },

  postReview: async (
    courseId: number,
    comment: string,
    parentId: number | null = null
  ): Promise<Review> => {
    const response = await api.post<Review>(
      `/courses/${courseId}/reviews/`,
      { comment, parent: parentId },
      { preventRedirect: true } as any
    );
    return response.data;
  },

  deleteReview: async (reviewId: number): Promise<void> => {
    await api.delete(`/courses/reviews/${reviewId}/delete/`, { preventRedirect: true } as any);
  },

  toggleFavorite: async (courseId: number): Promise<{ is_favorited: boolean }> => {
    const response = await api.post(`/courses/${courseId}/favorite/`, {}, {
      preventRedirect: true,
    } as any);
    return response.data;
  },
};
