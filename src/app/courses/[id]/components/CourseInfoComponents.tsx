import React, { useState, useRef } from 'react';
import { CourseDetailResponse } from '@/types/courseDetail';
import { formatDate, formatCompactNumber } from '@/utils/formatters';
import {
  Play,
  Loader2,
  Eye,
  Heart,
  MessageCircle,
  Calendar,
  MessageSquare,
  Info,
  PhoneCall,
  MoreVertical,
} from 'lucide-react';

export const CourseMedia = ({
  course,
  onToggleFav,
  isFavoriting,
}: {
  course: CourseDetailResponse;
  onToggleFav: () => void;
  isFavoriting: boolean;
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isWaiting, setIsWaiting] = useState(false);

  const togglePlayPause = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      setHasStarted(true);
      setIsWaiting(true);
      videoRef.current.play().catch((err) => {
        console.error('Video ijro etishda xatolik:', err);
        setIsWaiting(false);
      });
    } else {
      videoRef.current.pause();
    }
  };

  return (
    <div className="group relative mb-8 flex aspect-video w-full items-center justify-center overflow-hidden rounded-2xl border border-gray-200 bg-black shadow-sm">
      {course.video && (
        <video
          ref={videoRef}
          className={`h-full w-full object-contain transition-opacity duration-500 ${hasStarted ? 'opacity-100' : 'hidden opacity-0'}`}
          playsInline
          controls={hasStarted}
          // Poster rasm (course.image) alohida ko'rsatiladi, shuning uchun video
          // baytlari faqat Play bosilganda yuklansin -> cold-load mobil ulanishni band qilmaydi.
          preload="none"
          poster={course.image || '/placeholder-course.jpg'}
          onWaiting={() => setIsWaiting(true)}
          onPlaying={() => {
            setIsWaiting(false);
            setIsPlaying(true);
          }}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
        >
          <source src={course.video} type="video/mp4" />
          Sizning brauzeringiz video formatini qo'llab-quvvatlamaydi.
        </video>
      )}

      {hasStarted && (
        <div
          className="absolute inset-x-0 top-0 bottom-16 z-10 cursor-pointer"
          onClick={togglePlayPause}
          title="To'xtatish / Davom ettirish"
        />
      )}

      {!hasStarted && (
        <div
          className="absolute inset-0 z-10 h-full w-full cursor-pointer"
          onClick={course.video ? togglePlayPause : undefined}
        >
          <img
            src={course.image || '/placeholder-course.jpg'}
            alt={course.title}
            className="absolute inset-0 h-full w-full object-contain opacity-90 transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
        </div>
      )}

      {course.video && !hasStarted && !isWaiting && (
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
          <div
            onClick={togglePlayPause}
            className="pointer-events-auto flex h-16 w-16 transform cursor-pointer items-center justify-center rounded-full border border-white/30 bg-black/40 text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-black/60 active:scale-95 md:h-20 md:w-20"
          >
            <Play
              size={32}
              className="ml-1 h-8 w-8 text-white drop-shadow-md md:ml-2 md:h-10 md:w-10"
              fill="currentColor"
            />
          </div>
        </div>
      )}

      {isWaiting && (
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="h-10 w-10 animate-spin text-white" />
          </div>
        </div>
      )}

      <button
        onClick={onToggleFav}
        disabled={isFavoriting}
        className={`absolute top-4 right-4 z-30 flex items-center justify-center rounded-full p-2.5 transition-all duration-300 outline-none active:scale-90 ${isFavoriting ? 'cursor-wait opacity-60' : ''} ${
          course.is_favorited
            ? 'bg-white shadow-md'
            : 'bg-black/40 backdrop-blur-sm hover:bg-black/60'
        }`}
        aria-label={course.is_favorited ? "Saqlanganlardan o'chirish" : "Saqlanganlarga qo'shish"}
      >
        <svg
          className={`h-5 w-5 transition-all duration-300 sm:h-6 sm:w-6 ${course.is_favorited ? 'text-gray-900' : 'text-white'}`}
          viewBox="0 0 24 24"
          fill={course.is_favorited ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth={course.is_favorited ? '1' : '2'}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
        </svg>
      </button>
    </div>
  );
};

export const CourseStats = ({
  course,
  onLike,
  isLiking = false,
}: {
  course: CourseDetailResponse;
  onLike: () => void;
  isLiking?: boolean;
}) => (
  <div className="mt-4 mb-8 flex flex-wrap items-center justify-center gap-6 border-b border-gray-200 px-2 pb-4 text-xs font-medium text-gray-800 sm:gap-12 sm:text-sm">
    <span className="flex items-center gap-1.5 text-gray-800" title="Ko'rishlar">
      <Eye size={18} />
      <span>{formatCompactNumber(course.view_count)}</span>
    </span>

    <span className="flex items-center gap-1.5 text-gray-800" title="Izohlar">
      <MessageCircle size={18} className="text-indigo-400" />
      <span>{formatCompactNumber(course.comment_count)}</span>
    </span>

    <button
      onClick={onLike}
      disabled={isLiking}
      className="group relative flex items-center gap-1.5 transition-transform outline-none active:scale-90"
      title="Layk bosish"
    >
      <div className="relative flex items-center justify-center">
        <Heart
          size={18}
          className={`relative z-10 transition-all duration-300 ${course.is_liked ? 'scale-110 text-red-500 drop-shadow-sm' : 'text-red-400'}`}
          fill={course.is_liked ? 'currentColor' : 'none'}
        />
      </div>
      <span
        className={`transition-colors duration-300 ${course.is_liked ? 'font-semibold text-gray-800' : 'text-gray-800'}`}
      >
        {formatCompactNumber(course.like_count)}
      </span>
    </button>

    <span className="flex items-center gap-1.5 text-gray-800" title="Yaratilgan sana">
      <Calendar size={16} />
      <span className="hidden sm:inline">{formatDate(course.created_at)}</span>
      <span className="sm:hidden">{formatDate(course.created_at).split(' ')[0]}</span>
    </span>
  </div>
);

type TabProps = {
  activeTab: string | null;
  reviewsCount: number;
  onTabChange: (id: any) => void;
  onReport: () => void;
};

export const CourseTabsNav = ({ activeTab, reviewsCount, onTabChange, onReport }: TabProps) => {
  const tabs = [
    { id: 'comments', label: `Izohlar`, icon: MessageSquare },
    { id: 'about', label: 'Kurs haqida', icon: Info },
    { id: 'contacts', label: 'Aloqa', icon: PhoneCall },
  ];

  return (
    <div className="relative mb-10 w-full">
      <div className="hide-scrollbar -mx-4 flex snap-x items-center justify-center gap-2.5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:justify-center sm:gap-4 sm:px-2">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(isActive ? null : tab.id)}
              className={`flex snap-center items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-medium whitespace-nowrap transition-all duration-200 outline-none sm:px-6 sm:py-3.5 sm:text-base ${
                isActive
                  ? 'border border-gray-900 bg-gray-900 text-white shadow-sm'
                  : 'border border-transparent bg-gray-200 text-gray-900 active:scale-95'
              }`}
            >
              <span className="tracking-wide">{tab.label}</span>
            </button>
          );
        })}

        {/* Shikoyat: 3 ta vertikal qizil nuqta -> shikoyat modali */}
        <button
          onClick={onReport}
          title="Shikoyat yuborish"
          aria-label="Shikoyat yuborish"
          className="flex shrink-0 snap-center items-center justify-center rounded-xl border border-transparent bg-gray-200 p-2 text-red-600 transition-all duration-200 outline-none hover:bg-red-50 hover:text-red-700 active:scale-95 sm:p-3.5"
        >
          <MoreVertical size={20} />
        </button>
      </div>
    </div>
  );
};
