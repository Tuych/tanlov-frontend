'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { authService } from '@/services/authService';
import { useAuth } from '@/context/AuthContext';
import { loadGoogleIdentity } from '@/utils/gsi';
import type { GoogleAuthIntent } from '@/types/auth';
import type { GoogleCredentialResponse } from '@/types/gsi';

const CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || '';

// Intent bo'yicha standart o'zbekcha matn (istalgancha o'zgartirsa bo'ladi).
const DEFAULT_LABELS: Record<GoogleAuthIntent, string> = {
  register_student: "Google orqali ro'yxatdan o'tish",
  login: 'Google bilan kirish',
};

// Role'ga qarab dashboard'ga yo'naltirish (useLoginVerify bilan bir xil xatti-harakat).
function redirectByRole(role: string) {
  switch (role) {
    case 'TEACHER':
      window.location.href = '/dashboard/teacher';
      break;
    case 'CENTER':
      window.location.href = '/dashboard/center';
      break;
    case 'ADMIN':
      window.location.href = '/dashboard/admin';
      break;
    case 'STUDENT':
    default:
      window.location.href = '/dashboard/student';
      break;
  }
}

// Rasmiy Google "G" logotipi (4 rangli).
function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

interface GoogleAuthButtonProps {
  intent: GoogleAuthIntent;
  // Ko'rinadigan tugma matni. Berilmasa intent bo'yicha standart matn olinadi.
  label?: string;
  // Tashqi komponent (masalan, forma) o'z holatini bloklashi uchun.
  onBusyChange?: (busy: boolean) => void;
}

export default function GoogleAuthButton({ intent, label, onBusyChange }: GoogleAuthButtonProps) {
  const { login } = useAuth();
  // Ko'rinmas, ustidan bosiladigan haqiqiy Google tugmasi shu yerga chiziladi.
  const gsiRef = useRef<HTMLDivElement>(null);
  // Kenglikni o'lchash uchun tashqi o'rov.
  const wrapRef = useRef<HTMLDivElement>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  const text = label ?? DEFAULT_LABELS[intent];

  const setBusy = useCallback(
    (busy: boolean) => {
      setLoading(busy);
      onBusyChange?.(busy);
    },
    [onBusyChange]
  );

  // Google credential (ID-token) qaytganda — backendga yuboramiz.
  const handleCredential = useCallback(
    async (response: GoogleCredentialResponse) => {
      if (!response?.credential) return;

      setBusy(true);
      setError(null);

      try {
        const data = await authService.googleAuth({
          credential: response.credential,
          intent,
        });

        login({
          id: 0,
          email: data.email,
          full_name: data.full_name,
          role: data.role,
        });

        redirectByRole(data.role);
        // Redirectdan keyin sahifa yangilanadi — setBusy(false) shart emas.
      } catch (err: unknown) {
        const e = err as { response?: { status?: number; data?: { detail?: string } } };
        if (!e.response) {
          setError("Serverga ulanib bo'lmadi. Internetni tekshirib, qayta urinib ko'ring.");
        } else if (e.response.status === 429) {
          setError("Juda ko'p urinish. Iltimos, birozdan so'ng qayta urinib ko'ring.");
        } else if (e.response.status && e.response.status >= 500) {
          setError("Serverda vaqtinchalik nosozlik. Birozdan so'ng urinib ko'ring.");
        } else {
          // 400: "Bu email bazada yo'q. Avval ro'yxatdan o'ting." shu yerda chiqadi.
          setError(e.response.data?.detail || 'Google orqali kirishda xatolik yuz berdi.');
        }
        setBusy(false);
      }
    },
    [intent, login, setBusy]
  );

  useEffect(() => {
    if (!CLIENT_ID) {
      setError("Google Sign-In sozlanmagan (NEXT_PUBLIC_GOOGLE_CLIENT_ID yo'q).");
      return;
    }

    let cancelled = false;

    loadGoogleIdentity()
      .then(() => {
        if (cancelled || !gsiRef.current || !window.google) return;

        window.google.accounts.id.initialize({
          client_id: CLIENT_ID,
          callback: handleCredential,
          use_fedcm_for_prompt: true,
          itp_support: true,
        });

        // Ko'rinmas GIS tugmasi bizning tugma bilan bir xil kenglikda bo'lishi kerak,
        // aks holda bosiladigan sohada bo'shliq qoladi (GIS 200–400px oralig'ini oladi).
        const measured = wrapRef.current?.offsetWidth || 320;
        const width = Math.min(Math.max(measured, 200), 400);

        gsiRef.current.innerHTML = '';
        window.google.accounts.id.renderButton(gsiRef.current, {
          type: 'standard',
          theme: 'outline',
          size: 'large',
          text: intent === 'login' ? 'signin_with' : 'signup_with',
          shape: 'rectangular',
          logo_alignment: 'center',
          width,
        });

        setReady(true);
      })
      .catch(() => {
        if (!cancelled) {
          setError("Google xizmatini yuklab bo'lmadi. Internetni tekshiring.");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [handleCredential, intent]);

  return (
    <div className="w-full">
      {/* h-11 (44px) — ko'rinadigan va ko'rinmas tugma bir xil balandlikda */}
      <div ref={wrapRef} className="relative h-11 w-full select-none">
        {/* Ko'rinadigan o'zbekcha tugma — faqat vizual, bosishni o'tkazib yuboradi */}
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          disabled={loading}
          className="pointer-events-none absolute inset-0 flex w-full items-center justify-center gap-3 rounded-xl border border-gray-300 bg-white px-4 font-medium text-gray-700 shadow-sm transition"
        >
          {loading ? (
            <svg className="h-5 w-5 animate-spin text-gray-600" viewBox="0 0 24 24">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
          ) : (
            <>
              <GoogleIcon />
              <span className="truncate">{text}</span>
            </>
          )}
        </button>

        {/* Haqiqiy, ko'rinmas GIS tugmasi — ustida turadi, bosilishni qabul qiladi.
            Yuklanmaguncha yoki so'rov ketayotganda bosib bo'lmaydi. */}
        <div
          ref={gsiRef}
          className={`absolute inset-0 z-10 flex items-center justify-center overflow-hidden opacity-0 ${
            ready && !loading ? '' : 'pointer-events-none'
          }`}
          aria-hidden="true"
        />
      </div>

      {error && (
        <p className="mt-3 rounded-lg border border-red-100 bg-red-50 p-3 text-center text-sm font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
