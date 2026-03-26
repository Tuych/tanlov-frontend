'use client';

import React, { useState, useEffect, useCallback } from 'react';
import ProfileInfo from '@/components/dashboard/center/ProfileInfo';
import { centerService } from '@/services/centerService';
import { CenterProfile } from '@/types/center';
import toast from 'react-hot-toast';

import AlertMessage from '@/components/ui/AlertMessage';
import ProfileInfoSkeleton from '@/components/ui/skeletons/ProfileInfoSkeleton';

export default function CenterDashboardPage() {
  const [centerData, setCenterData] = useState<CenterProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const [fetchError, setFetchError] = useState<string | null>(null);

  // 1. API dan ma'lumotlarni tortish funksiyasi
  const fetchCenterInfo = useCallback(async () => {
    try {
      setLoading(true);
      setFetchError(null);

      const data = await centerService.getProfileData();
      setCenterData(data);
    } catch (error: any) {
      if (error.response?.status === 429) {
        setFetchError(
          "So'rovlar limiti oshib ketdi! Spam himoyasi ishga tushdi. Iltimos, birozdan so'ng qayta urinib ko'ring."
        );
      } else {
        setFetchError(
          "Server bilan bog'lanishda muammo yuzaga keldi yoki ma'lumot topilmadi. Iltimos, qayta urinib ko'ring."
        );
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCenterInfo();
  }, [fetchCenterInfo]);

  return (
    <div className="mx-auto max-w-5xl p-4 pb-10 md:p-0">
      {loading ? (
        <ProfileInfoSkeleton />
      ) : fetchError ? (
        <div className="mt-10">
          <AlertMessage
            title={fetchError.includes('Spam') ? 'Limitdan oshib ketildi' : 'Aloqa uzildi'}
            message={fetchError}
            onRetry={fetchCenterInfo}
          />
        </div>
      ) : (
        <div className="space-y-6">
          {centerData && <ProfileInfo data={centerData} onRefresh={fetchCenterInfo} />}
        </div>
      )}
    </div>
  );
}
