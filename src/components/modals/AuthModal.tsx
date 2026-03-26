'use client';

import React from 'react';
import Link from 'next/link';
import { Lock, X } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
}

export const AuthModal = ({
  isOpen,
  onClose,
  title = 'Tizimga kirish talab etiladi',
  message = "Bu amalni bajarish uchun tizimga kirishingiz yoki ro'yxatdan o'tishingiz kerak.",
}: AuthModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="animate-in fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm duration-200">
      <div className="animate-in zoom-in-95 relative w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl duration-300 sm:p-8">
        {/* Yopish tugmasi */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rounded-full p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-900"
        >
          <X size={20} />
        </button>

        {/* Ikonka */}
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 shadow-inner">
          <Lock size={32} />
        </div>

        {/* Matnlar */}
        <div className="mb-8 text-center text-gray-800">
          <h3 className="mb-2 text-xl font-bold">{title}</h3>
          <p className="text-sm leading-relaxed">{message}</p>
        </div>

        {/* Tugmalar */}
        <div className="flex flex-col gap-3">
          <Link
            href="/login"
            className="w-full rounded-xl bg-indigo-600 px-4 py-3.5 text-center font-bold text-white shadow-lg shadow-indigo-200 transition-all hover:bg-indigo-700"
          >
            Tizimga kirish
          </Link>
          <Link
            href="/register"
            className="w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-3.5 text-center font-bold text-gray-800 transition-all hover:border-gray-300 hover:bg-gray-50"
          >
            Ro'yxatdan o'tish
          </Link>
        </div>
      </div>
    </div>
  );
};
