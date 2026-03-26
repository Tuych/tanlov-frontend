// src/app/dashboard/teacher/page.tsx

'use client';
import React, { useState, useEffect } from 'react';
import TeacherProfileInfo from '@/components/dashboard/teacher/TeacherProfileInfo';
import toast from 'react-hot-toast';
import { teacherService } from '@/services/teacherService';
import { TeacherProfile } from '@/types/teacher';
import AlertMessage from '@/components/ui/AlertMessage';

export default function TeacherDashboardPage() {
  const [teacherData, setTeacherData] = useState<TeacherProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTeacherInfo = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await teacherService.getProfileData();
      setTeacherData(data);
    } catch (error) {
      setError(
        "Profil ma'lumotlarini yuklashda xatolik yuz berdi. Iltimos, internet aloqangizni tekshiring."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeacherInfo();
  }, []);

  return (
    <div className="mx-auto max-w-5xl rounded-xl border border-gray-200 p-4 shadow-sm md:p-0">
      {error ? (
        <AlertMessage message={error} onRetry={fetchTeacherInfo} />
      ) : loading ? (
        <TeacherProfileInfo data={{} as TeacherProfile} isLoading={true} />
      ) : teacherData ? (
        <TeacherProfileInfo data={teacherData} isLoading={false} refreshData={fetchTeacherInfo} />
      ) : null}
    </div>
  );
}
