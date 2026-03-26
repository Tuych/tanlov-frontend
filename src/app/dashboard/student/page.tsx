// src/app/dashboard/student/page.tsx

'use client';

import React, { useState, useEffect, useCallback } from 'react';
import StudentProfileInfo from '@/components/dashboard/student/ProfileInfo';
import ProfileInfoSkeleton from '@/components/ui/skeletons/ProfileInfoSkeleton';
import AlertMessage from '@/components/ui/AlertMessage';
import { studentService } from '@/services/studentService';
import { StudentProfile } from '@/types/student';

interface ErrorState {
  title: string;
  message: string;
}

export default function StudentDashboardPage() {
  const [data, setData] = useState<StudentProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<ErrorState | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await studentService.getProfileData();
      setData(res);
    } catch (err: any) {
      if (!navigator.onLine || err.code === 'ERR_NETWORK' || err.message === 'Network Error') {
        setError({
          title: 'Aloqa uzildi',
          message:
            "Internetga ulanishda muammo bor yoki server ishlamayapti. Iltimos, tarmog'ingizni tekshirib qayta urinib ko'ring.",
        });
      } else if (err.response?.status === 429) {
        setError({
          title: 'Limitdan oshib ketdi',
          message:
            "Siz qisqa vaqt ichida juda ko'p so'rov yubordingiz. Iltimos, biroz kutib turing va qayta urinib ko'ring.",
        });
      } else if (err.response?.status >= 500) {
        setError({
          title: 'Server xatoligi',
          message: 'Tizimda muammo yuz berdi. Dasturchilarimiz buni tez orada tuzatishadi.',
        });
      } else {
        setError({
          title: "Ma'lumot topilmadi",
          message: "Profil ma'lumotlarini yuklashda xatolik yuz berdi.",
        });
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl">
        <p> Student profile</p>
        <ProfileInfoSkeleton />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-5xl pt-6">
        <p> Student profile</p>
        <AlertMessage
          title={error.title}
          message={error.message}
          onRetry={fetchData} //
        />
      </div>
    );
  }

  // Ma'lumot muvaffaqiyatli kelganda
  return (
    <div className="mx-auto max-w-5xl space-y-6">{data && <StudentProfileInfo data={data} />}</div>
  );
}
