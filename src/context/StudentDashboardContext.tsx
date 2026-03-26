// src/context/StudentDashboardContext.tsx
'use client';
import React, { createContext, useContext, useState } from 'react';

interface StudentContextType {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  closeSidebar: () => void;
}

const StudentContext = createContext<StudentContextType | undefined>(undefined);

export function StudentDashboardProvider({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <StudentContext.Provider value={{ isSidebarOpen, toggleSidebar, closeSidebar }}>
      {children}
    </StudentContext.Provider>
  );
}

export function useStudentDashboard() {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error('useStudentDashboard must be used within a StudentDashboardProvider');
  }
  return context;
}
