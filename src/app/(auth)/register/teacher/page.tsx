// src/app/(auth)/register/teacher/page.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import { Input } from '@/components/ui/Input';
import { useTeacherRegister } from './hooks/useTeacherRegister';
import AlertMessage from '@/components/ui/AlertMessage';

export default function TeacherRegisterPage() {
  const { formData, handleChange, handleSubmit, handleRetry, loading, fieldErrors, globalError } =
    useTeacherRegister();

  if (globalError) {
    let title = 'Xatolik';
    if (globalError.type === 'NETWORK') title = 'Aloqa uzildi';
    else if (globalError.type === 'SPAM') title = 'Limit oshib ketdi';
    else if (globalError.type === 'SERVER') title = 'Server xatosi';

    return (
      <div className="flex items-center justify-center bg-gray-100 p-4">
        <AlertMessage title={title} message={globalError.message} onRetry={handleRetry} />
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-8 shadow-lg">
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold text-gray-900">O'qituvchi profili</h2>
          <p className="mt-1 text-sm text-gray-500">
            O'qituvchi sifatida kursingizni reklama qiling
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Input
              label="F.I.SH"
              name="full_name"
              required
              placeholder="Eshmatov Toshmat"
              value={formData.full_name}
              onChange={handleChange}
              disabled={loading}
            />
            {/* Fallback agar Input ichida xato ko'rsatilmasa */}
            {fieldErrors.full_name && (
              <p className="mt-1 text-xs font-medium text-red-500">{fieldErrors.full_name}</p>
            )}
          </div>

          <div>
            <Input
              label="Email manzili"
              type="email"
              name="email"
              required
              placeholder="example@gmail.com"
              value={formData.email}
              onChange={handleChange}
              disabled={loading}
            />
            {fieldErrors.email && (
              <p className="mt-1 text-xs font-medium text-red-500">{fieldErrors.email}</p>
            )}
          </div>

          <div>
            <Input
              label="Telefon raqam"
              type="tel"
              name="phone"
              required
              placeholder="+998 90 123 45 67"
              value={formData.phone}
              onChange={handleChange}
              disabled={loading}
              helperText="Format: +998..."
            />
            {fieldErrors.phone && (
              <p className="mt-1 text-xs font-medium text-red-500">{fieldErrors.phone}</p>
            )}
          </div>

          <div>
            <Input
              label="Mutaxassislik (Title)"
              name="title"
              required
              placeholder="Masalan: Fizika o'qituvchisi"
              value={formData.title}
              onChange={handleChange}
              disabled={loading}
            />
            {fieldErrors.title && (
              <p className="mt-1 text-xs font-medium text-red-500">{fieldErrors.title}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-6 w-full rounded-xl bg-gray-900 py-3 font-semibold text-white transition hover:bg-gray-800 disabled:opacity-70"
          >
            {loading ? 'Yuborilmoqda...' : "Ro'yxatdan o'tish"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-600">
          Avval ro'yxatdan o'tganmisiz?{' '}
          <Link href="/login" className="font-medium text-blue-600 hover:underline">
            Kirish
          </Link>
        </div>
        <p className="mt-6 text-center text-sm text-gray-600">
          <Link
            href="/register"
            className="font-semibold text-gray-800 transition-colors hover:underline"
          >
            ← Orqaga
          </Link>
        </p>
      </div>
    </div>
  );
}
