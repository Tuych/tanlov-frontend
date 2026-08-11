'use client';

import React from 'react';
import Link from 'next/link';
import { Input } from '@/components/ui/Input';
import AlertMessage from '@/components/ui/AlertMessage';
import GoogleAuthButton from '@/components/auth/GoogleAuthButton';
import MobileAuthWarningModal from '@/components/modals/MobileAuthWarningModal';
import { useLogin } from './hooks/useLogin';

export default function LoginPage() {
  const { email, setEmail, handleSubmit, loading, error, criticalError, handleRetry } = useLogin();

  if (criticalError) {
    return (
      <div className="flex items-center justify-center p-4">
        <AlertMessage
          title={criticalError.title}
          message={criticalError.message}
          onRetry={handleRetry}
        />
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center p-4">
      <MobileAuthWarningModal context="login" />
      <div className="w-full max-w-md rounded-3xl border border-gray-100 bg-white p-8 shadow-xl">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900">Kirish</h2>
        </div>

        {/* Bu yerda faqat "User topilmadi" kabi oddiy xatolar chiqadi */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-100 bg-red-50 p-4 text-center text-sm text-red-600">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Email manzilingiz"
            type="email"
            name="email"
            required
            placeholder="example@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gray-900 py-3.5 font-semibold text-white shadow-lg shadow-blue-200 transition disabled:opacity-90"
          >
            {loading ? 'Tekshirilmoqda...' : 'Kod olish'}
          </button>
        </form>

        {/* Ajratuvchi */}
        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-gray-200" />
          <span className="text-xs font-medium text-gray-400">yoki</span>
          <div className="h-px flex-1 bg-gray-200" />
        </div>

        {/* Google bilan kirish — barcha rolelar uchun. Faqat ro'yxatdan o'tganlar kira oladi. */}
        <GoogleAuthButton intent="login" />

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600">
            Hali hisobingiz yo'qmi?{' '}
            <Link href="/register/" className="font-semibold text-blue-600 hover:underline">
              Ro'yxatdan o'tish
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
