import { useState, useCallback, useEffect } from 'react';
import toast from 'react-hot-toast';
import { reportService } from '@/services/reportService';
import { ComplaintType } from '@/types/report';

export const useMyComplaints = () => {
  const [reports, setReports] = useState<ComplaintType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);

  const [error, setError] = useState<{ message: string; is429: boolean } | null>(null);

  const [page, setPage] = useState<number>(1);
  const [hasNext, setHasNext] = useState<boolean>(false);

  const [modalState, setModalState] = useState<{ isOpen: boolean; idToDelete: number | null }>({
    isOpen: false,
    idToDelete: null,
  });

  const fetchReports = useCallback(async (pageNum: number = 1, isLoadMore: boolean = false) => {
    if (isLoadMore) {
      setLoadingMore(true);
    } else {
      setLoading(true);
      setError(null);
    }

    try {
      const data = await reportService.getMyComplaints(pageNum);

      if (isLoadMore) {
        setReports((prev) => [...prev, ...data.results]);
      } else {
        setReports(data.results);
      }

      setHasNext(!!data.next);
      setPage(pageNum);
      setError(null);
    } catch (err: any) {
      console.error('Shikoyatlarni yuklashda xatolik:', err);

      let errorMsg =
        "Server bilan bog'lanishda muammo yuzaga keldi. Iltimos, qayta urinib ko'ring.";
      let is429 = false;

      if (!err.response) {
        errorMsg = "Internet tarmog'ida muammo mavjud. Ulanishni tekshiring.";
      } else if (err.response.status === 429) {
        errorMsg =
          "Spam himoyasi: Siz juda ko'p so'rov yubordingiz. Iltimos, birozdan so'ng qayta urinib ko'ring.";
        is429 = true;
      } else if (err.response.status >= 500) {
        errorMsg = "Serverda vaqtinchalik nosozlik yuz berdi. Keyinroq qayta urinib ko'ring.";
      }

      if (isLoadMore) {
        toast.error(errorMsg);
      } else {
        setError({ message: errorMsg, is429 });
      }
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    fetchReports(1);
  }, [fetchReports]);

  const handleLoadMore = () => {
    if (hasNext && !loadingMore) {
      fetchReports(page + 1, true);
    }
  };

  const handleRetry = () => {
    fetchReports(1);
  };

  const confirmDelete = (id: number) => {
    setModalState({ isOpen: true, idToDelete: id });
  };

  const handleDelete = async () => {
    if (!modalState.idToDelete) return;

    try {
      await reportService.deleteComplaint(modalState.idToDelete);
      setReports((prev) => prev.filter((r) => r.id !== modalState.idToDelete));
      toast.success("Shikoyat muvaffaqiyatli o'chirildi");
    } catch (err: any) {
      toast.error("O'chirishda xatolik yuz berdi");
      console.error('Delete error:', err);
    } finally {
      setModalState({ isOpen: false, idToDelete: null });
    }
  };

  const cancelDelete = () => {
    setModalState({ isOpen: false, idToDelete: null });
  };

  return {
    reports,
    loading,
    loadingMore,
    hasNext,
    error,
    modalState,
    actions: {
      handleLoadMore,
      handleRetry,
      confirmDelete,
      handleDelete,
      cancelDelete,
    },
  };
};
