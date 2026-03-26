import { useState, useEffect, useCallback } from 'react';
import { centerService } from '@/services/centerService';
import toast from 'react-hot-toast';

export const useTeachersLogic = () => {
  const [teachers, setTeachers] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);


  const [teacherToDelete, setTeacherToDelete] = useState<number | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  // 1. Ro'yxatni yuklash (Paginatsiya va Error Handling)
  const fetchTeachers = useCallback(async (currentPage: number) => {
    try {
      setLoading(true);
      setError(null);

      const data = await centerService.getMyTeachers(currentPage);

      if (data && data.results) {
        setTeachers(data.results);
        // Backend qaytargan tayyor sahifalar sonini ishlatamiz
        setTotalPages(data.total_pages || 1);
      } else {
        setTeachers(Array.isArray(data) ? data : []);
        setTotalPages(1);
      }
    } catch (err: any) {
      if (err.response?.status === 429) {
        setError(
          "So'rovlar limiti oshib ketdi! Spam himoyasi ishga tushdi. Iltimos, birozdan so'ng qayta urinib ko'ring."
        );
      } else {
        setError(
          "O'qituvchilar ro'yxatini yuklashda xatolik yuz berdi. Internet tarmog'ingizni tekshirib, qayta urinib ko'ring."
        );
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTeachers(page);
  }, [page, fetchTeachers]);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  // 2. O'chirish logikasi
  const openDeleteModal = (id: number) => setTeacherToDelete(id);
  const closeDeleteModal = () => setTeacherToDelete(null);

  const confirmDelete = async () => {
    if (!teacherToDelete) return;
    try {
      setIsDeleting(true);
      await centerService.removeTeacher(teacherToDelete);
      setTeachers((prev) => prev.filter((t) => t.id !== teacherToDelete));
      toast.success("O'qituvchi muvaffaqiyatli o'chirildi");
      closeDeleteModal();
    } catch (err: any) {
      console.error(err);
      toast.error("O'chirishda xatolik yuz berdi");
    } finally {
      setIsDeleting(false);
    }
  };

  return {
    teachers,
    loading,
    error,
    page,
    totalPages,
    handlePageChange,
    fetchTeachers,
    teacherToDelete,
    isDeleting,
    openDeleteModal,
    closeDeleteModal,
    confirmDelete,
  };
};
