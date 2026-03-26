'use client';
import React, { createContext, useContext, useState } from 'react';

interface TeacherDashboardContextType {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  closeSidebar: () => void;
}

const TeacherDashboardContext = createContext<TeacherDashboardContextType | undefined>(undefined);

export function TeacherDashboardProvider({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <TeacherDashboardContext.Provider value={{ isSidebarOpen, toggleSidebar, closeSidebar }}>
      {children}
    </TeacherDashboardContext.Provider>
  );
}

export const useTeacherDashboard = () => {
  const context = useContext(TeacherDashboardContext);
  if (!context) {
    throw new Error('useTeacherDashboard must be used within TeacherDashboardProvider');
  }
  return context;
};
