'use client';

import React from 'react';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { useTeachersLogic } from './hooks/useTeachersLogic';

import AlertMessage from '@/components/ui/AlertMessage';
import TeacherList from './components/TeacherList';
import Pagination from '@/components/ui/Pagination';
import { ConfirmationModal } from '@/components/ui/ConfirmationModal';
import ListSkeleton from '@/components/ui/skeletons/ListSkeleton';

export default function CenterTeachersPage() {
  const {
    teachers,
    loading,
    error,
    page,
    totalPages,
    handlePageChange,
    fetchTeachers,
    teacherToDelete,
    isDeleting,
    openDeleteModal,
    closeDeleteModal,
    confirmDelete,
  } = useTeachersLogic();

  return (
    <div className="space-y-6">
      {/* 1. HEADER qismi */}
      <div className="flex flex-col items-start justify-between p-6 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-2xl font-semibold text-gray-900">O'qituvchilar</h3>
        </div>

        <Link
          href="/dashboard/center/teachers/add"
          className="flex items-center gap-2 px-5 py-2.5 text-sm text-blue-600"
        >
          <Plus size={18} />
          <span>O'qituvchi qo'shish</span>
        </Link>
      </div>

      {/* 2. MA'LUMOTLAR HOLATI (State render) */}
      {error ? (
        <AlertMessage
          type="error"
          title="Xatolik yuz berdi"
          message={error}
          onRetry={() => fetchTeachers(page)}
        />
      ) : loading ? (
        <ListSkeleton />
      ) : teachers.length > 0 ? (
        <div className="space-y-6">
          {/* O'qituvchilar ro'yxati (onDeleteClick berish juda muhim) */}
          <TeacherList teachers={teachers} onDeleteClick={openDeleteModal} />

          {/* Paginatsiya */}
          {totalPages > 1 && (
            <div className="mt-6 flex justify-center">
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          )}
        </div>
      ) : (
        /* Bo'sh holat */
        <div className="col-span-full rounded-3xl border border-dashed border-gray-200 bg-white py-20 text-center">
          <div className="mb-4 text-5xl">👨‍🏫</div>
          <p className="text-lg font-medium text-gray-900">Hozircha o'qituvchilar yo'q</p>
          <p className="mt-1 text-sm text-gray-400">
            Markazingizga o'qituvchi qo'shish uchun yuqoridagi tugmani bosing.
          </p>
        </div>
      )}

      {/* 3. TASDIQLASH MODALI (O'chirish uchun) */}
      <ConfirmationModal
        isOpen={!!teacherToDelete}
        onClose={closeDeleteModal}
        onConfirm={confirmDelete}
        title="O'qituvchini markazdan o'chirish"
        message="Haqiqatan ham ushbu o'qituvchini markazingiz ro'yxatidan o'chirmoqchimisiz? Bu amalni ortga qaytarib bo'lmaydi."
        confirmLabel="Ha, o'chirish"
        cancelLabel="Bekor qilish"
        variant="danger"
        isLoading={isDeleting}
      />
    </div>
  );
}
