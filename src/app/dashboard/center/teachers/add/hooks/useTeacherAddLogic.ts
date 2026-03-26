// src/app/dashboard/center/teachers/add/hooks/useTeacherAddLogic.ts

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { centerService } from '@/services/centerService';
import { IAvailableTeacher, IPaginatedResponse } from '@/types/center';
import { toast } from 'react-hot-toast';

export const useTeacherAddLogic = () => {
  const router = useRouter();

  const [teachersData, setTeachersData] = useState<IPaginatedResponse<IAvailableTeacher> | null>(
    null
  );
  const [loading, setLoading] = useState<boolean>(false);
  const [query, setQuery] = useState<string>('');
  const [page, setPage] = useState<number>(1);
  const [searchError, setSearchError] = useState<string>('');
  const [fetchError, setFetchError] = useState<boolean>(false);

  const [selectedTeacherId, setSelectedTeacherId] = useState<number | null>(null);
  const [subject, setSubject] = useState<string>('');
  const [subjectError, setSubjectError] = useState<string>('');

  const [step, setStep] = useState<1 | 2>(1); // 1 = Qidiruv, 2 = OTP formasi
  const [otpCode, setOtpCode] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [otpError, setOtpError] = useState<string>('');

  const [inviteFatalError, setInviteFatalError] = useState<string | null>(null);
  const [verifyFatalError, setVerifyFatalError] = useState<string | null>(null);

  // 1. XATO TUZATILDI: Qaramliklar [query, page] olib tashlandi
  const fetchTeachers = useCallback(
    async (searchQuery: string, currentPage: number) => {
      setLoading(true);
      setFetchError(false);
      setSearchError('');
      try {
        const data = await centerService.getAvailableTeachers(searchQuery, currentPage);
        setTeachersData(data);
      } catch (error: any) {
        console.error(error);
        if (error.response?.status === 429) {
          toast.error("Spam himoyasi: Juda ko'p so'rov yubordingiz. Iltimos, biroz kuting.");
          return;
        }
        if (error.response?.status === 400 && error.response?.data?.q) {
          setSearchError(error.response.data.q[0]);
        } else {
          setFetchError(true);
          toast.error("O'qituvchilarni izlashda xatolik yuz berdi");
        }
      } finally {
        setLoading(false);
      }
    },
    [] // Endi bu funksiya hech qachon qayta yaratilmaydi
  );


  useEffect(() => {
    fetchTeachers('', 1);
  }, [fetchTeachers]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    if (searchError) setSearchError('');
  };

  const handleManualSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    setSelectedTeacherId(null);
    fetchTeachers(query, 1);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    fetchTeachers(query, newPage);
  };

  // --- 1-QADAM: TAKLIF YUBORISH ---
  const handleSendInvite = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedTeacherId) {
      toast.error("Iltimos, o'qituvchini tanlang");
      return;
    }

    if (!subject.trim()) {
      setSubjectError("Frontend: Yo'nalishni kiritish majburiy");
      return;
    }
    if (subject.length > 100) {
      setSubjectError("Frontend: Yo'nalish nomi 100 ta belgidan oshmasligi kerak");
      return;
    }

    setSubmitting(true);
    setInviteFatalError(null); // Xatolikni tozalaymiz
    const loadingToast = toast.loading('Taklif kodi yuborilmoqda...');

    try {
      await centerService.sendTeacherInvite({
        teacher_id: selectedTeacherId,
        subject: subject.trim(),
      });

      toast.success("Kod o'qituvchi emailiga yuborildi!", { id: loadingToast });
      setStep(2);
    } catch (error: any) {
      toast.dismiss(loadingToast); // Loadingni o'chiramiz

      // 1. Internet uzilishi yoki Server (500+) xatoliklari
      if (!error.response || error.response.status >= 500) {
        setInviteFatalError(
          "Server bilan bog'lanishda xatolik yuz berdi yoki internetingiz uzildi. Iltimos, tarmog'ingizni tekshirib qayta urinib ko'ring."
        );
        return;
      }

      // 2. Spam himoyasi (429)
      if (error.response?.status === 429) {
        setInviteFatalError(
          "Spam himoyasi ishga tushdi: 1 daqiqada ko'pi bilan 5 ta taklif yuborishingiz mumkin. Iltimos, xavfsizlik yuzasidan biroz kutib turing."
        );
        return;
      }

      // 3. Oddiy Backend Validatsiya xatolari
      const errorData = error.response?.data;
      if (errorData?.subject) {
        setSubjectError(errorData.subject[0]);
        toast.error("Ma'lumotni tekshirib qayta kiriting");
      } else {
        const errorMsg = errorData?.detail || 'Taklif yuborishda xatolik yuz berdi';
        toast.error(errorMsg);
      }
    } finally {
      setSubmitting(false);
    }
  };

  // --- 2-QADAM: KODNI TASDIQLASH (LIMIT VA XIMOYA BILAN) ---
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setOtpError('');

    if (!selectedTeacherId || otpCode.length !== 6) {
      toast.error("Iltimos, 6 xonali kodni to'g'ri kiriting");
      return;
    }

    setSubmitting(true);
    setVerifyFatalError(null);
    const loadingToast = toast.loading('Kod tekshirilmoqda...');

    try {
      await centerService.verifyTeacherInvite({
        teacher_id: selectedTeacherId,
        code: otpCode,
      });

      toast.success("O'qituvchi muvaffaqiyatli biriktirildi!", { id: loadingToast });
      router.push('/dashboard/center/teachers');
    } catch (error: any) {
      toast.dismiss(loadingToast);

      if (!error.response || error.response.status >= 500) {
        setVerifyFatalError(
          "Server ishlamay qoldi yoki internet tarmog'ingizda uzilish yuz berdi. Iltimos, ulanishni tekshirib, qayta urinib ko'ring."
        );
        return;
      }

      if (error.response?.status === 429) {
        setVerifyFatalError(
          "Spam himoyasi: Juda ko'p urinish amalga oshirildi. Iltimos, biroz kuting."
        );
        return;
      }

      const errorData = error.response?.data;
      const errorCode = errorData?.code;
      const errorMsg = errorData?.detail || "Kod noto'g'ri yoki yaroqsiz";

      if (errorCode === 'process_failed') {
        toast.error(errorMsg, { duration: 6000 });
        setOtpCode('');
        setStep(1);
        return;
      }

      setOtpError(errorMsg);
    } finally {
      setSubmitting(false);
    }
  };

  const selectedTeacherEmail =
    teachersData?.results.find((t) => t.id === selectedTeacherId)?.email || 'elektron';

  return {
    step,
    setStep,
    teachersData,
    loading,
    query,
    selectedTeacherId,
    subject,
    otpCode,
    submitting,
    page,
    handleSearchChange,
    handleManualSearch,
    handlePageChange,
    setSelectedTeacherId,
    setSubject,
    setOtpCode,
    handleSendInvite,
    handleVerifyOtp,
    subjectError,
    setSubjectError,
    searchError,
    fetchError,
    fetchTeachers,
    otpError,
    setOtpError,
    inviteFatalError,
    setInviteFatalError,
    verifyFatalError,
    setVerifyFatalError,
    selectedTeacherEmail,
  };
};
