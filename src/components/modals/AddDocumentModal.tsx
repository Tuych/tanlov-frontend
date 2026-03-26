'use client';

import React, { useState } from 'react';
import { X, Upload, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { validators } from '@/utils/validators'; // <-- Frontend validatorlarni import qilamiz

interface AddDocumentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (formData: FormData) => Promise<void>;
  isLoading: boolean;
}

export const AddDocumentModal = ({
  isOpen,
  onClose,
  onUpload,
  isLoading,
}: AddDocumentModalProps) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  // Xatoliklar uchun statelar
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [globalError, setGlobalError] = useState<string | null>(null);

  if (!isOpen) return null;

  // Modal yopilganda statelarni tozalash
  const handleClose = () => {
    setSelectedFile(null);
    setErrors({});
    setGlobalError(null);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});
    setGlobalError(null);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const title = formData.get('title') as string;

    const newErrors: Record<string, string> = {};



    // --- TITLE VALIDATSIYASI QO'SHILDI ---
    if (!title || !title.trim()) {
      newErrors.title = 'Frontend tekshiruvi: Hujjat nomi kiritilishi shart.';
    } else if (validators.hasHtml(title)) {
      newErrors.title = "Frontend tekshiruvi: Matnda HTML kodlar bo'lmasligi kerak.";
    } else if (!validators.maxLength(title, 255)) {
      newErrors.title = 'Frontend tekshiruvi: Hujjat nomi 100 ta belgidan oshmasligi kerak.';
    }



    if (!selectedFile) {
      newErrors.file = 'Iltimos, yuklash uchun fayl tanlang.';
    } else {
      const fileError = validators.isValidDocument(selectedFile);
      if (fileError) {
        newErrors.file = `Frontend tekshiruvi: ${fileError}`;
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    formData.set('file', selectedFile!);

    try {
      await onUpload(formData);
      setSelectedFile(null);
      setErrors({});
    } catch (err: any) {
      if (!err.response) {
        setGlobalError("Server bilan ulanish yo'q. Internet tarmog'ingizni tekshiring.");
      } else if (err.response.status === 429) {
        setGlobalError(
          "Siz qisqa vaqt ichida juda ko'p fayl yukladingiz. Iltimos, bir necha daqiqa kuting."
        );
      } else if (err.response.status >= 500) {
        setGlobalError(
          'Serverda kutilmagan xatolik yuz berdi. Dasturchilarimiz bu ustida ishlamoqda.'
        );
      } else if (err.response.data) {
        const errData = err.response.data;
        const backErrors: Record<string, string> = {};

        if (errData.file && Array.isArray(errData.file)) {
          backErrors.file = errData.file[0];
        }
        if (errData.title && Array.isArray(errData.title)) {
          backErrors.title = errData.title[0];
        }
        if (errData.detail) {
          setGlobalError(errData.detail);
        }
        setErrors(backErrors);
      } else {
        setGlobalError("Noma'lum xatolik yuz berdi.");
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];

      const fileError = validators.isValidDocument(file);

      if (fileError) {
        setErrors((prev) => ({ ...prev, file: fileError }));
        setSelectedFile(null);
      } else {
        setSelectedFile(file);
        setErrors((prev) => ({ ...prev, file: '' }));
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 p-5">
          <h3 className="text-lg font-bold text-gray-800">Yangi hujjat qo'shish</h3>
          <button onClick={handleClose} className="text-gray-400 transition hover:text-gray-600">
            <X size={24} />
          </button>
        </div>

        {/* TIZIMLI XATOLIK BLOKI (Internet yo'qligi, Server xatosi yoki Spam limit) */}
        {globalError && (
          <div className="mx-6 mt-4 flex items-start gap-3 rounded-r-lg border-l-4 border-red-500 bg-red-50 p-3 shadow-sm">
            <AlertCircle className="mt-0.5 flex-shrink-0 text-red-500" size={18} />
            <p className="text-sm leading-snug font-medium text-red-700">{globalError}</p>
          </div>
        )}

        {/* Body */}
        <form onSubmit={handleSubmit} className="space-y-4 p-6 pt-4">
          {/* 1. Hujjat Turi (Select) */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Hujjat turi</label>
            <select
              name="document_type"
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2 transition outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500"
              required
            >
              <option value="certificate">Sertifikat</option>
              <option value="diploma">Diplom</option>
              <option value="license">Litsenziya</option>
              <option value="other">Boshqa</option>
            </select>
          </div>

          {/* 2. Hujjat Nomi */}
          <Input
            label="Hujjat nomi"
            name="title"
            placeholder="Masalan: IELTS 7.5 sertifikati"
            required={true}
            error={errors.title}
            disabled={isLoading}
          />

          {/* 3. Fayl Yuklash (Drag & Drop stilida) */}
          <div className="flex flex-col gap-1.5">
            <div
              className={`group relative cursor-pointer rounded-xl border-2 border-dashed p-6 text-center transition ${errors.file ? 'border-red-400 bg-red-50' : 'border-gray-300 hover:bg-gray-50'}`}
            >
              <input
                type="file"
                name="file"
                accept=".pdf,.jpg,.jpeg,.png,.doc,.docx,.webp"
                onChange={handleFileChange}
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                disabled={isLoading}
              />

              <div className="pointer-events-none flex flex-col items-center justify-center space-y-2">
                {selectedFile ? (
                  <>
                    <div className="rounded-full bg-green-100 p-3 text-green-600">
                      <CheckCircle size={24} />
                    </div>
                    <p className="max-w-[200px] truncate text-sm font-medium text-green-700">
                      {selectedFile.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </>
                ) : (
                  <>
                    <div
                      className={`${errors.file ? 'bg-red-100 text-red-500' : 'bg-indigo-50 text-indigo-600'} rounded-full p-3 transition group-hover:scale-110`}
                    >
                      <Upload size={24} />
                    </div>
                    <p
                      className={`text-sm font-medium ${errors.file ? 'text-red-600' : 'text-gray-600'}`}
                    >
                      Faylni tanlang yoki shu yerga tashlang
                    </p>
                    <p className="text-xs text-gray-400">PDF, JPG, PNG, DOC (Max 10MB)</p>
                  </>
                )}
              </div>
            </div>

            {/* FAYL XATOLIGI SHU YERDA KO'RINADI (Frontend va Backend xatoliklari) */}
            {errors.file && <p className="ml-1 text-xs font-medium text-red-500">{errors.file}</p>}
          </div>

          {/* Footer Buttons */}
          <div className="flex gap-3 border-t border-gray-100 pt-4">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 rounded-xl bg-gray-100 py-2.5 font-medium text-gray-700 transition hover:bg-gray-200"
              disabled={isLoading}
            >
              Bekor qilish
            </button>
            <button
              type="submit"
              disabled={isLoading || !selectedFile}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 py-2.5 font-medium text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLoading ? 'Yuklanmoqda...' : 'Saqlash'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
