'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { authService } from '@/services/authService';
import { UserData } from '@/types/auth'; // Type auth.ts dan olinadi

interface AuthContextType {
  user: UserData | null;
  isLoading: boolean;
  login: (userData: UserData) => void;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const fetchUser = async () => {
      const hasAuthHint = localStorage.getItem('is_authenticated') === 'true';

      if (!hasAuthHint) {
        setIsLoading(false);
        return; // Funksiyani shu yerda to'xtatamiz. Backendga 0 ta so'rov!
      }

      try {
        setIsLoading(true);
        const userData = await authService.getMe();
        setUser(userData);
      } catch (error) {
        // TypeScript xatolik bermasligi uchun Type Casting (shablon) ishlatamiz
        const err = error as { response?: { status?: number } };
        const status = err?.response?.status;

        if (status === 401 || status === 403) {
          setUser(null);
          localStorage.removeItem('is_authenticated');
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchUser();
  }, []);

  const login = (userData: UserData) => {
    setUser(userData);
    localStorage.setItem('is_authenticated', 'true');
  };

  const refreshUser = async () => {
    try {
      const userData = await authService.getMe();
      setUser(userData);
    } catch (error) {
      console.error('Userni yangilashda xatolik:', error);
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error('Logout error', error);
    } finally {
      setUser(null);
      localStorage.removeItem('is_authenticated');
      router.push('/register');
      router.refresh();
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
