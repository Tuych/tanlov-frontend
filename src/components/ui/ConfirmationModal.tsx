import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  title: string;
  message: string;
  isLoading?: boolean;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'danger' | 'warning';
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  isLoading = false,
  confirmLabel = "O'chirish",
  cancelLabel = 'Bekor qilish',
  variant = 'danger',
}) => {
  if (!isOpen) return null;

  return (
    <div className="animate-in fade-in fixed inset-0 z-[999] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm duration-200">
      <div className="w-full max-w-md scale-100 transform overflow-hidden rounded-2xl bg-white shadow-xl transition-all">
        {/* Header */}
        <div className="flex items-start justify-between p-6 pb-0">
          <div
            className={`rounded-full p-3 ${variant === 'danger' ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-600'}`}
          >
            <AlertTriangle size={24} />
          </div>
          <button onClick={onClose} className="text-gray-400 transition hover:text-gray-600">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="mb-2 text-xl font-bold text-gray-900">{title}</h3>
          <p className="leading-relaxed text-gray-500">{message}</p>
        </div>

        {/* Footer / Actions */}
        <div className="flex justify-end gap-3 border-t border-gray-100 bg-gray-50/50 p-6 py-4 pt-0">
          <button
            onClick={onClose}
            disabled={isLoading}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
          >
            {cancelLabel}
          </button>
          <button
            onClick={onConfirm}
            disabled={isLoading}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 font-medium text-white shadow-sm transition disabled:opacity-50 ${
              variant === 'danger'
                ? 'bg-red-600 hover:bg-red-700'
                : 'bg-yellow-600 hover:bg-yellow-700'
            }`}
          >
            {isLoading ? 'Bajarilmoqda...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
