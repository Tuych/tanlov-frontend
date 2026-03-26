// src/app/dashboard/teacher/reports/page.tsx

'use client';
import React from 'react';
import { AlertCircle, RefreshCcw, Inbox } from 'lucide-react';
import { useMyComplaints } from './hooks/useMyComplaints';
import ComplaintCard from '@/components/cards/reports/ComplaintCard';
import ListSkeleton from '@/components/ui/skeletons/ListSkeleton';
import AlertMessage from '@/components/ui/AlertMessage';
import { ConfirmationModal } from '@/components/ui/ConfirmationModal';

export default function TeacherComplaintsPage() {
  const {
    reports,
    loading,
    error,
    hasMore,
    isFetchingMore,
    loadMore,
    retryFetch,
    modalState,
    actions,
  } = useMyComplaints();

  // 1. Tarmoq, Server yoki Spam xatoliklari holati
  if (error) {
    return (
      <div className="mx-auto max-w-4xl space-y-6 p-4 md:p-0">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h1 className="flex items-center gap-2 text-2xl font-bold text-gray-800">
            <AlertCircle className="text-blue-600" />
            Shikoyatlarim va Takliflarim
          </h1>
        </div>
        <AlertMessage message={error} onRetry={retryFetch} />
      </div>
    );
  }

  // 2. Dastlabki yuklanish holati (ListSkeleton)
  if (loading) {
    return (
      <div className="mx-auto max-w-4xl space-y-6 p-4 md:p-0">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h1 className="flex items-center gap-2 text-2xl font-bold text-gray-800">
            <AlertCircle className="text-blue-600" />
            Shikoyatlarim va Takliflarim
          </h1>
        </div>
        <ListSkeleton count={4} />
      </div>
    );
  }

  // 3. Asosiy UI
  return (
    <div className="mx-auto max-w-4xl space-y-6 p-4 md:p-0">
      {/* Sahifa sarlavhasi */}
      <div className="p-6">
        <h2 className="flex items-center gap-2 text-xl font-bold text-gray-800">
          Shikoyatlarim va Takliflarim
        </h2>
      </div>

      {/* Shikoyatlar mavjud bo'lmaganda */}
      {reports.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white py-16 text-center shadow-sm">
          <Inbox className="mb-4 h-14 w-14 text-gray-300" strokeWidth={1.5} />
          <h3 className="text-lg font-semibold text-gray-800">Shikoyatlar yo'q</h3>
          <p className="mt-1 text-gray-500">
            Siz hali hech qanday shikoyat yoki taklif yubormagansiz.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Shikoyatlar ro'yxati */}
          <div className="space-y-4">
            {reports.map((report) => (
              <ComplaintCard
                key={report.id}
                complaint={report}
                onDelete={actions.openDeleteModal}
              />
            ))}
          </div>

          {/* Paginatsiya: Yana yuklash tugmasi */}
          {hasMore && (
            <div className="flex justify-center pt-2 pb-8">
              <button
                onClick={loadMore}
                disabled={isFetchingMore}
                className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-2.5 font-medium text-gray-700 shadow-sm transition-all hover:bg-gray-50 hover:text-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 focus:outline-none active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isFetchingMore ? (
                  <>
                    <RefreshCcw size={18} className="animate-spin text-blue-600" />
                    <span>Yuklanmoqda...</span>
                  </>
                ) : (
                  <span>Yana yuklash</span>
                )}
              </button>
            </div>
          )}
        </div>
      )}

      {/* O'chirishni tasdiqlash modali */}
      <ConfirmationModal
        isOpen={modalState.isOpen}
        onClose={modalState.close}
        onConfirm={modalState.confirm}
        title="Shikoyatni o'chirish"
        message="Haqiqatan ham ushbu shikoyatni o'chirmoqchimisiz? Bu amalni ortga qaytarib bo'lmaydi."
        isLoading={modalState.isDeleting}
        confirmLabel="Ha, o'chirish"
      />
    </div>
  );
}
