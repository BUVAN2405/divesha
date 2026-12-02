import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Clock,
  Maximize2,
  X,
  Volume2,
  VolumeX,
  ShoppingBag,
} from 'lucide-react';
import { MUSE_REELS, ReelItem } from '../data/sareeData';

interface TheMuseReelsProps {
  onQuickShop?: (item: {
    id: string;
    name: string;
    price: number;
    image: string;
  }) => void;
}

export const TheMuseReels: React.FC<TheMuseReelsProps> = ({ onQuickShop }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(15);
  const [fullScreenReel, setFullScreenReel] = useState<ReelItem | null>(null);
  const centerVideoRef = useRef<HTMLVideoElement | null>(null);

  const activeReel = MUSE_REELS[activeIdx];

  // Keep progress indicator running when previewing without MP4 stream
  useEffect(() => {
    if (!isPlaying || activeReel.videoUrl) return;
    const interval = window.setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 1.2));
    }, 250);
    return () => clearInterval(interval);
  }, [isPlaying, activeIdx, activeReel.videoUrl]);

  // Sync play/pause & mute state on native HTML5 <video>
  useEffect(() => {
    const vid = centerVideoRef.current;
    if (!vid) return;
    vid.muted = isMuted;
    if (isPlaying) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [isPlaying, isMuted, activeIdx]);

  // Close full-screen reel modal on Escape
  useEffect(() => {
    if (!fullScreenReel) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullScreenReel(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fullScreenReel]);

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? MUSE_REELS.length - 1 : prev - 1));
    setProgress(0);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev === MUSE_REELS.length - 1 ? 0 : prev + 1));
    setProgress(0);
  };

  const openFullScreen = (reel: ReelItem) => {
    setFullScreenReel(reel);
  };

  const closeFullScreen = () => {
    setFullScreenReel(null);
  };

  const touchStartX = useRef<number | null>(null);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (diff < -35) handleNext();
    else if (diff > 35) handlePrev();
    touchStartX.current = null;
  };

  return (
    <section
      id="muse-reels"
      className="scroll-mt-24 w-full bg-[#faf8f5] py-14 lg:py-24 px-4 md:px-6 lg:px-8 relative overflow-x-clip border-t border-[#dfd6c7]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Top Header & Top-Right Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 sm:pb-6 border-b border-[#dfd6c7] mb-12">
          <div>
            <span className="font-sans text-xs uppercase tracking-[0.08em] font-semibold text-[#825f1d] block mb-3">
              Architectural Backdrops
            </span>
            <h2 className="font-display text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold tracking-[-0.015em] leading-[1.18] text-[#1c1917]">
              Silk, in motion.
            </h2>
            <p className="mt-4 font-sans text-base text-[#575049] font-normal leading-[1.65] max-w-[65ch]">
              Five couture reels showcasing sculpted corsetry and heirloom silk drapes in motion.
            </p>
          </div>

          {/* Top-Right Controls: Previous, Pause/Play, Next */}
          <div className="flex items-center gap-2 bg-white px-3 py-1 rounded-full border border-[#d6cbb8] shadow-xs self-start md:self-auto">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous reel"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-[#f5efe6] text-[#2c1c12] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              aria-label={isPlaying ? 'Pause reel' : 'Play reel'}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-[#f5efe6] text-[#2c1c12] transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4 fill-current" />
              )}
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next reel"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-[#f5efe6] text-[#2c1c12] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 3D Curved Arc of Vertical 9:16 Video Cards */}
        <div
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="relative flex items-center justify-center min-h-[460px] sm:min-h-[600px] overflow-hidden select-none touch-pan-y"
        >
          <div className="relative w-full max-w-5xl h-[500px] sm:h-[580px] flex items-center justify-center perspective-[1200px]">
            {MUSE_REELS.map((reel, idx) => {
              const diff = (idx - activeIdx + MUSE_REELS.length) % MUSE_REELS.length;
              let offset = diff;
              if (diff > MUSE_REELS.length / 2) {
                offset = diff - MUSE_REELS.length;
              }

              const isCenter = offset === 0;
              const isVisible = Math.abs(offset) <= 2;

              if (!isVisible) return null;

              let xTrans = 0;
              let zTrans = 0;
              let rotY = 0;
              let scale = 1;
              let opacity = 1;
              let zIndex = 30;

              if (isCenter) {
                xTrans = 0;
                zTrans = 50;
                rotY = 0;
                scale = 1;
                opacity = 1;
                zIndex = 30;
              } else if (offset === -1) {
                xTrans = -240;
                zTrans = -60;
                rotY = 22;
                scale = 0.84;
                opacity = 0.65;
                zIndex = 20;
              } else if (offset === 1) {
                xTrans = 240;
                zTrans = -60;
                rotY = -22;
                scale = 0.84;
                opacity = 0.65;
                zIndex = 20;
              } else if (offset < -1) {
                xTrans = -440;
                zTrans = -160;
                rotY = 35;
                scale = 0.72;
                opacity = 0.35;
                zIndex = 10;
              } else {
                xTrans = 440;
                zTrans = -160;
                rotY = -35;
                scale = 0.72;
                opacity = 0.35;
                zIndex = 10;
              }

              return (
                <div
                  key={reel.id}
                  onClick={() => {
                    if (isCenter) {
                      openFullScreen(reel);
                    } else {
                      setActiveIdx(idx);
                      setProgress(0);
                    }
                  }}
                  style={{
                    transform: `translateX(${xTrans}px) translateZ(${zTrans}px) rotateY(${rotY}deg) scale(${scale})`,
                    opacity,
                    zIndex,
                  }}
                  className={`group absolute w-[230px] sm:w-[290px] h-[410px] sm:h-[515px] rounded-3xl overflow-hidden shadow-2xl cursor-pointer transition-all duration-500 ease-out border border-[#d6cbb8] bg-[#1c140e] ${
                    isCenter
                      ? 'ring-4 ring-[#c59e4d] shadow-[0_25px_60px_rgba(44,28,18,0.3)]'
                      : 'hover:opacity-85'
                  }`}
                >
                  {/* Native Pure Video on Center Card when videoUrl exists, otherwise crisp Poster */}
                  {isCenter && reel.videoUrl ? (
                    <video
                      ref={centerVideoRef}
                      key={reel.videoUrl}
                      src={reel.videoUrl}
                      poster={reel.videoPoster}
                      autoPlay={isPlaying}
                      muted={isMuted}
                      loop
                      playsInline
                      onTimeUpdate={(e) => {
                        const v = e.currentTarget;
                        if (v.duration) setProgress((v.currentTime / v.duration) * 100);
                      }}
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <img
                      src={reel.videoPoster}
                      alt={`${reel.title} — ${reel.fabric}`}
                      className={`w-full h-full object-cover object-top transition-transform duration-700 ${
                        isCenter && isPlaying ? 'scale-105' : 'scale-100'
                      }`}
                      referrerPolicy="no-referrer"
                    />
                  )}

                  {/* Gradient Scrim */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30" />

                  {/* Top Bar: Reel Counter & Audio/Fullscreen Controls */}
                  <div className="absolute top-4 inset-x-4 flex items-center justify-between text-white text-xs font-semibold z-20">
                    <span className="num px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/20 tracking-[0.02em] whitespace-nowrap">
                      {reel.reelNumber}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {isCenter && reel.videoUrl && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsMuted((prev) => !prev);
                          }}
                          aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                          className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-white hover:bg-black/80 cursor-pointer"
                        >
                          {isMuted ? (
                            <VolumeX className="w-4 h-4" />
                          ) : (
                            <Volume2 className="w-4 h-4 text-[#f0d48a]" />
                          )}
                        </button>
                      )}
                      {isCenter ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openFullScreen(reel);
                          }}
                          aria-label={`Open ${reel.title} in full screen`}
                          className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-white hover:bg-black/80 cursor-pointer"
                        >
                          <Maximize2 className="w-4 h-4" />
                        </button>
                      ) : (
                        <div className="num flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/20 tracking-[0.02em] whitespace-nowrap">
                          <Clock className="w-3.5 h-3.5 text-[#d4af37]" />
                          <span>{reel.durationFormatted}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Center Play Indicator when Paused or Awaiting Video Tap */}
                  {isCenter && (!isPlaying || !reel.videoUrl) && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-20">
                      <div className="w-14 h-14 rounded-full bg-black/45 backdrop-blur-md border-2 border-[#d4af37] flex items-center justify-center text-white shadow-xl transition-transform group-hover:scale-110">
                        {isPlaying ? (
                          <Play className="w-6 h-6 fill-current text-[#f0d48a] ml-0.5" />
                        ) : (
                          <Pause className="w-6 h-6 text-[#f0d48a]" />
                        )}
                      </div>
                    </div>
                  )}

                  {/* Bottom Metadata */}
                  <div className="pointer-events-none absolute bottom-4 inset-x-4 z-20 text-white">
                    <span className="font-sans text-xs uppercase font-semibold tracking-[0.08em] text-[#e8c872] block">
                      {reel.fabric}
                    </span>
                    <h3 className="font-display text-lg sm:text-xl font-semibold tracking-[-0.01em] mt-1">
                      {reel.title}
                    </h3>
                    <div className="flex items-center gap-1 text-xs text-[#ded2c3] mt-1">
                      <MapPin className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                      <span className="truncate">{reel.location}</span>
                    </div>

                    {isCenter && (
                      <div className="mt-3 w-full h-1 bg-white/30 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#d4af37] to-[#f7e6a8] transition-all duration-300"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Pure Video Full-Screen Reel Modal (No Instagram UI Chrome) */}
      {fullScreenReel && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={fullScreenReel.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-lg p-2 sm:p-4 animate-in fade-in duration-300"
        >
          <div className="relative w-full max-w-sm sm:max-w-md h-[92vh] max-h-[820px] rounded-3xl overflow-hidden bg-black shadow-2xl border border-white/15 flex flex-col justify-between">
            {/* Video / Poster Surface */}
            <div className="absolute inset-0 z-0">
              {fullScreenReel.videoUrl ? (
                <video
                  src={fullScreenReel.videoUrl}
                  poster={fullScreenReel.videoPoster}
                  autoPlay
                  muted={isMuted}
                  loop
                  playsInline
                  controls
                  className="w-full h-full object-cover"
                />
              ) : (
                <img
                  src={fullScreenReel.videoPoster}
                  alt={fullScreenReel.title}
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/60" />
            </div>

            {/* Top Bar Controls */}
            <div className="relative z-20 p-5 flex items-center justify-between text-white">
              <div className="flex items-center gap-2">
                <span className="num px-3 py-1 rounded-full bg-black/45 backdrop-blur-md text-xs font-semibold tracking-[0.02em] border border-white/20 whitespace-nowrap">
                  {fullScreenReel.reelNumber}
                </span>
                <span className="num text-xs font-semibold uppercase tracking-[0.08em] text-[#f0d48a] whitespace-nowrap">
                  {fullScreenReel.durationFormatted}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {fullScreenReel.videoUrl && (
                  <button
                    type="button"
                    onClick={() => setIsMuted((prev) => !prev)}
                    aria-label={isMuted ? 'Unmute video audio' : 'Mute video audio'}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white hover:bg-black/75 transition-colors cursor-pointer"
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4 text-white/80" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-[#f0d48a]" />
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={closeFullScreen}
                  aria-label="Close full screen reel"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white hover:bg-black/75 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Bottom Overlay Details */}
            <div className="relative z-20 p-6 text-white space-y-3">
              <div className="inline-block px-3 py-1 rounded-full bg-[#2c1c12]/85 backdrop-blur-md border border-[#d4af37] text-xs font-semibold tracking-[0.08em] uppercase text-[#faf8f5]">
                {fullScreenReel.fabric}
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.01em]">
                {fullScreenReel.title}
              </h3>

              <div className="flex items-center gap-2 font-sans text-xs text-[#d6cbb8]">
                <MapPin className="w-4 h-4 text-[#d4af37]" />
                <span>{fullScreenReel.location}</span>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    closeFullScreen();
                    onQuickShop?.({
                      id: fullScreenReel.id,
                      name: fullScreenReel.title,
                      price: 24500,
                      image: fullScreenReel.videoPoster,
                    });
                  }}
                  className="flex-1 min-h-[44px] flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-[#2c1c12] hover:bg-[#442c16] text-white font-semibold text-xs tracking-[0.08em] uppercase border border-[#d4af37] shadow-lg transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#f0d48a]" />
                  <span>Drape this Silk</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
