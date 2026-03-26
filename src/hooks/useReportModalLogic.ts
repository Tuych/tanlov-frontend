// src/hooks/useReportModalLogic.ts
import { useState } from 'react';
import { reportService } from '@/services/reportService';
import { CreateReportPayload, ReportTargetType, ReportValidationErrors } from '@/types/report';
import { AxiosError } from 'axios';

interface UseReportModalLogicProps {
  targetId: number;
  reportType: ReportTargetType;
  onClose: () => void;
  onRequireAuth?: () => void;
}

export const useReportModalLogic = ({
  targetId,
  reportType,
  onClose,
  onRequireAuth,
}: UseReportModalLogicProps) => {
  const [text, setText] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState<ReportValidationErrors>({});
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    if (!text.trim()) {
      setErrors({ text: ["Shikoyat matni bo'sh bo'lishi mumkin emas."] });
      return;
    }

    try {
      setLoading(true);

      const payload: CreateReportPayload = {
        text: text.trim(),
        contact_info: contactInfo.trim() || undefined,
        reported_course: reportType === 'course' ? targetId : null,
        reported_user: reportType === 'user' ? targetId : null,
      };

      await reportService.createReport(payload);

      setSuccess(true);
    } catch (err: unknown) {
      if (err instanceof AxiosError && err.response) {
        const status = err.response.status;
        const data = err.response.data;

        if (status === 400) {
          setErrors(data as ReportValidationErrors);
        } else if (status === 429) {
          setErrors({
            detail: `Spam himoyasi: Juda ko'p shikoyat yubordingiz. Iltimos, keyinroq qayta urinib ko'ring.`,
          });
        } else if (status === 401 || status === 403) {
          if (onRequireAuth) {
            onRequireAuth();
          } else {
            setErrors({
              detail: "Sizda ushbu amalni bajarish uchun ruxsat yo'q. Iltimos, tizimga kiring.",
            });
          }
        } else {
          setErrors({
            detail: "Serverda xatolik yuz berdi. Iltimos, keyinroq qayta urinib ko'ring.",
          });
        }
      } else {
        setErrors({ detail: 'Tarmoq xatoligi. Internet aloqasini tekshiring.' });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setErrors({});
    setSuccess(false);
    setText('');
    setContactInfo('');
    onClose();
  };

  return {
    text,
    setText,
    contactInfo,
    setContactInfo,
    loading,
    errors,
    success,
    handleSubmit,
    handleClose,
  };
};
