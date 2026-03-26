'use client';

import React from 'react';
import { WifiOff, RefreshCcw, AlertCircle, AlertTriangle, CheckCircle, Info } from 'lucide-react';

interface AlertMessageProps {
  title?: string;
  message: string;
  // type xususiyati qo'shildi va kengaytirildi
  type?: 'error' | 'warning' | 'success' | 'info' | 'network_error';
  // onRetry asinxron funksiyalarni ham qabul qila oladigan bo'ldi
  onRetry?: () => void | Promise<void>;
}

export default function AlertMessage({
  title = 'Xatolik yuz berdi',
  message,
  type = 'error',
  onRetry,
}: AlertMessageProps) {

  // Tipga qarab ikonka va ranglarni avtomatik belgilash mantiqi
  const getIconAndColors = () => {
    switch (type) {
      case 'warning':
        return { icon: AlertTriangle, color: 'text-yellow-500', bg: 'bg-yellow-50' };
      case 'success':
        return { icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-50' };
      case 'info':
        return { icon: Info, color: 'text-blue-500', bg: 'bg-blue-50' };
      case 'network_error':
        return { icon: WifiOff, color: 'text-red-500', bg: 'bg-red-50' };
      case 'error':
      default:
        return { icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-50' };
    }
  };

  const { icon: Icon, color, bg } = getIconAndColors();

  return (
    <div className="mx-auto mt-4 flex w-full max-w-2xl flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white px-6 py-10 text-center shadow-sm">
      {/* Dinamik ikonka va fon */}
      <div className={`mb-4 animate-pulse rounded-full p-4 ${bg}`}>
        <Icon className={color} size={32} />
      </div>

      <h3 className="mb-2 text-xl font-bold text-gray-900">{title}</h3>
      <p className="mb-6 max-w-md leading-relaxed font-medium text-gray-500">{message}</p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="group flex items-center gap-2 rounded-xl bg-gray-900 px-6 py-3 text-white shadow-lg transition-all hover:bg-gray-800 hover:shadow-xl active:scale-95"
        >
          <RefreshCcw
            size={18}
            className="transition-transform duration-500 group-hover:rotate-180"
          />
          <span>Qayta urinish</span>
        </button>
      )}
    </div>
  );
}