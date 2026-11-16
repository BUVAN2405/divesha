import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause, Volume2, VolumeX, Maximize2 } from 'lucide-react';
import { ProductTheme } from '../../types/theme';

export interface MediaItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  label: 'Close-up' | 'Worn Shot' | 'Front View' | 'Back View' | 'Artisanal Video';
  alt: string;
}

interface MediaCarouselProps {
  media: MediaItem[];
  productName: string;
  theme?: ProductTheme;
}

export const MediaCarousel: React.FC<MediaCarouselProps> = ({ media, productName, theme }) => {
  const isDark = Boolean(theme?.isDark);
  const isWestern = theme?.id === 'western';
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  // Auto-advance every 4 seconds unless hovered, touched, or video is playing
  useEffect(() => {
    // Check prefers-reduced-motion
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || isPaused || isVideoPlaying || media.length <= 1) {
      return;
    }

    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % media.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [isPaused, isVideoPlaying, media.length]);

  // Handle active slide change
  const handleSlideChange = (newIdx: number) => {
    if (isVideoPlaying && videoRef.current) {
      videoRef.current.pause();
      setIsVideoPlaying(false);
    }
    setActiveIdx(newIdx);
  };

  const handlePrev = () => {
    handleSlideChange((activeIdx - 1 + media.length) % media.length);
  };

  const handleNext = () => {
    handleSlideChange((activeIdx + 1) % media.length);
  };

  // Touch Swipe Handlers for mobile
  const onTouchStart = (e: React.TouchEvent) => {
    setIsPaused(true);
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    setIsPaused(false);
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (diff < -40) {
      handleNext();
    } else if (diff > 40) {
      handlePrev();
    }
    touchStartX.current = null;
  };

  const currentMedia = media[activeIdx] || media[0];

  return (
    <div
      className="w-full flex flex-col items-center"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Main 4:5 Aspect Ratio Stage */}
      <div
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className={`relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-xl select-none group border ${
          isWestern
            ? 'bg-[#f4eaf1] border-[#eadbe5]'
            : isDark
            ? 'bg-[#0b0b0e] border-[#2c2c36]'
            : 'bg-[#1f0d14] border-[#e5dcd0]'
        }`}
      >
        {/* Media Slide */}
        <div className="w-full h-full relative">
          {currentMedia.type === 'video' ? (
            <div className="w-full h-full relative flex items-center justify-center bg-black">
              <video
                ref={videoRef}
                src={currentMedia.url}
                playsInline
                muted={isMuted}
                loop
                onPlay={() => setIsVideoPlaying(true)}
                onPause={() => setIsVideoPlaying(false)}
                className="w-full h-full object-cover"
                poster={media[0]?.url}
              />

              {/* Video Play / Pause Overlay Button */}
              <button
                type="button"
                onClick={() => {
                  if (videoRef.current) {
                    if (videoRef.current.paused) {
                      videoRef.current.play();
                    } else {
                      videoRef.current.pause();
                    }
                  }
                }}
                aria-label={isVideoPlaying ? 'Pause artisan video' : 'Play artisan video'}
                className="absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/40 transition-colors"
              >
                {!isVideoPlaying && (
                  <span
                    className={`w-16 h-16 rounded-full bg-white/90 hover:bg-white shadow-2xl flex items-center justify-center transition-transform hover:scale-110 ${
                      isWestern ? 'text-[#854a63]' : 'text-[#781028]'
                    }`}
                  >
                    <Play className="w-7 h-7 fill-current ml-1" />
                  </span>
                )}
              </button>

              {/* Sound toggle button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (videoRef.current) {
                    videoRef.current.muted = !isMuted;
                    setIsMuted(!isMuted);
                  }
                }}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center absolute bottom-4 right-4 p-2 rounded-full bg-black/60 text-white backdrop-blur-md hover:bg-black/80 transition-colors z-20 cursor-pointer"
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>
          ) : (
            <img
              src={currentMedia.url}
              alt={`${productName} - ${currentMedia.label}`}
              className="w-full h-full object-cover object-top transition-all duration-500 ease-out"
              loading={activeIdx === 0 ? 'eager' : 'lazy'}
              referrerPolicy="no-referrer"
            />
          )}

          {/* Media Label Badge (Close-up, Worn Shot, etc.) */}
          <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/20 text-white font-sans text-xs font-semibold tracking-[0.12em] uppercase shadow-md pointer-events-none z-10">
            {currentMedia.label}
          </span>
        </div>

        {/* Desktop Navigation Arrows (hidden on touch/mobile) */}
        {media.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="hidden lg:flex items-center justify-center min-w-[44px] min-h-[44px] absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/85 hover:bg-white text-[#2b171f] shadow-lg border border-[#e2d5c3] transition-all transform hover:scale-105 active:scale-95 z-20 opacity-0 group-hover:opacity-100 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="hidden lg:flex items-center justify-center min-w-[44px] min-h-[44px] absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/85 hover:bg-white text-[#2b171f] shadow-lg border border-[#e2d5c3] transition-all transform hover:scale-105 active:scale-95 z-20 opacity-0 group-hover:opacity-100 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {/* Slide Indicator Dots (Visible on mobile & desktop) */}
      <div className="flex items-center gap-2 mt-4" role="tablist">
        {media.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={activeIdx === idx}
            aria-label={`Jump to slide ${idx + 1}: ${item.label}`}
            onClick={() => handleSlideChange(idx)}
            className={`transition-all duration-300 rounded-full h-1.5 ${
              activeIdx === idx
                ? isWestern
                  ? 'w-6 bg-[#a9647d]'
                  : isDark
                  ? 'w-6 bg-[#dcc18e]'
                  : 'w-6 bg-[#781028]'
                : isWestern
                ? 'w-1.5 bg-[#dfc8d8] hover:bg-[#be9eb4]'
                : isDark
                ? 'w-1.5 bg-[#3d3d48] hover:bg-[#6b6b78]'
                : 'w-1.5 bg-[#d9cebe] hover:bg-[#a89886]'
            }`}
          />
        ))}
      </div>

      {/* Desktop Thumbnail Strip (Jumps to slide on tap) */}
      <div className="hidden lg:flex items-center gap-3 mt-4 w-full">
        {media.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => handleSlideChange(idx)}
            aria-label={`Show ${item.label}`}
            className={`relative flex-1 aspect-[4/5] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
              isWestern ? 'bg-[#f4eaf1]' : isDark ? 'bg-[#0b0b0e]' : 'bg-[#240a12]'
            } ${
              activeIdx === idx
                ? isWestern
                  ? 'border-[#a9647d] shadow-md ring-2 ring-[#a9647d]/30 scale-102'
                  : isDark
                  ? 'border-[#dcc18e] shadow-md ring-2 ring-[#dcc18e]/30 scale-102'
                  : 'border-[#781028] shadow-md ring-2 ring-[#781028]/30 scale-102'
                : isWestern
                ? 'border-[#eadbe5] opacity-75 hover:opacity-100'
                : isDark
                ? 'border-[#2c2c36] opacity-70 hover:opacity-100'
                : 'border-[#dfd3c0] opacity-70 hover:opacity-100'
            }`}
          >
            {item.type === 'video' ? (
              <div className="w-full h-full relative flex items-center justify-center bg-black/60">
                <img
                  src={media[0]?.url}
                  alt={item.label}
                  className="w-full h-full object-cover"
                />
                <span className="absolute inset-0 bg-black/40 flex items-center justify-center text-white">
                  <Play className="w-4 h-4 fill-current" />
                </span>
              </div>
            ) : (
              <img
                src={item.url}
                alt={item.label}
                className="w-full h-full object-cover object-top"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            )}
            <span className="absolute bottom-1 inset-x-0 text-center text-xs font-semibold text-white bg-black/70 py-1 truncate px-1">
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
