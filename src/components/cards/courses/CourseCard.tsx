'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight,  Link as LinkIcon} from 'lucide-react';
import { formatDate, formatPrice } from '@/utils/formatters';
import Image from 'next/image';
import { getFullImageUrl } from '@/utils/url';
import { DiscoveryCourse } from '@/types/discovery';
import { ContactModal } from '@/components/modals/ContactModal';

const formatStatCount = (num: number) => {
  if (!num) return '0';
  if (num >= 1000000) return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  return num.toString();
};

const cleanMediaUrl = (url: string | null | undefined) => {
  if (!url) return null;
  const lastHttpIndex = url.lastIndexOf('http');
  if (lastHttpIndex > 0) {
    return url.substring(lastHttpIndex);
  }
  return url;
};

export const CourseCard = ({ item }: { item: DiscoveryCourse | any }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasUserInteracted, setHasUserInteracted] = useState(false);
  const [isLoadingVideo, setIsLoadingVideo] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  // Rasm yuklanmasa (sovuq edge kesh / sekin mobil ulanish), foydalanuvchi
  // sahifani yangilamasdan avtomatik qayta urinamiz (backoff bilan, 3 martagacha).
  const [imgRetry, setImgRetry] = useState(0);

  const contacts = item?.contacts_display || {};

  const formattedDate = formatDate(item?.created_at);
  const formattedPrice = formatPrice(item?.price);

  const safeImageUrl =
    getFullImageUrl(cleanMediaUrl(item?.image)) || '/images/default_course_image.png';
  const safeVideoUrl = getFullImageUrl(cleanMediaUrl(item?.video));

  // Qayta urinishда URL'ga token qo'shamiz -> brauzer yangi so'rov yuboradi.
  const posterSrc =
    imgRetry > 0
      ? `${safeImageUrl}${safeImageUrl.includes('?') ? '&' : '?'}retry=${imgRetry}`
      : safeImageUrl;

  const viewCount = formatStatCount(item?.view_count);
  const commentCount = formatStatCount(item?.comment_count);
  const likeCount = formatStatCount(item?.like_count);

  const locationText =
    item?.location_type === 'hybrid'
      ? 'Gibrid (OnLine/Offline)'
      : item?.location_type === 'online'
        ? 'Online'
        : 'Offline';

  const languageText =
    item?.language?.length > 0
      ? item.language.map((l: string) => l.toUpperCase()).join(', ')
      : "Noma'lum";

  const regionText = item?.regions?.length > 0 ? item.regions.join(', ') : '';
  const fullLocation = [regionText].filter(Boolean).join(', ') || 'No Location';

  const authorName = item?.author?.full_name || item?.author_name || "Noma'lum";
  const authorRole = item?.author?.role || item?.author_role || 'TEACHER';
  const authorId = item?.author?.id || item?.author_id;

  const authorProfileLink =
    authorRole === 'CENTER' ? `/center/${authorId}` : `/teacher/${authorId}`;

  const toggleVideo = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!hasUserInteracted) {
      setHasUserInteracted(true);
      setIsLoadingVideo(true);
    }

    setTimeout(() => {
      if (videoRef.current) {
        if (!videoRef.current.paused) {
          videoRef.current.pause();
        } else {
          const allVideos = document.querySelectorAll('video');
          allVideos.forEach((vid) => {
            if (vid !== videoRef.current && !vid.paused) {
              vid.pause();
            }
          });

          videoRef.current.muted = false;
          setIsLoadingVideo(true);
          videoRef.current.play().catch((err) => {
            if (err.name !== 'AbortError') {
              console.error('Video play error:', err);
            }
            setIsLoadingVideo(false);
            setIsPlaying(false);
          });
        }
      }
    }, 50);
  };

  const handleVideoEnded = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.muted = true;
    }
  };

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* --- MEDIA QISMI --- */}
      <div
        className="group relative h-0 shrink-0 cursor-pointer overflow-hidden bg-gray-100 pb-[56.25%]"
        onClick={toggleVideo}
      >
        {safeVideoUrl ? (
          <>
            <video
              ref={videoRef}
              className={`absolute top-0 left-0 h-full w-full bg-black object-contain transition-opacity duration-300 ${!isPlaying ? 'opacity-0' : 'opacity-100'}`}
              playsInline
              muted
              onPlay={() => setIsPlaying(true)}
              onPlaying={() => {
                setIsPlaying(true);
                setIsLoadingVideo(false);
              }}
              onWaiting={() => setIsLoadingVideo(true)}
              onPause={() => {
                setIsPlaying(false);
                setIsLoadingVideo(false);
              }}
              onEnded={handleVideoEnded}
            >
              {hasUserInteracted && <source src={safeVideoUrl} type="video/mp4" />}
            </video>

            {!isPlaying && (
              <Image
                src={posterSrc}
                alt={item?.title || 'Kurs rasmi'}
                fill
                unoptimized={true}
                onError={() => {
                  if (imgRetry < 3) {
                    setTimeout(
                      () => setImgRetry((r) => r + 1),
                      800 * (imgRetry + 1),
                    );
                  }
                }}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            )}

            <div
              className={`absolute inset-0 z-10 flex items-center justify-center transition-all duration-300 ${
                isPlaying && !isLoadingVideo
                  ? 'pointer-events-none opacity-0'
                  : 'bg-black/20 opacity-100 group-hover:bg-black/30'
              }`}
            >
              <button
                onClick={toggleVideo}
                className="transform transition-transform duration-200 hover:scale-110 focus:outline-none active:scale-95"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-white/20 shadow-lg backdrop-blur-sm">
                  {isLoadingVideo ? (
                    <svg
                      className="h-6 w-6 animate-spin text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                  ) : (
                    <svg className="ml-1 h-6 w-6 fill-current text-white" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  )}
                </div>
              </button>
            </div>
          </>
        ) : (
          <Image
            src={safeImageUrl}
            alt={item?.title || 'Kurs rasmi'}
            fill
            unoptimized={true}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
      </div>

      {/* --- QOLGAN KONTENT QISMI --- */}
      <div className="flex flex-grow flex-col p-4">

        {/* 1. Statistika va Sana */}
        <div className="mb-3 flex items-center justify-between border-b border-gray-200 pb-2 text-[11px] text-gray-500">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-gray-800" title="Ko'rildi">
              <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
              <span>{viewCount}</span>
            </div>
            <div className="flex items-center gap-1 text-gray-800" title="Layklar">
              <svg
                className="h-3.5 w-3.5 text-red-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
              <span>{likeCount}</span>
            </div>
            <div className="flex items-center gap-1 text-gray-800" title="Izohlar">
              <svg
                className="h-3.5 w-3.5 text-blue-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
              <span>{commentCount}</span>
            </div>
          </div>
          <div className="flex items-center gap-1 text-gray-800" title="Yaratilgan sana">
            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span>{formattedDate}</span>
          </div>
        </div>

        {/* 2. Sarlavha */}
        <h3 className="mb-2 line-clamp-2 text-[14px] leading-snug font-semibold text-gray-800">
          {item?.title || 'Nomsiz kurs'}
        </h3>

        {/* 3. Joylashuv turi va Til */}
        <div className="mb-2 flex items-center gap-3 text-[11px] text-gray-700">
          <div className="flex items-center gap-1">
            <svg
              className="h-3.5 w-3.5 text-indigo-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
              ></path>
            </svg>
            <span className="whitespace-nowrap">{locationText}</span>
          </div>
          <div className="flex items-center gap-1">
            <svg
              className="h-3.5 w-3.5 text-indigo-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
              ></path>
            </svg>
            <span className="font-medium whitespace-nowrap">{languageText}</span>
          </div>
        </div>

        {/* 4. Viloyat va Shahar */}
        <p className="mb-3 flex items-center gap-1.5 text-[11px] text-gray-600">
          <svg className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            ></path>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            ></path>
          </svg>
          <span className="truncate">{fullLocation}</span>
        </p>

        {/* 5. Muallif va Mentor */}
        <div className="mt-auto mb-3 flex w-full items-center gap-2 overflow-hidden">
          <Link
            href={authorProfileLink}
            className="group flex min-w-0 shrink cursor-pointer items-center gap-1.5"
          >
            <div
              className={`flex h-5 w-5 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gray-800 text-[10px] font-bold text-white`}
            >
              {authorName[0]?.toUpperCase()}
            </div>
            <span className="truncate text-[12px] font-medium text-gray-700 group-hover:text-indigo-600 group-hover:underline">
              {authorName}
            </span>
          </Link>
        </div>

        {/* 6. Footer */}
        <div className="flex items-center justify-between border-t border-gray-100 pt-3">
          <p className="text-[12px]">
            <span className="text-[15px] font-bold text-gray-800">{formattedPrice}</span>
          </p>

          {/* Yonma-yon 2 ta tugma: Aloqa + Batafsil (o'q belgisi) */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsContactOpen(true)}
              title="Aloqa ma'lumotlari"
              aria-label="Aloqa ma'lumotlarini ko'rish"
              className="flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-[12px] font-medium text-indigo-700 transition-all hover:border-indigo-300 hover:bg-indigo-100 hover:shadow-sm active:scale-95"
            >
              <LinkIcon size={16} />
            </button>

            <Link
              href={`/courses/${item?.slug || item?.id}`}
              title="Batafsil"
              aria-label="Kurs haqida batafsil"
              className="flex items-center justify-center rounded-lg bg-gray-900 px-3 py-1.5 text-white transition-colors hover:bg-gray-800 hover:shadow-md"
            >
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>

      {/* Aloqa ma'lumotlari modali */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        title={item?.title || 'Aloqa'}
        contacts={contacts}
      />
    </div>
  );
};