'use client';

import React, { useState, useRef } from 'react';
import { Play } from 'lucide-react';

interface VideoPlayerProps {
  videoUrl: string;
  thumbnailUrl?: string;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ videoUrl, thumbnailUrl }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlay = () => {
    setIsPlaying(true);
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.play();
      }
    }, 100);
  };

  return (
    <div
      className="group relative flex aspect-video w-full cursor-pointer items-center justify-center overflow-hidden rounded-2xl bg-black shadow-lg"
      onClick={!isPlaying ? handlePlay : undefined}
    >
      {!isPlaying && (
        <>
          {thumbnailUrl ? (
            <img src={thumbnailUrl} alt="Kurs videosi" className="h-full w-full object-contain" />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gray-900">
              <span className="text-gray-500">Video muqovasi mavjud emas</span>
            </div>
          )}

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-16 w-16 scale-95 items-center justify-center rounded-full bg-black/40 shadow-xl backdrop-blur-sm transition-all duration-300 group-hover:scale-100 group-hover:bg-indigo-600 sm:h-20 sm:w-20">
              <Play className="ml-1.5 h-8 w-8 fill-white text-white sm:h-10 sm:w-10" />
            </div>
          </div>
        </>
      )}

      <video
        ref={videoRef}
        src={videoUrl}
        controls={isPlaying}
        // Foydalanuvchi Play bosmaguncha video baytlari yuklanmaydi -> cold-load'da
        // sekin mobil ulanishni band qilmaydi. Play bosilganda handlePlay() yuklaydi.
        preload="none"
        poster={thumbnailUrl}
        className={`h-full w-full object-contain outline-none ${!isPlaying ? 'hidden' : 'block'}`}
      >
        Sizning brauzeringiz ushbu videoni qo'llab-quvvatlamaydi.
      </video>
    </div>
  );
};
