'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, PhoneCall } from 'lucide-react';
import ContactList, { ContactItemProps } from '@/components/features/contacts/ContactList';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  /** {type: value} ko'rinishidagi kontaktlar (contacts_display) */
  contacts?: Record<string, string> | null;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  title = 'Aloqa',
  contacts,
}) => {
  // Portal faqat brauzerda (SSR mos kelishi uchun)
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Escape tugmasi bilan yopish
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    // Modal ochiq bo'lganda fon skrollini bloklash
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  // ContactList kutgan formatga o'tkazish (course detaildagi bilan bir xil)
  const formattedContacts: ContactItemProps[] = useMemo(
    () =>
      Object.entries(contacts || {}).map(([platform, value], index) => ({
        id: `contact-${index}`,
        platform,
        value,
        link: '',
      })),
    [contacts]
  );

  if (!isOpen || !mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="animate-in fade-in zoom-in-95 flex max-h-[85vh] w-full max-w-md flex-col overflow-hidden rounded-2xl bg-white shadow-2xl duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-gray-100 px-5 py-4">
          <h3 className="flex min-w-0 items-center gap-2 text-lg font-semibold text-gray-900">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
              <PhoneCall size={16} />
            </span>
            <span className="truncate">{title}</span>
          </h3>
          <button
            onClick={onClose}
            className="shrink-0 rounded-full p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-900"
            aria-label="Yopish"
          >
            <X size={22} />
          </button>
        </div>

        {/* Body — kontaktlar ro'yxati (nusxa olish + havola tugmalari bilan) */}
        <div className="overflow-y-auto p-5">
          <ContactList contacts={formattedContacts} columns={1} />
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ContactModal;
