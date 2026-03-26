'use client';

import React, { useState } from 'react';
import {
  FileText,
  GraduationCap,
  ShieldCheck,
  Trash2,
  ExternalLink,
  FileUp,
  File
} from 'lucide-react';
import { ConfirmationModal } from '@/components/ui/ConfirmationModal';
import { getFullImageUrl } from '@/utils/url';

export interface DocumentItem {
  id: number;
  title: string;
  file: string;
  document_type: string;
}

interface DocumentsBlockProps {
  title?: string;
  documents: DocumentItem[];
  onAddClick?: () => void;
  onDelete?: (id: number) => Promise<void>;
  isReadOnly?: boolean;
}

const typeLabels: Record<string, string> = {
  license: 'Litsenziya',
  certificate: 'Sertifikat',
  diploma: 'Diplom',
  other: 'Boshqa',
};

const typeIcons: Record<string, React.ReactNode> = {
  license: <ShieldCheck size={15} />,
  certificate: <FileText size={15} />,
  diploma: <GraduationCap size={15} />,
  other: <File size={15} />,
};

// Ranglarni biroz yorqinroq qilamiz
const typeStyles: Record<string, string> = {
  license: 'bg-red-100 text-red-600 border-red-200',
  certificate: 'bg-blue-100 text-blue-600 border-blue-200',
  diploma: 'bg-purple-100 text-purple-600 border-purple-200',
  other: 'bg-yellow-100 text-yellow-600 border-yellow-200',
};

export default function DocumentsBlock({
  title = 'Hujjatlar va Sertifikatlar',
  documents,
  onAddClick,
  onDelete,
  isReadOnly = false,
}: DocumentsBlockProps) {
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const effectiveReadOnly = isReadOnly || !onDelete;

  const confirmDelete = async () => {
    if (!deleteId || !onDelete) return;
    try {
      setIsDeleting(true);
      await onDelete(deleteId);
      setDeleteId(null);
    } catch (error) {
      console.error("Hujjatni o'chirishda xatolik:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  if (effectiveReadOnly && documents.length === 0) {
    return null;
  }

  return (
    <div className="relative mb-8 w-full">
      {/* Header qismi o'zgarishsiz */}
      <div className="mb-4 flex items-center justify-between pb-2">
        <h3 className="flex items-center gap-2 text-sm font-bold tracking-wider text-gray-900 uppercase">
          <FileText size={18} className="text-indigo-600" />
          {title}
        </h3>

        {!effectiveReadOnly && onAddClick && (
          <button
            onClick={onAddClick}
            className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-indigo-700"
          >
            <FileUp size={18} />
            Qo'shish
          </button>
        )}
      </div>

      {documents && documents.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-2">
          {documents.map((doc) => {
            const styleClass = typeStyles[doc.document_type] || typeStyles.other;
            const icon = typeIcons[doc.document_type] || typeIcons.other;

            return (
              <div
                key={doc.id}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-gray-300 bg-white p-4 transition-all duration-300 hover:border-indigo-300 hover:shadow-md"
              >
                {/* YUQORI QISM: Ikonka, Matn va Tugmalar */}
                <div className="flex items-start justify-between gap-4">
                  {/* Chap taraf: Ikonka va uning o'ngida Turi/Nomi */}
                  {/* flex-1 va min-w-0 uzun matn tugmalarni surib yubormasligi uchun juda muhim */}
                  <div className="flex min-w-0 flex-1 items-start gap-3">
                    {/* Ikonka qutisi */}
                    <div className={`shrink-0 rounded-xl border p-2.5 shadow-sm ${styleClass}`}>
                      {icon}
                    </div>

                    {/* Hujjat turi va Nomi */}
                    <div className="flex min-w-0 flex-col text-gray-800">
                      <span
                        className="text-sm font-semibold uppercase"
                      >
                        {typeLabels[doc.document_type] || doc.document_type}
                      </span>
                      {/* break-words matnni qolgan qismini pastga tushiradi */}
                      <p
                        className="mt-1 line-clamp-2 text-sm leading-snug break-words"
                        title={doc.title}
                      >
                        {doc.title || 'Nomsiz hujjat'}
                      </p>
                    </div>
                  </div>

                  {/* O'ng taraf: Action tugmalar (Ko'rish va O'chirish) */}
                  {/* shrink-0 tugmalar qisilib qolmasligini ta'minlaydi */}
                  <div className="z-10 flex shrink-0 items-center gap-2">
                    {/* Ko'rish tugmasi (Faqat ikonka) */}
                    <a
                      href={getFullImageUrl(doc.file)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl bg-indigo-50 p-2 text-indigo-600 shadow-sm transition-all"
                      title="Ko'rish"
                    >
                      <ExternalLink size={18} />
                    </a>

                    {/* O'chirish tugmasi */}
                    {!effectiveReadOnly && (
                      <button
                        onClick={() => setDeleteId(doc.id)}
                        className="rounded-xl bg-red-50 p-2 text-red-600 shadow-sm transition-all"
                        title="O'chirish"
                      >
                        <Trash2 size={18} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        // Bo'sh holat (Faqat dashboardda ko'rinadi)
        <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 py-8 text-center">
          <div className="mb-3 inline-flex rounded-full bg-white p-3 shadow-sm">
            <FileUp className="text-gray-400" size={24} />
          </div>
          <p className="text-sm font-medium text-gray-500">Hali hech qanday hujjat yuklanmagan.</p>
        </div>
      )}

      {/* MODAL: effectiveReadOnly false bo'lsa, onDelete avtomatik mavjud */}
      {!effectiveReadOnly && (
        <ConfirmationModal
          isOpen={!!deleteId}
          onClose={() => setDeleteId(null)}
          onConfirm={confirmDelete}
          title="Hujjatni o'chirish"
          message="Ushbu hujjatni o'chirib tashlamoqchimisiz? Bu amalni ortga qaytarib bo'lmaydi."
          isLoading={isDeleting}
          confirmLabel="Ha, o'chirish"
        />
      )}
    </div>
  );
}
