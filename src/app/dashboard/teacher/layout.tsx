// src/app/dashboard/teacher/layout.tsx

'use client';
import React from 'react';
import TeacherSidebar from '@/components/dashboard/teacher/TeacherSidebar';
import { Menu } from 'lucide-react';
import { TeacherDashboardProvider, useTeacherDashboard } from '@/context/TeacherDashboardContext';

function DashboardLayoutContent({ children }: { children: React.ReactNode }) {
  const { isSidebarOpen, toggleSidebar, closeSidebar } = useTeacherDashboard();

  return (
    <div className="flex min-h-screen items-start">
      {/* Sidebar */}
      <TeacherSidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

      {/* Main Content */}
      <div className="flex min-h-screen w-full flex-1 flex-col transition-all duration-300">
        {/* Mobil Header */}
        <header className="sticky top-0 z-30 flex items-center border-b bg-white p-4 shadow-sm lg:hidden">
          <button
            onClick={toggleSidebar}
            className="rounded-md bg-indigo-50 p-2 text-indigo-600 transition hover:bg-indigo-100"
          >
            <Menu size={24} />
          </button>
          <span className="ml-3 font-bold text-gray-700">O'qituvchi Kabineti</span>
        </header>

        {/* Sahifa mazmuni */}
        <main className="flex-1 p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

export default function TeacherLayout({ children }: { children: React.ReactNode }) {
  return (
    <TeacherDashboardProvider>
      <DashboardLayoutContent>{children}</DashboardLayoutContent>
    </TeacherDashboardProvider>
  );
}
