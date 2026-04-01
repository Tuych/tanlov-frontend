'use client';

import React from 'react';
import { FileText, Award, GraduationCap, File, ShieldCheck } from 'lucide-react'; // ExternalLink olib tashlandi
import { getFullImageUrl } from '@/utils/url';
import { CenterDocument } from '@/types/public';

interface PublicDocumentCardProps {
  doc: any;
}

const TYPE_CONFIG: Record<string, { icon: React.ReactNode; color: string; label: string }> = {
  license: {
    icon: <ShieldCheck size={20} />,
    color: 'bg-red-100 text-red-600 border-red-200',
    label: 'Litsenziya',
  },
  certificate: {
    icon: <FileText size={20} />,
    color: 'bg-blue-100 text-blue-600 border-blue-200',
    label: 'Sertifikat',
  },
  diploma: {
    icon: <GraduationCap size={20} />,
    color: 'bg-purple-100 text-purple-600 border-purple-200',
    label: 'Diplom',
  },
  other: {
    icon: <File size={20} />,
    color: 'bg-yellow-50 text-yellow-600 border-yellow-200',
    label: 'Boshqa',
  },
};

export default function PublicDocumentCard({ doc }: PublicDocumentCardProps) {
  const config = TYPE_CONFIG[doc.type] || TYPE_CONFIG['other'];

  const fileUrl = getFullImageUrl(doc.file || '');
  // Fayl kengaytmasini tekshirish (Rasmmi yoki Hujjat?)
  const isImage = /\.(jpeg|jpg|gif|png|webp|svg)$/i.test(fileUrl);

  const href = isImage
    ? fileUrl
    : `https://docs.google.com/viewer?url=${encodeURIComponent(fileUrl)}&embedded=true`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title={doc.title || 'Hujjatni ochish'}
      className="group block h-full cursor-pointer rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gray-300 hover:shadow-md"
    >
      <div className="flex items-start gap-4">
        {/* Ikonka qutisi */}
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-colors ${config.color}`}
        >
          {config.icon}
        </div>

        {/* Hujjat turi va Nomi */}
        <div className="flex min-w-0 flex-1 flex-col pt-0.5">
          <span
            className="mb-1 text-[10px] font-bold tracking-wider uppercase text-gray-800"
          >
            {config.label}
          </span>

          <p className="line-clamp-2 text-[13px] leading-snug text-gray-800 transition-colors">
            {doc.title || 'Nomsiz hujjat'}
          </p>
        </div>
      </div>
    </a>
  );
}
