// src/components/dashboard/teacher/TeacherSidebar.tsx

'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  BookOpen,
  Edit,
  LogOut,
  X,
  MessageSquareWarning,
  Phone,
  Megaphone
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TeacherSidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  const menuItems = [
    { name: 'Profilim', path: '/dashboard/teacher', icon: <LayoutDashboard size={20} /> },
    { name: 'Kurslarim', path: '/dashboard/teacher/courses', icon: <BookOpen size={20} /> },
    {
      name: 'Shikoyatlarim',
      path: '/dashboard/teacher/reports',
      icon: <MessageSquareWarning size={20} />,
    },
    { name: "Ma'lumotlarni tahrirlash", path: '/dashboard/teacher/edit', icon: <Edit size={20} /> },
    { name: 'Reklama qilish', path: '/dashboard/teacher/advertising', icon: <Megaphone size={20} /> },
  ];

  return (
    <>
      {/* Mobil uchun orqa fon qorayishi */}
      {isOpen && <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={onClose}></div>}

      {/* Sidebar Asosiy qismi */}
      <nav
        className={`fixed top-0 left-0 z-50 h-screen w-64 border-r border-gray-200 bg-white transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} flex flex-col justify-between overflow-y-auto lg:sticky lg:top-0 lg:translate-x-0`}
      >
        <div>
          {/* Header - Sticky qilindi */}
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200 bg-white p-5">
            <div>
              <h2 className="text-lg font-bold text-gray-800">O'qituvchi Paneli</h2>
            </div>
            {/* Mobilda yopish tugmasi */}
            <button onClick={onClose} className="text-gray-500 lg:hidden">
              <X size={24} />
            </button>
          </div>

          {/* Menyu linklari */}
          <ul className="space-y-2 p-4">
            {menuItems.map((item) => (
              <li key={item.path}>
                <Link
                  href={item.path}
                  onClick={() => onClose()}
                  className={`flex items-center gap-3 rounded-lg px-4 py-3 transition-colors duration-200 ${
                    pathname === item.path
                      ? 'border border-indigo-100 bg-indigo-50 text-indigo-700 shadow-sm'
                      : 'text-gray-800 hover:bg-gray-100'
                  }`}
                >
                  {item.icon}
                  <span className="font-medium">{item.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
