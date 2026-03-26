// src/app/dashboard/student/layout.tsx
'use client';
import React from 'react';
import Sidebar from '@/components/dashboard/student/Sidebar';
import { Menu } from 'lucide-react';
import { StudentDashboardProvider, useStudentDashboard } from '@/context/StudentDashboardContext';

function DashboardLayoutContent({ children }: { children: React.ReactNode }) {
  const { isSidebarOpen, toggleSidebar, closeSidebar } = useStudentDashboard();

  return (
    <div className="flex min-h-screen items-start">
      {/* Sidebar - Context holati bo'yicha ochilib/yopiladi */}
      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

      {/* Asosiy kontent konteyneri */}
      <div className="flex min-h-screen w-full flex-1 flex-col transition-all duration-300">
        {/* --- MOBIL HEADER (MENYU TUGMASI) --- */}
        <header className="sticky top-0 z-30 flex items-center border-b border-gray-200 bg-white p-4 shadow-sm lg:hidden">
          <button
            onClick={toggleSidebar}
            className="rounded-lg bg-indigo-50 p-2 text-indigo-600 transition-colors hover:bg-indigo-100 active:bg-indigo-200"
            aria-label="Menyuni ochish"
          >
            <Menu size={24} />
          </button>
          <span className="ml-3 text-lg font-bold text-gray-800">Student profile</span>
        </header>

        {/* Sahifa mazmuni */}
        <main className="flex-1 p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

// Asosiy Layout eksporti
export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return (
    <StudentDashboardProvider>
      <DashboardLayoutContent>{children}</DashboardLayoutContent>
    </StudentDashboardProvider>
  );
}
