'use client';
import React from 'react';
import { RefreshCw, AlertCircle } from 'lucide-react';
import { useStudentComplaints } from './hooks/useStudentComplaints';
import ComplaintCard from '@/components/cards/reports/ComplaintCard';
import { ConfirmationModal } from '@/components/ui/ConfirmationModal';
import AlertMessage from '@/components/ui/AlertMessage';
import ListSkeleton from '@/components/ui/skeletons/ListSkeleton';

export default function StudentComplaintsPage() {
  const { complaints, loading, loadingMore, hasMore, error, actions, modalState } =
    useStudentComplaints();

  if (error) {
    return (
      <div className="mx-auto max-w-4xl pt-10">
        <AlertMessage title={error.title} message={error.message} onRetry={actions.retryFetch} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* 2. Asosiy Ro'yxat yoki Skeleton */}
      {loading ? (
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <ListSkeleton />
        </div>
      ) : complaints.length > 0 ? (
        <div className="space-y-4">
          {/* Shikoyat kartalari */}
          {complaints.map((complaint) => (
            <ComplaintCard
              key={complaint.id}
              complaint={complaint}
              onDelete={actions.openDeleteModal}
            />
          ))}

          {/* Yana Yuklash Paginatsiyasi */}
          {hasMore && (
            <div className="flex justify-center pt-4 pb-8">
              <button
                onClick={actions.loadMore}
                disabled={loadingMore}
                className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-2.5 font-medium text-gray-700 shadow-sm transition-all hover:bg-gray-50 active:scale-95 disabled:opacity-50 disabled:active:scale-100"
              >
                <RefreshCw
                  className={`text-gray-500 ${loadingMore ? 'animate-spin' : ''}`}
                  size={18}
                />
                {loadingMore ? 'Yuklanmoqda...' : 'Yana yuklash'}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-gray-100 bg-white p-16 text-center shadow-sm">
          <div className="mb-5 flex justify-center">
            <div className="rounded-full bg-gray-50 p-4">
              <AlertCircle className="text-gray-400" size={36} strokeWidth={1.5} />
            </div>
          </div>
          <h3 className="mb-2 text-lg font-semibold text-gray-800">Hozircha shikoyatlar yo'q</h3>
          <p className="mx-auto max-w-xs text-sm leading-relaxed text-gray-500">
            Siz hali hech qanday shikoyat yoki murojaat yubormagansiz.
          </p>
        </div>
      )}

      {/* 3. O'chirishni tasdiqlash modali */}
      <ConfirmationModal
        isOpen={modalState.isOpen}
        onClose={modalState.close}
        onConfirm={modalState.confirm}
        title="Shikoyatni o'chirish"
        message="Haqiqatan ham ushbu shikoyatni o'chirmoqchimisiz? Agar muammo hali hal etilmagan bo'lsa, o'chirishni maslahat bermaymiz."
        isLoading={modalState.isDeleting}
        confirmLabel="Ha, o'chirish"
        cancelLabel="Bekor qilish"
        variant="danger"
      />
    </div>
  );
}
