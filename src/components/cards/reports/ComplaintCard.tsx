// src/components/cards/reports/ComplaintCard.tsx
import React from 'react';
import Link from 'next/link';
import { Trash2, Phone, ArrowUpRight } from 'lucide-react';
import { ComplaintType } from '@/types/report';
import { formatDateTime } from '@/utils/formatters';

interface ComplaintCardProps {
  complaint: ComplaintType;
  onDelete: (id: number) => void;
}

export default function ComplaintCard({ complaint, onDelete }: ComplaintCardProps) {
  const statusConfig = {
    pending: { label: 'Kutilmoqda', classes: 'bg-gray-100 text-gray-600' },
    reviewed: { label: "Ko'rib chiqildi", classes: 'bg-emerald-100 text-emerald-700' },
    rejected: { label: 'Rad etildi', classes: 'bg-rose-100 text-rose-600' },
  };

  const status = statusConfig[complaint.status] || statusConfig.pending;

  // Manzil (Link) yasash logikasi
  let targetLink = null;
  let targetName = "Noma'lum manba";

  if (complaint.reported_course && complaint.reported_course_slug) {
    targetName = complaint.reported_course_name || targetName;
    targetLink = `/courses/${complaint.reported_course_slug}`;
  } else if (
    complaint.reported_user &&
    complaint.reported_profile_id &&
    complaint.reported_user_role
  ) {
    targetName = complaint.reported_user_name || targetName;
    const rolePath = complaint.reported_user_role.toLowerCase();
    targetLink = `/${rolePath}/${complaint.reported_profile_id}`;
  }

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:border-gray-200 hover:shadow">
      {/* --- HEADER: Sarlavha va Status --- */}
      <div className="flex items-start justify-between gap-4">
        {targetLink ? (
          <Link
            href={targetLink}
            className="group inline-flex items-start gap-1.5 focus:outline-none"
          >
            <h3 className="leading-tight font-medium text-gray-900 transition-colors group-hover:text-indigo-600">
              {targetName}
            </h3>
            <ArrowUpRight size={16} className="mt-0.5 shrink-0 text-indigo-600 transition-colors" />
          </Link>
        ) : (
          <h3 className="leading-tight font-medium text-gray-900">{targetName}</h3>
        )}

        <span
          className={`rounded-md px-2.5 py-1 text-[11px] font-medium tracking-wide whitespace-nowrap text-gray-800 ${status.classes}`}
        >
          {status.label}
        </span>
      </div>

      {/* --- BODY: Shikoyat matni va Aloqa --- */}
      <div className="mt-4">
        <p className="text-sm leading-relaxed whitespace-pre-wrap text-gray-700">
          {complaint.text}
        </p>

        {complaint.contact_info && (
          <div className="mt-3 flex items-center gap-1.5 text-xs text-gray-600">
            <Phone size={13} />
            <span className="font-medium text-gray-700">{complaint.contact_info}</span>
          </div>
        )}
      </div>

      {/* --- ADMIN JAVOBI (Agar bor bo'lsa) --- */}
      {complaint.admin_text && (
        <div className="mt-5 border-l-2 border-indigo-500 pl-3">
          <span className="mb-1 block text-[11px] font-semibold tracking-wider text-indigo-600 uppercase">
            Admin javobi
          </span>
          <p className="text-sm leading-relaxed text-gray-800">{complaint.admin_text}</p>
        </div>
      )}

      {/* --- FOOTER: Sana va O'chirish tugmasi --- */}
      <div className="mt-5 flex items-center justify-between border-t border-gray-50 pt-4">
        <span className="text-xs font-medium text-gray-700">
          {formatDateTime(complaint.created_at)}
        </span>

        <button
          onClick={() => onDelete(complaint.id)}
          title="Shikoyatni o'chirish"
          className="rounded-lg bg-red-100 p-1.5 text-red-600 transition-colors focus:outline-none"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}
