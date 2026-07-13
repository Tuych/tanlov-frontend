'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useParams } from 'next/navigation';
import { courseDetailService } from '@/services/courseDetailService';
import { CourseDetailResponse } from '@/types/courseDetail';
import toast from 'react-hot-toast';

export type TabType = 'comments' | 'about' | 'contacts' | null;

export interface CourseFetchError {
  message: string;
  status?: number;
}

export function useCourseLogic() {
  const params = useParams();
  const courseSlug = params.id as string;

  const [isLiking, setIsLiking] = useState(false);
  const [isFavoriting, setIsFavoriting] = useState(false);
  const [course, setCourse] = useState<CourseDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<CourseFetchError | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>(null);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Ko'rish bir sahifa tashrifida faqat bir marta qayd etilishi uchun
  // (fetchCourseData retry yoki qayta chaqiruvlarida takrorlanmaydi)
  const viewTrackedRef = useRef<string | null>(null);

  const closeAuthModal = () => setIsAuthModalOpen(false);
  const openAuthModal = () => setIsAuthModalOpen(true);

  const updateCommentCount = (delta: number) => {
    setCourse((prev) =>
      prev
        ? {
            ...prev,
            comment_count: Math.max(0, prev.comment_count + delta),
          }
        : prev
    );
  };

  const toggleFavorite = async () => {
    if (!course || isFavoriting) return;

    const previousCourseState = { ...course };

    setCourse({
      ...course,
      is_favorited: !course.is_favorited,
    });
    setIsFavoriting(true);

    try {
      const data = await courseDetailService.toggleFavorite(course.id);

      setCourse((prev) =>
        prev
          ? {
              ...prev,
              is_favorited: data.is_favorited,
            }
          : prev
      );

      if (data.is_favorited) {
        toast.success("Kurs saqlanganlarga qo'shildi!");
      } else {
        toast.success('Kurs saqlanganlardan olib tashlandi.');
      }
    } catch (error: any) {
      setCourse(previousCourseState);

      const errorDetail = error.response?.data?.detail || '';
      const status = error.response?.status;

      if (status === 401) {
        setIsAuthModalOpen(true);
      } else if (status === 403) {
        toast.error(errorDetail || "Ushbu amalni bajarish uchun huquqingiz yo'q.");
      } else if (status === 429) {
        if (errorDetail.includes('Request was throttled') || errorDetail.includes('seconds')) {
          const match = errorDetail.match(/\d+/);
          const waitTime = match ? match[0] : 'bir necha';
          toast.error(`Spamdan himoya: Iltimos, ${waitTime} soniyadan so'ng urinib ko'ring.`);
        } else {
          toast.error(errorDetail || 'Backend tekshiruvi: Iltimos, tugmani sekinroq bosing.');
        }
      } else {
        toast.error("Tarmoqda xatolik yuz berdi. Qaytadan urinib ko'ring.");
      }
    } finally {
      setIsFavoriting(false);
    }
  };

  const handleLike = async () => {
    if (!course || isLiking) return;
    const previousCourseState = { ...course };

    setCourse({
      ...course,
      is_liked: !course.is_liked,
      like_count: course.is_liked ? course.like_count - 1 : course.like_count + 1,
    });
    setIsLiking(true);

    try {
      const data = await courseDetailService.toggleLike(course.id);
      setCourse((prev) =>
        prev
          ? {
              ...prev,
              is_liked: data.is_liked,
              like_count: data.like_count,
            }
          : prev
      );
    } catch (error: any) {
      setCourse(previousCourseState);
      const errorDetail = error.response?.data?.detail || '';
      const status = error.response?.status;

      if (status === 401 || status === 403) {
        setIsAuthModalOpen(true);
      } else if (status === 429) {
        if (errorDetail.includes('Request was throttled') || errorDetail.includes('seconds')) {
          const match = errorDetail.match(/\d+/);
          const waitTime = match ? match[0] : 'bir necha';
          toast.error(
            `Spamdan ximoya Tizimi! Iltimos, ${waitTime} soniyadan so'ng urinib ko'ring.`
          );
        } else {
          toast.error(errorDetail || 'Juda tez bosdingiz! Iltimos biroz kuting.');
        }
      } else {
        toast.error("Nimadir xato ketdi. Iltimos qaytadan urinib ko'ring.");
      }
    } finally {
      setIsLiking(false);
    }
  };

  // API dan ma'lumot olish logikasi alohida funksiyaga ajratildi (Qayta ishlatish uchun)
  const fetchCourseData = useCallback(async () => {
    if (!courseSlug) return;
    try {
      setLoading(true);
      setError(null);
      const data = await courseDetailService.getCourseDetail(courseSlug);
      setCourse(data);

      if (viewTrackedRef.current !== courseSlug) {
        viewTrackedRef.current = courseSlug;
        // Fire-and-forget: hisoblagich ishlamasa ham sahifa ochilishiga xalaqit bermaydi.
        // Backend hisoblagan bo'lsa, ekrandagi sonni sahifa yangilanmasdan +1 qilamiz
        courseDetailService
          .trackView(data.id)
          .then((res) => {
            if (res.counted) {
              setCourse((prev) => (prev ? { ...prev, view_count: prev.view_count + 1 } : prev));
            }
          })
          .catch(() => {});
      }
    } catch (err: unknown) {
      const errorResponse = (err as any).response;
      const status = errorResponse?.status;
      const detail = errorResponse?.data?.detail;

      if (status === 429) {
        const match = detail?.match(/\d+/);
        const waitTime = match ? match[0] : 'bir necha';
        setError({
          message: `Juda ko'p so'rov yuborildi. Iltimos, serverga og'irlik tushmasligi uchun ${waitTime} soniya kuting.`,
          status: 429,
        });
      } else if (!errorResponse) {
        setError({
          message: "Server bilan aloqa o'rnatib bo'lmadi. Internet tarmog'ingizni tekshiring.",
          status: 0,
        });
      } else {
        setError({
          message: detail || "Kurs ma'lumotlarini yuklashda kutilmagan xatolik yuz berdi.",
          status,
        });
      }
    } finally {
      setLoading(false);
    }
  }, [courseSlug]);

  useEffect(() => {
    fetchCourseData();
  }, [fetchCourseData]);

  const openReportModal = () => setIsReportModalOpen(true);
  const closeReportModal = () => setIsReportModalOpen(false);

  return {
    course,
    error,
    loading,
    activeTab,
    setActiveTab,
    toggleFavorite,
    isReportModalOpen,
    openReportModal,
    closeReportModal,
    handleLike,
    isLiking,
    isAuthModalOpen,
    openAuthModal,
    closeAuthModal,
    updateCommentCount,
    isFavoriting,
    fetchCourseData,
  };
}
