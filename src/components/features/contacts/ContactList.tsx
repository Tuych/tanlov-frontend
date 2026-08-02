'use client';

import React from 'react';
import {
  Copy,
  Check,
  ExternalLink,
  Phone,
  Send,
  Instagram,
  Linkedin,
  Facebook,
  Youtube,
  Globe,
  Link2
} from 'lucide-react';
import { useContactActions } from './hooks/useContactActions';
import { formatContact } from '@/utils/formatters';

const PLATFORM_CONFIG: Record<string, { icon: React.ReactNode; color: string; label: string }> = {
  phone: { icon: <Phone size={16} />, color: 'text-gray-800  border-gray-300', label: 'Telefon' },
  telegram: {
    icon: <Send size={16} />,
    color: 'text-blue-500  border-blue-300',
    label: 'Telegram',
  },
  instagram: {
    icon: <Instagram size={16} />,
    color: 'text-pink-500  border-pink-300',
    label: 'Instagram',
  },
  linkedin: {
    icon: <Linkedin size={16} />,
    color: 'text-blue-500  border-blue-300',
    label: 'LinkedIn',
  },
  facebook: {
    icon: <Facebook size={16} />,
    color: 'text-blue-500  border-blue-300',
    label: 'Facebook',
  },
  whatsapp: {
    icon: <Phone size={16} />,
    color: 'text-green-500  border-green-300',
    label: 'WhatsApp',
  },
  website: {
    icon: <Link2 size={16} />,
    color: 'text-indigo-600  border-indigo-300',
    label: 'Havola (web-sayt, ruyhatdan utish yoki ...)',
  },
  youtube: {
    icon: <Youtube size={16} />,
    color: 'text-red-500 border-red-300',
    label: 'YouTube',
  },
};

export interface ContactItemProps {
  id?: number | string;
  platform?: string;
  value: string;
  type?: string;
  link?: string;
  url?: string;
}

export default function ContactList({
  contacts,
  columns = 2,
}: {
  contacts: ContactItemProps[];
  /** 1 — har doim bitta ustun; 2 — sm'dan boshlab ikki ustun (default) */
  columns?: 1 | 2;
}) {
  const { copiedId, handleCopy } = useContactActions();

  if (!contacts || contacts.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50 p-4 text-center text-sm text-gray-500 italic">
        Aloqa ma'lumotlari kiritilmagan.
      </div>
    );
  }

  return (
    <div className={`grid gap-3 grid-cols-1 ${columns === 2 ? 'sm:grid-cols-2' : ''}`}>
      {contacts.map((contact, index) => {
  // 1. Platformani xavfsiz olish (undefined bo'lsa 'website' fallback)
  const platformKey = contact.platform?.toLowerCase() || 'website';

  // 2. Config ni olish
  const config = PLATFORM_CONFIG[platformKey] || PLATFORM_CONFIG.website;

  // 3. Formatlangan qiymatlarni olish
  const { value: displayValue, link: actualLink } = formatContact(
    platformKey,
    contact.value
  );

  return (
    <div
      key={contact.id}
      className="group flex items-center justify-between rounded-xl border border-gray-200 bg-white p-3 transition-all hover:border-indigo-200 hover:shadow-sm"
    >
      {/* Chap qism: Ikonka va Matn */}
      <div className="flex items-center gap-3 overflow-hidden">
        <div className={`rounded-lg border p-2 ${config.color} shrink-0`}>
          {config.icon}
        </div>
        <div className="flex flex-col overflow-hidden">
          <span className="text-[10px] font-bold tracking-wider text-gray-800">
            {config.label}
          </span>
          <span className="truncate text-[11px] font-semibold text-gray-800" title={displayValue}>
            {displayValue}
          </span>
        </div>
      </div>

      {/* O'ng qism: Harakatlar */}
      <div className="flex shrink-0 items-center gap-1 transition-opacity">
        <button
          onClick={() => handleCopy(displayValue, contact.id?.toString() || `contact-${contact.platform}-${index}`)}
          className="rounded-lg p-2 text-gray-800 transition-colors hover:bg-indigo-100"
          title="Nusxa olish"
        >
          {copiedId === contact.id ? (
            <Check size={16} className="text-green-600" />
          ) : (
            <Copy size={16} />
          )}
        </button>

        <a
          href={actualLink}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg p-2 text-gray-800 transition-colors hover:bg-indigo-50"
          title="Havolani ochish"
        >
          <ExternalLink size={16} />
        </a>
      </div>
    </div>
  );
})}
    </div>
  );
}
