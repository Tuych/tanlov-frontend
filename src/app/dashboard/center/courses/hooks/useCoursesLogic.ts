// src/app/dashboard/center/courses/hooks/useCoursesLogic.ts
import { useState, useEffect, useCallback } from 'react';
import { centerService } from '@/services/centerService';
import { DashboardCourse } from '@/types/course';
import toast from 'react-hot-toast';

export const useCoursesLogic = () => {
  const [courses, setCourses] = useState<DashboardCourse[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const [error, setError] = useState<string | null>(null);

  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [courseToDeleteId, setCourseToDeleteId] = useState<number | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  const fetchMyCourses = useCallback(async (page: number) => {
    try {
      setLoading(true);
      setError(null);

      const response = await centerService.getCenterCourses(page);
      setCourses(response.results || []);
      setTotalPages(response.total_pages || 1);
    } catch (err: any) {
      if (err.response?.status === 429) {
        setError(
          "So'rovlar limiti oshib ketdi! Spam himoyasi ishga tushdi. Iltimos, birozdan so'ng qayta urinib ko'ring."
        );
      } else {
        setError(
          "Kurslar ro'yxatini yuklashda xatolik yuz berdi. Internet tarmog'ingizni tekshirib, qayta urinib ko'ring."
        );
      }
      console.error('Fetch courses error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // 2. Modalni OCHISH va YOPISH
  const openDeleteModal = (id: number) => {
    setCourseToDeleteId(id);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setCourseToDeleteId(null);
  };

  // 3. HAQIQIY O'CHIRISH
  const confirmDeleteCourse = async () => {
    if (!courseToDeleteId) return;
    try {
      setIsDeleting(true);
      await centerService.deleteCourse(courseToDeleteId);
      toast.success("Kurs muvaffaqiyatli o'chirildi");

      fetchMyCourses(currentPage);
      closeDeleteModal();
    } catch (err: any) {
      if (err.response?.status === 429) {
        toast.error("Limit oshib ketdi! Birozdan so'ng urinib ko'ring.");
      } else {
        toast.error("Kursni o'chirishda xatolik yuz berdi. Qayta urinib ko'ring.");
      }
      console.error('Delete course error:', err);
    } finally {
      setIsDeleting(false);
    }
  };

  // 4. Paginatsiya tugmasi bosilganda
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Sahifa birinchi marta yoki currentPage o'zgarganda yuklanadi
  useEffect(() => {
    fetchMyCourses(currentPage);
  }, [currentPage, fetchMyCourses]);

  return {
    courses,
    loading,
    error,
    pagination: {
      currentPage,
      totalPages,
      onPageChange: handlePageChange,
    },
    modalState: {
      isOpen: isDeleteModalOpen,
      isDeleting: isDeleting,
      close: closeDeleteModal,
      confirm: confirmDeleteCourse,
    },
    actions: {
      openDeleteModal,
      fetchMyCourses,
    },
  };
};
