// src/app/dashboard/center/teachers/add/components/Pagination.tsx
import React from 'react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const Pagination = ({ currentPage, totalPages, onPageChange }: PaginationProps) => {
  if (totalPages <= 1) return null;

  return (
    <div className="mt-6 flex flex-wrap justify-center gap-2">
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="rounded bg-white/50 px-3 py-1 text-sm hover:bg-white disabled:opacity-50"
      >
        «
      </button>

      <span className="rounded bg-indigo-600 px-3 py-1 text-sm text-white">
        {currentPage} / {totalPages}
      </span>

      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="rounded bg-white/50 px-3 py-1 text-sm hover:bg-white disabled:opacity-50"
      >
        »
      </button>
    </div>
  );
};
