'use client';

import React from 'react';
import { ShieldAlert, AlertCircle } from 'lucide-react';
import { useMyComplaints } from './hooks/useMyComplaints';
import ComplaintCard from '@/components/cards/reports/ComplaintCard';
import { ConfirmationModal } from '@/components/ui/ConfirmationModal';
import AlertMessage from '@/components/ui/AlertMessage';
import ListSkeleton from '@/components/ui/skeletons/ListSkeleton';

export default function CenterComplaintsPage() {
  const { reports, loading, loadingMore, hasNext, error, modalState, actions } = useMyComplaints();

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-5">
      {/* --- Header --- */}
      <div className="p-3">
        <h3 className="flex items-center gap-2 text-xl font-bold tracking-tight text-gray-900">
          Mening Shikoyatlarim
        </h3>
      </div>

      {/* --- Asosiy Kontent --- */}
      {loading ? (
        <ListSkeleton count={3} />
      ) : error ? (
        <AlertMessage
          title={error.is429 ? 'Spam himoyasi faollashdi' : 'Aloqa uzildi'}
          message={error.message}
          onRetry={actions.handleRetry}
        />
      ) : reports.length > 0 ? (
        <div className="space-y-4">
          {/* Shikoyatlar ro'yxati: Global komponent orqali */}
          <div className="grid grid-cols-1 gap-4">
            {reports.map((item) => (
              <ComplaintCard key={item.id} complaint={item} onDelete={actions.confirmDelete} />
            ))}
          </div>

          {/* Yana yuklash (Load More) Paginatsiya tugmasi */}
          {hasNext && (
            <div className="flex justify-center pt-6">
              <button
                onClick={actions.handleLoadMore}
                disabled={loadingMore}
                className="flex items-center gap-2 rounded-xl bg-gray-50 px-8 py-3 font-medium text-gray-900 shadow-md transition-all hover:bg-gray-100 hover:shadow-lg active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loadingMore ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
                    Yuklanmoqda...
                  </>
                ) : (
                  'Yana yuklash'
                )}
              </button>
            </div>
          )}
        </div>
      ) : (
        // Bo'sh holat (Empty state)
        <div className="flex flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white p-12 text-center shadow-sm">
          <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-gray-50">
            <AlertCircle size={36} className="text-gray-400" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Shikoyatlar yo'q</h3>
          <p className="mt-2 max-w-sm font-medium text-gray-500">
            Hozircha markazingiz tomonidan hech qanday shikoyat yoki taklif yuborilmagan.
          </p>
        </div>
      )}

      {/* --- O'chirishni tasdiqlovchi Modal --- */}
      <ConfirmationModal
        isOpen={modalState.isOpen}
        title="Shikoyatni o'chirish"
        message="Haqiqatan ham bu shikoyatni o'chirmoqchimisiz? Bu amalni ortga qaytarib bo'lmaydi."
        onConfirm={actions.handleDelete}
        onClose={actions.cancelDelete}        // onCancel o'rniga onClose
        confirmLabel="O'chirish"              // confirmText o'rniga confirmLabel
        cancelLabel="Bekor qilish"            // cancelText o'rniga cancelLabel
        variant="danger"
      />
    </div>
  );
}
