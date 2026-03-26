import React from 'react';
import { CourseDetailResponse } from '@/types/courseDetail';
import ContactList from '@/components/features/contacts/ContactList';
import { X } from 'lucide-react';

interface ContactsTabProps {
  course: CourseDetailResponse;
  onClose: () => void;
}

export const ContactsTab = ({ course, onClose }: ContactsTabProps) => {
  const formattedContacts = Object.entries(course.contacts_display || {}).map(
    ([platform, value], index) => ({
      id: `contact-${index}`,
      platform,
      value,
      link: '',
    })
  );

  return (
    <div className="animate-in slide-in-from-bottom-4 mb-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm duration-500 sm:p-8">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-xl font-semibold text-gray-900">Aloqa</h3>
        <button
          onClick={onClose}
          className="rounded-full p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-900"
        >
          <X size={24} />
        </button>
      </div>

      <div className="mt-2">
        <ContactList contacts={formattedContacts} />
      </div>
    </div>
  );
};
