// src/app/dashboard/center/layout.tsx
'use client';
import React from 'react';
import Sidebar from '@/components/dashboard/center/Sidebar';
import { Menu } from 'lucide-react';
import { CenterDashboardProvider, CenteruseDashboard } from '@/context/CenterDashboardContext';

function DashboardLayoutContent({ children }: { children: React.ReactNode }) {
  const { isSidebarOpen, toggleSidebar, closeSidebar } = CenteruseDashboard();

  return (
    <div className="flex min-h-screen items-start">
      {/* Sidebar - Endi bu sticky bo'ladi */}
      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

      {/* Main Content */}
      <div className="flex min-h-screen w-full flex-1 flex-col transition-all duration-300">
        {/* Mobil Header */}
        <header className="sticky top-0 z-30 flex items-center border-b bg-white p-4 lg:hidden">
          <button
            onClick={toggleSidebar}
            className="rounded-md bg-blue-50 p-2 text-blue-600 transition hover:bg-blue-100"
          >
            <Menu size={24} />
          </button>
          <span className="ml-3 font-bold text-gray-700">Boshqaruv paneli</span>
        </header>

        {/* Sahifa mazmuni */}
        <main className="flex-1 p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

export default function CenterLayout({ children }: { children: React.ReactNode }) {
  return (
    <CenterDashboardProvider>
      <DashboardLayoutContent>{children}</DashboardLayoutContent>
    </CenterDashboardProvider>
  );
}
