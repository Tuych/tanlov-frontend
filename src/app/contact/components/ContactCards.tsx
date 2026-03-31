'use client';

import React from 'react';
import toast from 'react-hot-toast';
import { Phone, Send, Copy, ExternalLink } from 'lucide-react';

const contactData = [
  {
    id: 'phone',
    title: 'Telefon raqam',
    value: '+998 95 800 46 05', // O'zingizning raqamingizni yozing
    actionUrl: 'tel:+998958004605',
    icon: <Phone className="h-6 w-6 text-indigo-600" />,
    copyText: '+998958004605',
  },
  {
    id: 'telegram',
    title: 'Telegram',
    value: '@tanlov_app', // O'zingizning username'ni yozing
    actionUrl: 'https://t.me/tanlov_app',
    icon: <Send className="h-6 w-6 text-blue-500" />,
    copyText: '@tanlov_app',
  },
];

export default function ContactCards() {
  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text)
      .then(() => toast.success(`${label} nusxalandi!`))
      .catch(() => toast.error("Nusxalashda xatolik yuz berdi."));
  };

  return (
    <div className="mx-auto mt-6 flex max-w-3xl flex-col gap-5">
      {contactData.map((contact) => (
        <div
          key={contact.id}
          className="group flex flex-row items-center justify-between gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-all duration-300 hover:shadow-md sm:p-5"
        >
          {/* Chap taraf: Ikonka va Matn */}
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-gray-50 transition-colors duration-300 group-hover:bg-indigo-50 sm:h-14 sm:w-14">
              {contact.icon}
            </div>
            <div className="overflow-hidden">
              <h3 className="text-xs font-medium text-gray-600 sm:text-sm truncate">{contact.title}</h3>
              <p className="text-sm font-bold tracking-wide text-gray-900 sm:text-lg truncate">
                {contact.value}
              </p>
            </div>
          </div>

          {/* O'ng taraf: Tugmalar */}
          <div className="flex flex-shrink-0 items-center gap-2 sm:gap-3">
            <button
              onClick={() => handleCopy(contact.copyText, contact.title)}
              className="flex items-center justify-center rounded-xl bg-gray-50 p-2.5 text-gray-900 transition-colors hover:bg-indigo-50 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:p-3"
              title="Nusxalash"
            >
              <Copy className="h-5 w-5" />
            </button>

            <a
              href={contact.actionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center rounded-xl bg-gray-50 p-2.5 text-gray-900 transition-colors hover:bg-indigo-50 hover:text-indigo-600 sm:p-3"
              title="Bog'lanish"
            >
              <ExternalLink className="h-5 w-5" />
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}