// src/context/DashboardContext.tsx
'use client';
import React, { createContext, useContext, useState } from 'react';

interface  CenterDashboardContextType  {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  closeSidebar: () => void;
}

const CenterDashboardContext = createContext<CenterDashboardContextType | undefined>(undefined);

export function CenterDashboardProvider({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <CenterDashboardContext.Provider value={{ isSidebarOpen, toggleSidebar, closeSidebar }}>
      {children}
    </CenterDashboardContext.Provider>
  );
}

export const CenteruseDashboard = () => {
  const context = useContext(CenterDashboardContext);
  if (!context) throw new Error('CenteruseDashboard must be used within CenterDashboardProvider');
  return context;
};
