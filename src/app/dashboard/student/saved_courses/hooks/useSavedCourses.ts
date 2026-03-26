// src/app/dashboard/student/saved_courses/hooks/useSavedCourses.ts
import { useState, useEffect, useCallback } from 'react';
import { studentService } from '@/services/studentService';
import { courseDetailService } from '@/services/courseDetailService';
import { FavoriteCourse } from '@/types/course';
import toast from 'react-hot-toast';

export function useSavedCourses() {
  const [courses, setCourses] = useState<FavoriteCourse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);

  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    courseId: null as number | null,
    isDeleting: false,
  });

  const fetchCourses = useCallback(async (pageNumber = 1, isLoadMore = false) => {
    if (!isLoadMore) {
      setLoading(true);
      setError(null);
    } else {
      setLoadingMore(true);
    }

    try {
      const data = await studentService.getSavedCourses(pageNumber);

      if (isLoadMore) {
        setCourses((prev) => [...prev, ...data.results]);
      } else {
        setCourses(data.results);
      }

      setHasMore(!!data.next);
      setPage(pageNumber);
    } catch (err: any) {
      if (!navigator.onLine || err.message === 'Network Error') {
        setError("Internet tarmog'i bilan aloqa yo'q. Iltimos, ulanishni tekshiring.");
      } else if (err?.response?.status === 429) {
        setError(
          "Juda ko'p so'rov yuborildi. Iltimos, birozdan so'ng qayta urinib ko'ring (Spam himoyasi)."
        );
      } else if (err?.response?.status >= 500) {
        setError("Serverda xatolik yuz berdi. Iltimos, keyinroq qayta urinib ko'ring.");
      } else {
        setError('Kurslarni yuklashda kutilmagan xatolik yuz berdi.');
      }
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    fetchCourses(1);
  }, [fetchCourses]);

  const loadMore = () => {
    if (!loadingMore && hasMore) {
      fetchCourses(page + 1, true);
    }
  };

  // Qayta urinish funksiyasi
  const handleRetry = () => {
    fetchCourses(1, false);
  };

  const openDeleteModal = (id: number) => {
    setDeleteModal({ ...deleteModal, isOpen: true, courseId: id });
  };

  const closeDeleteModal = () => {
    setDeleteModal({ ...deleteModal, isOpen: false, courseId: null });
  };

  const confirmRemove = async () => {
    const idToDelete = deleteModal.courseId;
    if (!idToDelete) return;
    setDeleteModal((prev) => ({ ...prev, isDeleting: true }));

    try {
      await courseDetailService.toggleFavorite(idToDelete);
      setCourses((prev) => prev.filter((c) => c.id !== idToDelete));
      toast.success('Kurs saqlanganlardan olib tashlandi');
    } catch (error) {
      toast.error("O'chirishda xatolik yuz berdi");
    } finally {
      setDeleteModal({ isOpen: false, courseId: null, isDeleting: false });
    }
  };

  return {
    courses,
    loading,
    error,
    hasMore,
    loadingMore,
    actions: {
      loadMore,
      handleRetry,
      openDeleteModal,
    },
    modalState: {
      isOpen: deleteModal.isOpen,
      isDeleting: deleteModal.isDeleting,
      close: closeDeleteModal,
      confirm: confirmRemove,
    },
  };
}
