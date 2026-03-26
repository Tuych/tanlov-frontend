// src/app/dashboard/center/hooks/useCenterDocuments.ts
import { useState } from 'react';
import toast from 'react-hot-toast';
import { centerService } from '@/services/centerService';

interface UseCenterDocumentsProps {
  onRefresh: () => void;
}

export const useCenterDocuments = ({ onRefresh }: UseCenterDocumentsProps) => {
  const [isUploading, setIsUploading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleUploadDocument = async (formData: FormData) => {
    setIsUploading(true);
    try {
      await centerService.uploadDocument(formData);
      toast.success('Hujjat muvaffaqiyatli yuklandi!');
      onRefresh();
    } catch (error: any) {
      throw error;
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeleteDocument = async (id: number) => {
    setIsDeleting(true);
    try {
      await centerService.deleteDocument(id);
      toast.success("Hujjat o'chirildi!");
      onRefresh();
    } catch (error: any) {
      const backendMessage = error.response?.data?.detail;
      toast.error(backendMessage || "Hujjatni o'chirishda xatolik yuz berdi");
    } finally {
      setIsDeleting(false);
    }
  };

  return {
    isUploading,
    isDeleting,
    handleUploadDocument,
    handleDeleteDocument,
  };
};
