// src/app/(auth)/login/verify/page.tsx

'use client';

import React, { Suspense } from 'react';
import { Input } from '@/components/ui/Input';
import AlertMessage from '@/components/ui/AlertMessage'; // Alert komponentni chaqirdik
import { useLoginVerify } from './hooks/useLoginVerify';

function LoginVerifyContent() {
  const { email, otp, setOtp, loading, error, alertError, handleVerify, handleRetry } =
    useLoginVerify();

  if (alertError) {
    return (
      <AlertMessage title={alertError.title} message={alertError.message} onRetry={handleRetry} />
    );
  }

  return (
    <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900">Kirishni tasdiqlash</h2>
        <p className="mt-2 text-sm text-gray-700 text-left">
          Kodni <b>{email}</b> manziliga yubordik.
          Eslatma: Kod ko'rinmasa, <strong>Gmail</strong> ilovasiga kirib ekranni pastga tortib yangilang.
        </p>

      </div>

      {error && (
        <div
          className={`mb-6 rounded-xl border p-4 text-center text-sm font-medium ${
            error.includes('bekor qilindi')
              ? 'border-red-200 bg-red-100 text-red-800'
              : 'border-orange-200 bg-orange-50 text-orange-700'
          }`}
        >
          {error}
        </div>
      )}

      <form onSubmit={handleVerify} className="space-y-6">
        {/* Email (Readonly) */}
        <div className="relative">
          <Input
            label="Email"
            name="email_ro"
            value={email}
            disabled
            className="cursor-not-allowed bg-gray-100 text-gray-700"
          />
        </div>

        {/* OTP Input */}
        <Input
          label="Tasdiqlash kodi"
          name="otp"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          placeholder="******"
          maxLength={6}
          required
          autoFocus
          className="h-14 text-center text-xl font-bold tracking-[0.5em]"
          disabled={loading}
        />

        <button
          type="submit"
          disabled={loading || otp.length < 6}
          className="mt-2 w-full rounded-xl bg-gray-900 py-4 font-semibold text-white shadow-lg transition-all "
        >
          {loading ? 'Kirilmoqda...' : 'Kirish'}
        </button>
      </form>
    </div>
  );
}

export default function LoginVerifyPage() {
  return (
    <div className="flex items-center justify-center p-4">
      <Suspense fallback={<div>Yuklanmoqda...</div>}>
        <LoginVerifyContent />
      </Suspense>
    </div>
  );
}
