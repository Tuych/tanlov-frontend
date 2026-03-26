'use client';

import React from 'react';
import Link from 'next/link';
import { Input } from '@/components/ui/Input';
import AlertMessage from '@/components/ui/AlertMessage';
import { useCenterRegister } from './hooks/useCenterRegister';

export default function CenterRegisterPage() {
  const { formData, handleChange, handleSubmit, loading, errors, globalError, handleRetry } =
    useCenterRegister();

  return (
    <div className="flex items-start justify-center p-4">
      <div className="w-full max-w-md rounded-3xl border border-gray-100 bg-white p-8 shadow-sm backdrop-blur-xl">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900">Markaz sifatida ro'yxatdan o'ting</h2>
        </div>

        {globalError ? (
          <div className="animate-in fade-in zoom-in duration-300">
            <AlertMessage
              title={globalError.title}
              message={globalError.message}
              onRetry={handleRetry}
            />
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="animate-in fade-in space-y-5 duration-300">
            {errors.general && (
              <div className="rounded-r-lg border-l-4 border-red-500 bg-red-50 p-4 text-sm text-red-700">
                {errors.general}
              </div>
            )}

            <div className="flex flex-col gap-1">
              <Input
                label="Markaz nomi"
                name="name"
                required
                placeholder="Najot Ta'lim"
                value={formData.name}
                onChange={handleChange}
                disabled={loading}
              />
              {errors.name && (
                <span className="px-1 text-xs font-medium text-red-500">{errors.name}</span>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Markaz turi</label>
              <select
                name="center_type"
                value={formData.center_type}
                onChange={handleChange}
                disabled={loading}
                className={`w-full rounded-xl border bg-gray-50 px-4 py-3 text-gray-900 transition-all outline-none ${errors.center_type ? 'border-red-400 focus:ring-red-200' : 'border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500'}`}
              >
                <option value="education_center">O'quv markazi</option>
                <option value="private_school">Xususiy maktab</option>
                <option value="university">Oliy o'quv yurti</option>
              </select>
              {errors.center_type && (
                <span className="px-1 text-xs font-medium text-red-500">{errors.center_type}</span>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <Input
                label="Email"
                type="email"
                name="email"
                required
                placeholder="info@markaz.uz"
                value={formData.email}
                onChange={handleChange}
                disabled={loading}
              />
              {errors.email && (
                <span className="px-1 text-xs font-medium text-red-500">{errors.email}</span>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <Input
                label="Telefon"
                type="tel"
                name="phone"
                required
                placeholder="+998 90 123 45 67"
                value={formData.phone}
                onChange={handleChange}
                disabled={loading}
              />
              {errors.phone && (
                <span className="px-1 text-xs font-medium text-red-500">{errors.phone}</span>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <Input
                label="Manzil"
                name="address"
                required
                placeholder="Toshkent sh, Chilonzor..."
                value={formData.address}
                onChange={handleChange}
                disabled={loading}
              />
              {errors.address && (
                <span className="px-1 text-xs font-medium text-red-500">{errors.address}</span>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex w-full items-center justify-center rounded-xl bg-gray-900 py-3.5 font-semibold text-white shadow-md transition hover:bg-gray-800 disabled:opacity-70"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="h-5 w-5 animate-spin text-white" viewBox="0 0 24 24">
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
                  Yuborilmoqda...
                </span>
              ) : (
                "Ro'yhatdan o'tish"
              )}
            </button>
          </form>
        )}

        <div className="mt-6 text-center text-sm text-gray-600">
          Avval ro'yxatdan o'tganmisiz?{' '}
          <Link href="/login" className="font-medium text-blue-600 hover:underline">
            Kirish
          </Link>
        </div>

        <p className="mt-6 text-center text-sm text-gray-500">
          <Link href="/register" className="font-semibold text-gray-800 transition hover:underline">
            ← Orqaga
          </Link>
        </p>
      </div>
    </div>
  );
}
