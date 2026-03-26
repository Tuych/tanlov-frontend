// src/app/dashboard/teacher/courses/hooks/useTeacherCoursesLogic.ts

import { useState, useEffect } from 'react';
import { teacherService } from '@/services/teacherService';
import { DashboardCourse } from '@/types/course';
import toast from 'react-hot-toast';

export const useTeacherCoursesLogic = () => {
  const [courses, setCourses] = useState<DashboardCourse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [courseToDeleteId, setCourseToDeleteId] = useState<number | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchMyCourses = async (currentPage: number) => {
    try {
      setLoading(true);
      setError(null);
      const response = await teacherService.getMyCourses(currentPage);

      setCourses(response.results);
      setTotalCount(response.count);
      setTotalPages(response.total_pages);
    } catch (error) {
      console.error(error);
      setError("Kurslarni yuklashda server bilan aloqa uzildi. Iltimos, qaytadan urinib ko'ring.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyCourses(page);
  }, [page]);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
    }
  };

  const openDeleteModal = (id: number) => {
    setCourseToDeleteId(id);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setCourseToDeleteId(null);
  };

  const confirmDeleteCourse = async () => {
    if (!courseToDeleteId) return;
    try {
      setIsDeleting(true);
      await teacherService.deleteCourse(courseToDeleteId);

      toast.success("Kurs o'chirildi");

      if (courses.length === 1 && page > 1) {
        setPage((prev) => prev - 1);
      } else {
        fetchMyCourses(page);
      }
      closeDeleteModal();
    } catch (error) {
      toast.error('Xatolik yuz berdi');
    } finally {
      setIsDeleting(false);
    }
  };

  return {
    data: {
      courses,
      loading,
      error,
      pagination: { page, totalPages, totalCount, handlePageChange, fetchMyCourses },
    },
    modalState: {
      isOpen: isDeleteModalOpen,
      isDeleting,
      close: closeDeleteModal,
      confirm: confirmDeleteCourse,
    },
    actions: { openDeleteModal },
  };
};
