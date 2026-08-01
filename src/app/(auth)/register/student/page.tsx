// src/app/(auth)/register/student/page.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import { Input } from '@/components/ui/Input';
import AlertMessage from '@/components/ui/AlertMessage';
import GoogleAuthButton from '@/components/auth/GoogleAuthButton';
import { useStudentRegister } from './hooks/useStudentRegister';

export default function StudentRegisterPage() {
  const { formData, handleChange, handleSubmit, loading, fieldErrors, globalError, handleRetry } =
    useStudentRegister();

  if (globalError) {
    return (
      <div className="flex items-center justify-center p-4">
        <AlertMessage title="Tizim xabari" message={globalError} onRetry={handleRetry} />
      </div>
    );
  }

  return (
    <div className="flex items-start justify-center p-4">
      <div className="w-full max-w-md rounded-3xl border border-gray-100 bg-white p-8 shadow-2xl backdrop-blur-xl">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            Ro'yhatdan o'tish
          </h2>
        </div>

        {/* Asosiy, eng oson yo'l — Google bilan bir bosishda. Yangi bo'lsa Student ochiladi. */}
        <GoogleAuthButton intent="register_student" />

        {/* Ajratuvchi */}
        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-gray-200" />
          <span className="text-xs font-medium text-gray-400">yoki email bilan</span>
          <div className="h-px flex-1 bg-gray-200" />
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <Input
              label="F.I.SH (To'liq ism)"
              name="full_name"
              type="text"
              required
              placeholder="Ism Familiya"
              value={formData.full_name}
              onChange={handleChange}
              disabled={loading}
            />
            {fieldErrors.full_name && (
              <p className="mt-1 animate-pulse text-sm font-medium text-red-500">
                {fieldErrors.full_name}
              </p>
            )}
          </div>

          <div>
            <Input
              label="Email pochta"
              name="email"
              type="email"
              required
              placeholder="example@mail.com"
              value={formData.email}
              onChange={handleChange}
              disabled={loading}
            />
            {fieldErrors.email && (
              <p className="mt-1 animate-pulse text-sm font-medium text-red-500">
                {fieldErrors.email}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-6 flex w-full items-center justify-center rounded-xl bg-gray-900 py-3 font-semibold text-white shadow-md transition hover:bg-gray-800 hover:shadow-lg disabled:opacity-70"
          >
            {loading ? (
              <span className="flex items-center">
                <svg
                  className="mr-3 -ml-1 h-5 w-5 animate-spin text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Yuklanmoqda...
              </span>
            ) : (
              "Ro'yxatdan o'tish"
            )}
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
