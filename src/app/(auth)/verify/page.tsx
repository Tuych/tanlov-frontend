'use client';

import React, { Suspense } from 'react';
import { Input } from '@/components/ui/Input';
import Link from 'next/link';
import AlertMessage from '@/components/ui/AlertMessage';
import { useVerify } from './hooks/useVerify';

function VerifyContent() {
  const { email, otp, setOtp, loading, error, globalError, handleVerify, handleRetry } =
    useVerify();

  return (
    <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-sm backdrop-blur-xl sm:p-10">
      {globalError ? (
        <div className="animate-in fade-in zoom-in duration-300">
          <AlertMessage
            title={globalError.title}
            message={globalError.message}
            onRetry={handleRetry}
          />
        </div>
      ) : (
        <div className="animate-in fade-in duration-500">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold text-slate-800">Emailni tasdiqlash</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-800 text-left">
              Kodni <b>{email}</b> manziliga yubordik.
              Eslatma: Kod ko'rinmasa, <strong>Gmail</strong> ilovasiga kirib ekranni pastga tortib yangilang.
            </p>
          </div>


          {/* Validatsiya xatoligi chiqadigan blok */}
          {error && (
            <div
              className={`mb-6 rounded-2xl border p-4 text-center text-sm font-medium transition-all ${error.includes('bekor qilindi') ? 'border-rose-100 bg-rose-50 text-rose-600' : 'border-amber-100 bg-amber-50 text-amber-600'}`}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleVerify} className="space-y-6">
            {/* 1. Email (O'zgartirib bo'lmaydi) */}
            <div className="group relative">
              <Input
                label="Sizning Emailingiz"
                name="email_readonly"
                value={email}
                disabled={true} // Readonly
                onChange={() => {}}
                className="cursor-not-allowed border-slate-200 bg-slate-50/50 text-slate-500"
              />
            </div>

            {/* 2. OTP Input */}
            <div>
              <Input
                label="Tasdiqlash kodi"
                name="otp"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))} // Faqat raqam kiritishga ruxsat
                placeholder="••••••"
                maxLength={6}
                required
                autoComplete="one-time-code"
                className="h-16 border-indigo-200 bg-indigo-50/30 text-center text-xl font-extrabold tracking-[0.5em] text-indigo-900 transition-all placeholder:tracking-normal placeholder:text-slate-300 focus:border-indigo-500 focus:ring-indigo-500"
                disabled={loading}
              />
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={loading || otp.length < 6}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gray-900 py-4 font-semibold text-white transition-all active:scale-[0.98] disabled:pointer-events-none "
              >
                {loading ? (
                  <>
                    <svg className="h-5 w-5 animate-spin text-white/90" viewBox="0 0 24 24">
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
                    Tasdiqlanmoqda...
                  </>
                ) : (
                  'Tasdiqlash'
                )}
              </button>
            </div>
          </form>
          <p className="mt-6 text-center text-sm text-gray-600">
            <Link
              href="/register"
              className="font-semibold text-gray-800 transition-colors hover:underline"
            >
              ← Orqaga
            </Link>
          </p>
        </div>
      )}
    </div>
  );
}

export default function VerifyPage() {
  return (
    <div className="flex items-center justify-center p-4">
      <Suspense
        fallback={<div className="animate-pulse font-medium text-indigo-600">Yuklanmoqda...</div>}
      >
        <VerifyContent />
      </Suspense>
    </div>
  );
}
