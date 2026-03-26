// src/components/dashboard/student/Sidebar.tsx
'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookMarked, Edit, LogOut, X, MessageSquareWarning, LayoutDashboard } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  const menuItems = [
    {
      name: 'Asosiy panel',
      path: '/dashboard/student',
      icon: <LayoutDashboard size={20} strokeWidth={1.75} />,
    },
    {
      name: 'Saqlangan kurslar',
      path: '/dashboard/student/saved_courses',
      icon: <BookMarked size={20} strokeWidth={1.75} />,
    },
    {
      name: 'Shikoyatlarim',
      path: '/dashboard/student/reports',
      icon: <MessageSquareWarning size={20} strokeWidth={1.75} />,
    },
    {
      name: "Ma'lumotlarni Tahrirlash",
      path: '/dashboard/student/edit',
      icon: <Edit size={20} strokeWidth={1.75} />,
    },
  ];

  return (
    <>
      {/* Mobil qurilmalar uchun orqa fon qorayishi (Overlay) */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/20 backdrop-blur-sm transition-opacity lg:hidden"
          onClick={onClose}
        ></div>
      )}

      <nav
        className={`fixed top-0 left-0 z-50 h-screen w-64 border-r border-slate-200 bg-white shadow-lg transition-transform duration-300 ease-in-out lg:shadow-none ${isOpen ? 'translate-x-0' : '-translate-x-full'} flex flex-col justify-between overflow-y-auto lg:sticky lg:top-0 lg:translate-x-0`}
      >
        <div>
          {/* Sidebar Header */}
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white p-6">
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-slate-800">
                Student Profil
              </h2>
            </div>
            {/* Mobilda yopish tugmasi */}
            <button
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-600 transition-colors hover:bg-slate-50 lg:hidden"
            >
              <X size={20} />
            </button>
          </div>

          {/* Menyu linklari */}
          <ul className="space-y-1 py-4">
            {menuItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <li key={item.path} className="px-3">
                  <Link
                    href={item.path}
                    onClick={() => onClose()}
                    className={`group relative flex items-center gap-3 rounded-lg px-3 py-2.5 transition-all duration-200 ${
                      isActive
                        ? 'bg-indigo-100 font-semibold text-slate-900'
                        : 'font-medium text-slate-800 hover:bg-slate-100 hover:text-slate-800'
                    } `}
                  >
                    <span
                      className={`${isActive ? 'text-indigo-600' : 'text-indigo-600 '} transition-colors`}
                    >
                      {item.icon}
                    </span>
                    <span className="text-sm">{item.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </>
  );
}
