// src/app/center/[id]/hooks/usePublicCenterProfile.ts
import { useState, useEffect, useCallback } from 'react';
import { publicService } from '@/services/publicService';
import { PublicCenterProfile, CenterPublicTeacher, TransformedContact } from '@/types/public';
import { DashboardCourse } from '@/types/course';
import { formatContact } from '@/utils/formatters';

export const usePublicCenterProfile = (id: string) => {
  const [profile, setProfile] = useState<PublicCenterProfile | null>(null);
  const [contacts, setContacts] = useState<TransformedContact[]>([]);

  const [teachers, setTeachers] = useState<CenterPublicTeacher[]>([]);
  const [teachersPage, setTeachersPage] = useState(1);
  const [hasMoreTeachers, setHasMoreTeachers] = useState(false);
  const [loadingTeachers, setLoadingTeachers] = useState(false);

  const [courses, setCourses] = useState<DashboardCourse[]>([]);
  const [coursesPage, setCoursesPage] = useState(1);
  const [hasMoreCourses, setHasMoreCourses] = useState(false);
  const [loadingCourses, setLoadingCourses] = useState(false);

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  const fetchInitialData = useCallback(async () => {
    if (!id) return;

    setLoading(true);
    setError(null);

    try {
      const [profileData, teachersData, coursesData] = await Promise.all([
        publicService.getCenterProfile(id),
        publicService.getCenterTeachers(id, 1),
        publicService.getCenterCourses(id, 1),
      ]);

      setProfile(profileData);
      if (profileData.contacts) {
        const formattedContacts = Object.entries(profileData.contacts).map(
          ([key, value], index) => {
            // Global formatter orqali chiroyli matn (value) va to'liq havola (link) ni olamiz
            const formatted = formatContact(key, String(value));

            return {
              id: `contact-${index}`,
              platform: key,
              value: formatted.value,
              link: formatted.link,
            };
          }
        );
        setContacts(formattedContacts);
      }

      setTeachers(teachersData.results);
      setHasMoreTeachers(!!teachersData.next);

      setCourses(coursesData.results);
      setHasMoreCourses(!!coursesData.next);
    } catch (err: any) {
      if (!err.response) {
        setError(
          "Server bilan aloqa yo'q yoki internetingiz o'chgan. Iltimos, ulanishni tekshiring."
        );
      } else if (err.response.status === 429) {
        const detailText = err.response.data?.detail || '';

        const match = detailText.match(/in (\d+) seconds/);

        if (match) {
          setError(
            `Juda ko'p urinishlar amalga oshirildi. Iltimos, ${match[1]} soniyadan so'ng qayta urinib ko'ring.`
          );
        } else {
          setError(
            "Tizimga juda ko'p so'rov yubordingiz. Iltimos, biroz kuting va qayta urinib ko'ring."
          );
        }
      } else {
        setError(
          err.response?.data?.detail || "Ma'lumotlarni yuklashda kutilmagan xatolik yuz berdi."
        );
      }
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchInitialData();
  }, [fetchInitialData]);

  // 2. O'qituvchilarni yana yuklash
  const loadMoreTeachers = useCallback(async () => {
    if (loadingTeachers || !hasMoreTeachers) return;
    try {
      setLoadingTeachers(true);
      const nextPage = teachersPage + 1;
      const data = await publicService.getCenterTeachers(id, nextPage);
      setTeachers((prev) => [...prev, ...data.results]);
      setTeachersPage(nextPage);
      setHasMoreTeachers(!!data.next);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingTeachers(false);
    }
  }, [id, teachersPage, hasMoreTeachers, loadingTeachers]);

  // 3. Kurslarni yana yuklash
  const loadMoreCourses = useCallback(async () => {
    if (loadingCourses || !hasMoreCourses) return;
    try {
      setLoadingCourses(true);
      const nextPage = coursesPage + 1;
      const data = await publicService.getCenterCourses(id, nextPage);
      setCourses((prev) => [...prev, ...data.results]);
      setCoursesPage(nextPage);
      setHasMoreCourses(!!data.next);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingCourses(false);
    }
  }, [id, coursesPage, hasMoreCourses, loadingCourses]);

  const openReportModal = () => setIsReportModalOpen(true);
  const closeReportModal = () => setIsReportModalOpen(false);

  return {
    profile,
    contacts,
    teachers,
    hasMoreTeachers,
    loadingTeachers,
    loadMoreTeachers,
    courses,
    hasMoreCourses,
    loadingCourses,
    loadMoreCourses,
    loading,
    error,
    isReportModalOpen,
    openReportModal,
    closeReportModal,
    refetch: fetchInitialData,
  };
};
