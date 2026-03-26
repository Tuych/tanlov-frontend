// src/app/teacher/[id]/hooks/usePublicTeacherProfile.ts

import { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-hot-toast';
import { publicService } from '@/services/publicService';
import { PublicTeacherProfile, TeacherPublicCourse } from '@/types/public';

export interface ProfileErrorState {
  title: string;
  message: string;
  type: '429' | 'network' | '404' | 'other';
}

export const usePublicTeacherProfile = (id: string) => {
  const [teacher, setTeacher] = useState<PublicTeacherProfile | null>(null);
  const [profileLoading, setProfileLoading] = useState(true);

  const [courses, setCourses] = useState<TeacherPublicCourse[]>([]);
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [totalCourses, setTotalCourses] = useState(0);

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);

  const [error, setError] = useState<ProfileErrorState | null>(null);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  const fetchData = useCallback(async () => {
    if (!id) return;

    setProfileLoading(true);
    setCoursesLoading(true);
    setError(null);
    setPage(1);

    try {
      // Optimizatsiya: Profil va kurslarni parallel yuklaymiz (Kutish vaqti qisqaradi)
      const [profileData, coursesData] = await Promise.all([
        publicService.getTeacherProfile(id),
        publicService.getTeacherCourses(id, 1),
      ]);

      setTeacher(profileData);

      const data: any = coursesData;
      if (Array.isArray(data)) {
        setCourses(data);
        setTotalCourses(data.length);
        setHasMore(false);
      } else if (data && data.results) {
        setCourses(data.results);
        setTotalCourses(data.count);
        setHasMore(data.next !== null);
      } else {
        setCourses([]);
        setTotalCourses(0);
      }
    } catch (err: any) {
      console.error('Profilni yuklashda xatolik:', err);

      if (err.response?.status === 429) {
        setError({
          title: 'Limit oshib ketdi',
          message:
            "Siz qisqa vaqt ichida juda ko'p so'rov yubordingiz. Spamdan himoya tizimi ishga tushdi. Iltimos, birozdan so'ng qayta urinib ko'ring.",
          type: '429',
        });
      } else if (err.response?.status === 404) {
        setError({
          title: "O'qituvchi topilmadi",
          message: "Bunday o'qituvchi profili mavjud emas yoki tizimdan o'chirilgan.",
          type: '404',
        });
      } else if (!err.response) {
        setError({
          title: 'Aloqa uzildi',
          message: 'Internet ulanishini tekshiring yoki server ishlamayapti.',
          type: 'network',
        });
      } else {
        setError({
          title: 'Kutilmagan xatolik',
          message: "Ma'lumotlarni yuklashda muammo yuz berdi. Iltimos, qayta urinib ko'ring.",
          type: 'other',
        });
      }
    } finally {
      setProfileLoading(false);
      setCoursesLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const loadMoreCourses = useCallback(async () => {
    if (!hasMore || loadingMore) return;

    try {
      setLoadingMore(true);
      const nextPage = page + 1;
      const data: any = await publicService.getTeacherCourses(id, nextPage);

      if (data && data.results) {
        setCourses((prev) => [...prev, ...data.results]);
        setPage(nextPage);
        setHasMore(data.next !== null);
      }
    } catch (err: any) {
      console.error('Yana kurslarni yuklashda xatolik:', err);
      if (err.response?.status === 429) {
      toast.error("Limit oshib ketdi. Iltimos biroz kutib, keyin yana urinib ko'ring.", {
        duration: 4000,
        position: 'top-center',
      });
    } else {
      // Boshqa turdagi xatoliklar (masalan internet o'chib qolsa) uchun ham habar qo'shib ketamiz
      toast.error("Ma'lumotlarni yuklashda xatolik yuz berdi. Internetni tekshiring.", {
        duration: 4000,
        position: 'bottom-right',
      });
    }
    } finally {
      setLoadingMore(false);
    }
  }, [id, page, hasMore, loadingMore]);

  const openReportModal = () => setIsReportModalOpen(true);
  const closeReportModal = () => setIsReportModalOpen(false);

  return {
    teacher,
    contacts: teacher?.contacts || [],
    documents: teacher?.documents || [],
    courses,
    totalCourses,
    isCoursesLoading: coursesLoading,
    hasMore,
    loadingMore,
    loadMoreCourses,
    loading: profileLoading,
    error,
    refetch: fetchData,
    isReportModalOpen,
    openReportModal,
    closeReportModal,
  };
};
