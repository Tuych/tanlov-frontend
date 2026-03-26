// src/app/student/[id]/hooks/usePublicStudentProfile.ts
'use client';
import { useState, useEffect, useCallback } from 'react';
import { publicService } from '@/services/publicService';
import { StudentPublicProfile } from '@/types/public';

interface ErrorState {
  title: string;
  message: string;
}

export const usePublicStudentProfile = (profileId: number) => {
  const [data, setData] = useState<StudentPublicProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<ErrorState | null>(null);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isBioExpanded, setIsBioExpanded] = useState<boolean>(false);

  const toggleBio = () => setIsBioExpanded((prev) => !prev);

  const openReportModal = () => setIsReportModalOpen(true);
  const closeReportModal = () => setIsReportModalOpen(false);

  const fetchProfile = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await publicService.getStudentProfile(profileId);
      setData(res);
    } catch (err: any) {
      if (!navigator.onLine || err.code === 'ERR_NETWORK') {
        setError({
          title: 'Aloqa uzildi',
          message:
            "Internetga ulanishda muammo bor yoki server ishlamayapti. Iltimos, qayta urinib ko'ring.",
        });
      } else if (err.response?.status === 429) {
        setError({
          title: 'Limitdan oshib ketdi',
          message:
            "Siz qisqa vaqt ichida juda ko'p so'rov yubordingiz. Iltimos, biroz kutib turing.",
        });
      } else if (err.response?.status === 404) {
        setError({
          title: 'Profil topilmadi',
          message: 'Kechirasiz, ushbu foydalanuvchi mavjud emas yoki profil yashiringan.',
        });
      } else if (err.response?.status >= 500) {
        setError({
          title: 'Server xatoligi',
          message: 'Tizimda muammo yuz berdi. Dasturchilarimiz buni tez orada tuzatishadi.',
        });
      } else {
        setError({
          title: 'Xatolik',
          message: "Ma'lumotlarni yuklashda kutilmagan xatolik yuz berdi.",
        });
      }
    } finally {
      setLoading(false);
    }
  }, [profileId]);

  useEffect(() => {
    if (profileId) {
      fetchProfile();
    }
  }, [profileId, fetchProfile]);

  return {
    data,
    loading,
    error,
    isBioExpanded,
    toggleBio,
    retryFetch: fetchProfile,
    isReportModalOpen,
    openReportModal,
    closeReportModal,
  };
};
