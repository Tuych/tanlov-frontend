import React from 'react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const handlePrev = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  return (
    <div className="flex items-center justify-center space-x-4 py-4">
      <button
        onClick={handlePrev}
        disabled={currentPage === 1}
        className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
          currentPage === 1
            ? 'cursor-not-allowed border-gray-200 bg-gray-50 text-gray-400'
            : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50 hover:text-blue-600 active:bg-gray-100'
        }`}
      >
        Oldingi
      </button>

      {/* Sahifa raqamlari ko'rsatkichi */}
      <div className="flex items-center space-x-1 text-sm font-medium text-gray-600">
        <span className="rounded-md bg-blue-50 px-3 py-1 text-blue-600">{currentPage}</span>
        <span className="text-gray-400">/</span>
        <span className="px-3 py-1">{totalPages}</span>
      </div>

      {/* Keyingi tugmasi */}
      <button
        onClick={handleNext}
        disabled={currentPage === totalPages}
        className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
          currentPage === totalPages
            ? 'cursor-not-allowed border-gray-200 bg-gray-50 text-gray-400'
            : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50 hover:text-blue-600 active:bg-gray-100'
        }`}
      >
        Keyingi
      </button>
    </div>
  );
};

export default Pagination;
