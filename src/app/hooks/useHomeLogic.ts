import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { commonService } from '@/services/commonService';
import { formatStatNumber } from '@/utils/formatters';
import { ErrorState } from '@/types/common';

interface DisplayStats {
  coursesCount: string;
  teachersAndCentersCount: string;
  studentsCount: string;
  dailyAvgVisitors: string;
}

export const useHomeLogic = () => {
  const router = useRouter();
  const [stats, setStats] = useState<DisplayStats | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<ErrorState | null>(null);

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await commonService.getLandingStatistics();

      const combinedTeachersCenters = data.teachers_count + data.centers_count;

      setStats({
        coursesCount: formatStatNumber(data.courses_count),
        teachersAndCentersCount: formatStatNumber(combinedTeachersCenters),
        studentsCount: formatStatNumber(data.students_count),
        dailyAvgVisitors: formatStatNumber(data.daily_avg_visitors),
      });
    } catch (err: unknown) {
      console.error('Statistikani yuklashda xatolik:', err);

      if (axios.isAxiosError(err)) {
        if (!err.response) {
          setError({
            title: 'Tarmoq xatoligi',
            message: 'Internetga ulanishda muammo yuz berdi. Iltimos, aloqani tekshiring.',
          });
        } else if (err.response.status === 429) {
          setError({
            title: "So'rovlar limiti",
            message: "Juda ko'p so'rov yuborildi. Iltimos, biroz kuting va qayta urinib ko'ring.",
          });
        } else if (err.response.status >= 500) {
          setError({
            title: 'Server nosozligi',
            message:
              "Tizimda vaqtincha uzilish yuz berdi. Dasturchilarimiz buni tez orada to'g'irlashadi.",
          });
        } else {
          setError({
            title: 'Xatolik yuz berdi',
            message: "Ma'lumotlarni yuklashda kutilmagan xato yuzaga keldi.",
          });
        }
      } else {
        setError({ title: 'Xatolik', message: "Noma'lum xato yuz berdi." });
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const handleSearchNavigation = (query: string) => {
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  return {
    handleSearchNavigation,
    stats,
    loading,
    error,
    retry: fetchStats,
  };
};
