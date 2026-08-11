'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { ConfirmationModal } from '@/components/ui/ConfirmationModal';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Modalni boshqarish uchun yangi state'lar
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // User va Logout funksiyasini contextdan olamiz
  const { user, logout } = useAuth();

  const isActive = (path: string) => pathname === path;

  // Roliga qarab Profile linkini aniqlash
  const getProfileLink = () => {
    if (!user) return '/';
    switch (user.role) {
      case 'TEACHER':
        return '/dashboard/teacher';
      case 'CENTER':
        return '/dashboard/center';
      case 'ADMIN':
        return '/dashboard/admin';
      default:
        return '/dashboard/student';
    }
  };

  // Logout jarayonini xavfsiz va asinxron boshqarish
  const handleConfirmLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logout();
    } finally {
      setIsLoggingOut(false);
      setIsLogoutModalOpen(false);
    }
  };

  return (
    <>
    <nav className="fixed top-0 z-50 w-full border-b border-gray-300 bg-white">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/home"
            className="group flex items-baseline select-none"
          >
            <span className="text-2xl   font-extrabold tracking-tighter text-slate-900 transition-colors group-hover:text-black md:text-3xl">
              tanlov
            </span>
            <span className="ml-1 text-l font-bold text-orange-400 transition-colors group-hover:text-orange-500 md:text-xl">
              .app
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden items-center space-x-6 text-gray-800 md:flex">
            <Link
              href="/home"
              className={`font-semibold text-sm ${isActive('/home') ? 'text-indigo-600' : 'hover:text-indigo-600'}`}
            >
              Bosh sahifa
            </Link>
            <Link
              href="/courses"
              className={`font-semibold text-sm ${isActive('/courses') ? 'text-indigo-600' : 'hover:text-indigo-600'}`}
            >
              Kurslar
            </Link>
            <Link
              href="/about"
              className={`font-semibold text-sm ${isActive('/about') ? 'text-indigo-600' : 'hover:text-indigo-600'}`}
            >
              Loyiha haqida
            </Link>
            <Link
              href="/contact"
              className={`font-semibold text-sm ${isActive('/contact') ? 'text-indigo-600' : 'hover:text-indigo-600'}`}
            >
              Aloqa
            </Link>
          </div>

          {/* Auth tugmalar (Desktop) */}
          <div className="hidden items-center space-x-4 md:flex">
            {user ? (
              <div className="flex items-center gap-4">
                <Link
                  href={getProfileLink()}
                  className="rounded-xl bg-gray-900 px-5 py-2.5 font-semibold text-white transition"
                >
                  Profil
                </Link>

                <button
                  onClick={() => setIsLogoutModalOpen(true)}
                  className="rounded-xl bg-red-100 px-5 py-2.5 font-semibold text-red-600 transition hover:bg-red-200"
                >
                  Chiqish
                </button>
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className="rounded-xl px-5 py-2.5 font-semibold text-gray-700 transition hover:bg-gray-100"
                >
                  Kirish
                </Link>
                <Link
                  href="/register"
                  className="rounded-xl bg-gray-900 px-5 py-2.5 font-semibold text-white shadow-lg shadow-gray-200 transition hover:bg-gray-800"
                >
                  Ro‘yxatdan o‘tish
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-gray-900 focus:outline-none"
            >
              {isMobileMenuOpen ? (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  ></path>
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  ></path>
                </svg>
              )}
            </button>
          </div>

          {/* Mobile Menu Dropdown - QAYTA ISHLANGAN QISM */}
          {isMobileMenuOpen && (
            <div className="animate-fade-in-down absolute top-[72px] left-0 flex w-full flex-col space-y-6 border-b border-gray-100 bg-white px-5 py-6 shadow-xl md:hidden">
              {/* Asosiy sahifalar */}
              <div className="flex flex-col space-y-2">
                <Link
                  href="/home"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-4 py-3 font-medium transition-colors ${isActive('/home') ? 'bg-gray-100' : 'text-gray-900'}`}
                >
                  Bosh sahifa
                </Link>
                <Link
                  href="/courses"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-4 py-3 font-medium transition-colors ${isActive('/courses') ? 'bg-gray-100' : 'text-gray-900'}`}
                >
                  Kurslar
                </Link>
                <Link
                  href="/about"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-4 py-3 font-medium transition-colors ${isActive('/about') ? 'bg-gray-100' : 'text-gray-900'}`}
                >
                  Loyiha haqida
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-4 py-3 font-medium transition-colors ${isActive('/contact') ? 'bg-gray-100' : 'text-gray-900'}`}
                >
                  Aloqa
                </Link>
              </div>

              <hr className="border-gray-100" />

              {/* Profil va Auth qismi */}
              <div className="flex flex-col space-y-3">
                {user ? (
                  <>
                    <Link
                      href={getProfileLink()}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="w-full rounded-xl bg-gray-900 px-4 py-3 text-center font-semibold text-white transition-colors"
                    >
                      Mening Profilim
                    </Link>
                    <button
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        setIsLogoutModalOpen(true);
                      }}
                      className="w-full rounded-xl bg-red-100 px-4 py-3 font-semibold text-red-600 transition-colors hover:bg-red-200"
                    >
                      Tizimdan chiqish
                    </button>
                  </>
                ) : (
                  <div className="flex flex-col space-y-3">
                    <Link
                      href="/login"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-center font-semibold text-gray-700 transition-colors hover:bg-gray-50"
                    >
                      Kirish
                    </Link>
                    <Link
                      href="/register"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="w-full rounded-xl bg-gray-900 px-4 py-3 text-center font-semibold text-white shadow-md transition-colors hover:bg-gray-800"
                    >
                      Ro'yxatdan o'tish
                    </Link>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
    {/* Tizimdan chiqishni tasdiqlovchi Modal */}
      <ConfirmationModal
        isOpen={isLogoutModalOpen}
        onClose={() => !isLoggingOut && setIsLogoutModalOpen(false)}
        onConfirm={handleConfirmLogout}
        title="Tizimdan chiqish"
        message="Haqiqatan ham hisobingizdan chiqmoqchimisiz?"
        confirmLabel="Chiqish"
        cancelLabel="Bekor qilish"
        variant="danger"
        isLoading={isLoggingOut}
      />

    </>
  );
}
