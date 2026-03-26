// src/app/courses/hooks/useDiscoveryLogic.ts
import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { discoveryService } from '@/services/discoveryService';
import { DiscoveryCourse } from '@/types/discovery';
import toast from 'react-hot-toast';

interface ErrorState {
  title: string;
  message: string;
}

export const useDiscoveryLogic = () => {
  const router = useRouter();

  const [courses, setCourses] = useState<DiscoveryCourse[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [error, setError] = useState<ErrorState | null>(null);
  const [nextUrl, setNextUrl] = useState<string | null>(null);

  const extractCursor = (url: string | null): string | null => {
    if (!url) return null;
    try {
      const urlObj = new URL(url);
      return urlObj.searchParams.get('cursor');
    } catch (e) {
      return null;
    }
  };

  const fetchInitialCourses = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await discoveryService.getFeed();
      setCourses(response.results);
      setNextUrl(response.next);
    } catch (err: any) {
      console.error('Kurslarni yuklashda xatolik:', err);

      if (!navigator.onLine) {
        setError({
          title: "Internet aloqasi yo'q",
          message: 'Qurilmangiz internetga ulanmagan. Iltimos, ulanishni tekshiring.',
        });
      } else if (axios.isAxiosError(err)) {
        if (err.code === 'ERR_NETWORK' || !err.response) {
          setError({
            title: "Server bilan aloqa yo'q",
            message:
              "Hozirda serverda texnik ishlar olib borilmoqda. Iltimos, birozdan so'ng qayta urinib ko'ring.",
          });
        } else if (err.response?.status === 429) {
          setError({
            title: 'Limitdan oshdi',
            message:
              "Juda ko'p so'rov yuborildi. Iltimos, spam himoyasi tufayli birozdan so'ng qayta urinib ko'ring.",
          });
        } else if (err.response?.status && err.response.status >= 500) {
          setError({
            title: 'Server xatosi',
            message:
              "Backendda vaqtincha nosozlik yuz berdi. Dasturchilarimiz buni to'g'irlashmoqda.",
          });
        } else {
          setError({
            title: 'Aloqa uzildi',
            message: "Ma'lumotlarni yuklashda kutilmagan xatolik yuz berdi.",
          });
        }
      } else {
        setError({
          title: 'Kutilmagan xatolik',
          message: "Noma'lum xatolik yuz berdi. Iltimos qayta urinib ko'ring.",
        });
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchInitialCourses();
  }, [fetchInitialCourses]);

  const loadMore = async () => {
    if (!nextUrl || loadingMore) return;
    const cursorParam = extractCursor(nextUrl);
    if (!cursorParam) return;

    setLoadingMore(true);
    try {
      const response = await discoveryService.getFeed(cursorParam);
      setCourses((prev) => {
        const newCourses = response.results.filter(
          (newCourse) => !prev.some((oldCourse) => oldCourse.id === newCourse.id)
        );
        return [...prev, ...newCourses];
      });
      setNextUrl(response.next);
    } catch (err) {
      console.error('Keyingi sahifani yuklashda xatolik:', err);
      toast.error("Tarmoqda xatolik: Yangi kurslarni yuklab bo'lmadi.");
    } finally {
      setLoadingMore(false);
    }
  };

  const handleSearch = (query: string) => {
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return {
    courses,
    loading,
    loadingMore,
    error,
    hasNextPage: !!nextUrl,
    loadMore,
    handleSearch,
    retry: fetchInitialCourses,
  };
};
