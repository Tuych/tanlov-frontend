// src/components/modals/ReportModal.tsx
import React, { useState } from 'react'; // YANGI: useState qo'shildi
import { X, AlertTriangle, CheckCircle, Send } from 'lucide-react';
import { useReportModalLogic } from '@/hooks/useReportModalLogic';
import { ReportTargetType } from '@/types/report';
import { AuthModal } from '@/components/modals/AuthModal';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetId: number;
  targetName: string;
  reportType: ReportTargetType;
}

export const ReportModal: React.FC<ReportModalProps> = ({
  isOpen,
  onClose,
  targetId,
  targetName,
  reportType,
}) => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const handleRequireAuth = () => {
    onClose();
    setIsAuthModalOpen(true);
  };

  const {
    text,
    setText,
    contactInfo,
    setContactInfo,
    loading,
    errors,
    success,
    handleSubmit,
    handleClose,
  } = useReportModalLogic({
    targetId,
    reportType,
    onClose,
    onRequireAuth: handleRequireAuth,
  });

  return (
    <>
      {/* 1. ASOSIY SHIKOYAT MODALI */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm transition-opacity">
          <div
            className="w-full max-w-md scale-100 transform rounded-2xl bg-white shadow-2xl transition-all"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-100 p-5">
              <h3 className="flex items-center gap-2 text-lg font-bold text-gray-800">
                <AlertTriangle className="text-red-500" size={20} />
                Shikoyat yuborish
              </h3>
              <button
                onClick={handleClose}
                className="rounded-full p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6">
              {success ? (
                <div className="animate-fade-in py-6 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                    <CheckCircle className="text-green-600" size={32} />
                  </div>
                  <h4 className="mb-2 text-xl font-bold text-gray-800">Yuborildi!</h4>
                  <p className="mb-6 text-sm leading-relaxed text-gray-600">
                    Shikoyat yuborildi. Admin javobini Profil sahifangizdagi{' '}
                    <strong>"Shikoyatlarim"</strong> bo'limidan ko'rishingiz mumkin.
                  </p>

                  {/* Muvaffaqiyatli xabardagi Yopish tugmasi (oldin qo'shilgan) */}
                  <button
                    onClick={handleClose}
                    className="w-full rounded-xl bg-gray-100 px-4 py-3 font-semibold text-gray-700 transition-colors hover:bg-gray-200"
                  >
                    Yopish
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="mb-2 rounded-lg border border-gray-100 bg-gray-50 p-3 text-sm text-gray-600">
                    Siz <strong>"{targetName}"</strong> bo'yicha shikoyat yuboryapsiz.
                  </div>

                  {/* Umumiy xatolar (429, 500 yoki non_field_errors) */}
                  {(errors.detail || errors.non_field_errors) && (
                    <div className="animate-shake flex items-start gap-2 rounded-lg border border-red-100 bg-red-50 p-3 text-sm text-red-600">
                      <AlertTriangle size={16} className="mt-0.5 flex-shrink-0" />
                      <span>
                        {errors.detail ||
                          (Array.isArray(errors.non_field_errors)
                            ? errors.non_field_errors[0]
                            : errors.non_field_errors)}
                      </span>
                    </div>
                  )}

                  {/* Shikoyat matni */}
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Shikoyat mazmuni <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      placeholder="Muammo haqida batafsil yozing..."
                      rows={4}
                      className={`w-full resize-none rounded-xl border px-4 py-3 text-sm text-gray-700 placeholder-gray-400 transition-all outline-none focus:ring-2 ${errors.text ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-gray-200 focus:border-indigo-500 focus:ring-indigo-200'} `}
                      required
                    />
                    {errors.text && (
                      <p className="mt-1.5 flex items-center gap-1 text-sm text-red-500">
                        <AlertTriangle size={14} /> {errors.text[0]}
                      </p>
                    )}
                  </div>

                  {/* Aloqa ma'lumotlari */}
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Siz bilan bog'lanish (Ixtiyoriy)
                    </label>
                    <input
                      type="text"
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="Telefon raqam yoki Telegram username"
                      className={`w-full rounded-xl border px-4 py-3 text-sm text-gray-700 placeholder-gray-400 transition-all outline-none focus:ring-2 ${errors.contact_info ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-gray-200 focus:border-indigo-500 focus:ring-indigo-200'} `}
                    />
                    {errors.contact_info && (
                      <p className="mt-1.5 flex items-center gap-1 text-sm text-red-500">
                        <AlertTriangle size={14} /> {errors.contact_info[0]}
                      </p>
                    )}
                  </div>

                  {/* Footer / Buttons */}
                  <div className="flex gap-3 pt-4">
                    <button
                      type="button"
                      onClick={handleClose}
                      className="flex-1 rounded-xl border border-gray-200 px-4 py-3 font-semibold text-gray-600 transition-colors hover:bg-gray-50"
                    >
                      Bekor qilish
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 font-semibold text-white shadow-lg shadow-red-200 transition-all hover:bg-red-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {loading ? (
                        <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      ) : (
                        <>
                          <Send size={18} />
                          Yuborish
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 2. YANGI: TIZIMGA KIRISHNI SO'ROVCHI MODAL */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        title="Tizimga kirish talab etiladi"
        message="Shikoyat yuborish uchun avval tizimga kirishingiz yoki ro'yxatdan o'tishingiz kerak."
      />
    </>
  );
};
