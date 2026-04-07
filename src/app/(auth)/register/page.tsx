'use client';

import Link from 'next/link';
import React from 'react';
import MobileAuthWarningModal from '@/components/modals/MobileAuthWarningModal';

export default function RegisterSelectRolePage() {
  const roles = [
    {
      id: 'student',
      href: '/register/student',
      title: 'Foydalanuvchi',
      description: "Kurslarni izlab toping, baholang, o'rganing",
      icon: '🎓',
    },
    {
      id: 'teacher',
      href: '/register/teacher',
      title: "O'qituvchi",
      description: "Kurslaringizni e'lon qiling",
      icon: '👨‍🏫',
    },
    {
      id: 'center',
      href: '/register/center',
      title: "O'quv markazi",
      description: "Markaz, kurs va o'qituvchilaringizni e'lon qiling",
      icon: '🏫',
    },
  ];

  return (
  <>
    <MobileAuthWarningModal />
    <div className="flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md text-center sm:w-[400px]">
        <h1 className="mb-6 text-2xl font-medium text-gray-900">
          Qanday rol bilan ro'yxatdan o'tasiz?
        </h1>

        <div className="space-y-3">
          {/* Rollarni dinamik chiqarish */}
          {roles.map((role) => (
            <Link
              key={role.id}
              href={role.href}
              className="block transform rounded-3xl border border-gray-200 bg-white p-4 text-gray-900 shadow-xl backdrop-blur-xl transition-all hover:scale-[1.02] hover:bg-white/90 hover:shadow-xl"
            >
              <div className="mb-2 text-3xl">{role.icon}</div>
              <h2 className="text-lg font-semibold">{role.title}</h2>
              <p className="mt-1 text-sm text-gray-600">{role.description}</p>
            </Link>
          ))}
        </div>

        <p className="mt-6 text-sm text-gray-600">
          <Link href="/login" className="font-medium text-indigo-600 hover:underline">
            Mavjud hisobingiz bormi? Kirish
          </Link>
        </p>
      </div>
    </div>
  </>
  );
}
