import { useState, useEffect, useCallback } from 'react';
import { AxiosError } from 'axios';
import { reportService } from '@/services/reportService';
import { ComplaintType } from '@/types/report';
import toast from 'react-hot-toast';

interface ErrorState {
  title: string;
  message: string;
}

export const useStudentComplaints = () => {
  const [complaints, setComplaints] = useState<ComplaintType[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<ErrorState | null>(null);

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    id: null as number | null,
    isDeleting: false,
  });

  const fetchComplaints = useCallback(async (pageNumber: number = 1) => {
    try {
      if (pageNumber === 1) {
        setLoading(true);
        setError(null);
      } else {
        setLoadingMore(true);
      }

      // API qat'iy services papkasidan chaqirilmoqda
      const data = await reportService.getMyComplaints(pageNumber);

      if (pageNumber === 1) {
        setComplaints(data.results);
      } else {
        setComplaints((prev) => [...prev, ...data.results]);
      }

      setHasMore(!!data.next);
    } catch (err: unknown) {
      const axiosError = err as AxiosError<{ detail?: string }>;

      if (pageNumber === 1) {
        if (!axiosError.response) {
          setError({
            title: 'Tarmoq xatosi',
            message: 'Internetga ulanishda uzilish yuz berdi yoki server ishlamayapti.',
          });
        } else if (axiosError.response.status === 429) {
          setError({
            title: 'Taqiq (Limit)',
            message:
              "Siz juda ko'p so'rov yubordingiz (Spam himoyasi). Iltimos, birozdan so'ng qayta urinib ko'ring.",
          });
        } else if (axiosError.response.status >= 500) {
          setError({
            title: 'Server xatosi',
            message:
              'Serverda vaqtinchalik nosozlik yuz berdi. Dasturchilarimiz buni tuzatishmoqda.',
          });
        } else {
          setError({
            title: 'Xatolik',
            message: axiosError.response?.data?.detail || 'Kutilmagan xatolik yuz berdi.',
          });
        }
      } else {
        // Paginatsiya vaqtida xatolik bo'lsa, butun sahifani buzmasdan faqat toast ko'rsatamiz
        toast.error(axiosError.response?.data?.detail || 'Yana yuklashda xatolik yuz berdi');
      }
    } finally {
      if (pageNumber === 1) setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    fetchComplaints(1);
  }, [fetchComplaints]);

  const loadMore = () => {
    if (!loadingMore && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchComplaints(nextPage);
    }
  };

  const openDeleteModal = (id: number) => {
    setDeleteModal({ isOpen: true, id, isDeleting: false });
  };

  const closeDeleteModal = () => {
    setDeleteModal({ isOpen: false, id: null, isDeleting: false });
  };

  const confirmDelete = async () => {
    if (!deleteModal.id) return;

    try {
      setDeleteModal((prev) => ({ ...prev, isDeleting: true }));
      await reportService.deleteComplaint(deleteModal.id);

      setComplaints((prev) => prev.filter((c) => c.id !== deleteModal.id));
      toast.success('Shikoyat muvaffaqiyatli bekor qilindi');
      closeDeleteModal();
    } catch (err: unknown) {
      const axiosError = err as AxiosError<{ detail?: string }>;
      toast.error(axiosError.response?.data?.detail || "O'chirishda xatolik yuz berdi");
      setDeleteModal((prev) => ({ ...prev, isDeleting: false }));
    }
  };

  return {
    complaints,
    loading,
    loadingMore,
    hasMore,
    error,
    actions: {
      loadMore,
      retryFetch: () => fetchComplaints(1),
      openDeleteModal,
    },
    modalState: {
      isOpen: deleteModal.isOpen,
      close: closeDeleteModal,
      confirm: confirmDelete,
      isDeleting: deleteModal.isDeleting,
    },
  };
};
