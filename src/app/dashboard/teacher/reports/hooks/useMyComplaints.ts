// src/app/dashboard/teacher/reports/useMyComplaints.ts

import { useState, useEffect, useCallback } from 'react';
import { reportService } from '@/services/reportService';
import { ComplaintType } from '@/types/report';
import toast from 'react-hot-toast';

export function useMyComplaints() {
  const [reports, setReports] = useState<ComplaintType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [page, setPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(false);
  const [isFetchingMore, setIsFetchingMore] = useState<boolean>(false);

  const [deleteModal, setDeleteModal] = useState<{
    isOpen: boolean;
    id: number | null;
    isDeleting: boolean;
  }>({
    isOpen: false,
    id: null,
    isDeleting: false,
  });

  const fetchReports = useCallback(async (currentPage: number, isLoadMore = false) => {
    try {
      if (isLoadMore) {
        setIsFetchingMore(true);
      } else {
        setLoading(true);
      }
      setError(null);

      const data = await reportService.getMyComplaints(currentPage);

      if (isLoadMore) {
        setReports((prev) => [...prev, ...data.results]);
      } else {
        setReports(data.results);
      }

      setHasMore(!!data.next);
    } catch (err: any) {
      console.error('Shikoyatlarni yuklashda xatolik:', err);

      if (err.response?.status === 429) {
        setError(
          "Siz juda ko'p so'rov yubordingiz. Iltimos, birozdan so'ng qayta urinib ko'ring (Spam himoyasi)."
        );
      } else if (err.response?.status >= 500) {
        setError("Serverda vaqtinchalik nosozlik yuz berdi. Iltimos, qaytadan urinib ko'ring.");
      } else if (err.message === 'Network Error' || err.code === 'ERR_NETWORK') {
        setError(
          "Internet aloqasida muammo bor. Iltimos, ulanishni tekshirib qayta urinib ko'ring."
        );
      } else {
        setError(
          "Ma'lumotlarni yuklashda kutilmagan xatolik yuz berdi. Iltimos, qayta urinib ko'ring."
        );
      }
    } finally {
      setLoading(false);
      setIsFetchingMore(false);
    }
  }, []);

  useEffect(() => {
    fetchReports(1);
  }, [fetchReports]);

  const loadMore = () => {
    if (!isFetchingMore && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchReports(nextPage, true);
    }
  };

  const retryFetch = () => {
    setPage(1);
    fetchReports(1);
  };

  // O'chirish amallari
  const openDeleteModal = (id: number) => setDeleteModal({ isOpen: true, id, isDeleting: false });
  const closeDeleteModal = () => setDeleteModal({ isOpen: false, id: null, isDeleting: false });

  const confirmDelete = async () => {
    if (deleteModal.id === null) return;

    try {
      setDeleteModal((prev) => ({ ...prev, isDeleting: true }));
      await reportService.deleteComplaint(deleteModal.id); // [cite: 96]

      setReports((prev) => prev.filter((report) => report.id !== deleteModal.id));
      toast.success("Shikoyat muvaffaqiyatli o'chirildi");
      closeDeleteModal();
    } catch (err) {
      console.error("O'chirishda xatolik:", err);
      toast.error("Shikoyatni o'chirishda xatolik yuz berdi");
      setDeleteModal((prev) => ({ ...prev, isDeleting: false }));
    }
  };

  return {
    reports,
    loading,
    error,
    hasMore,
    isFetchingMore,
    loadMore,
    retryFetch,
    modalState: {
      ...deleteModal,
      close: closeDeleteModal,
      confirm: confirmDelete,
    },
    actions: {
      openDeleteModal,
    },
  };
}
