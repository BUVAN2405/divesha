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
  Heart,
  ShoppingBag,
} from 'lucide-react';
import { MUSE_REELS, ReelItem } from '../data/sareeData';
import { ambientAudio } from '../utils/audioSynthesizer';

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
  const [progress, setProgress] = useState(15);
  const [fullScreenReel, setFullScreenReel] = useState<ReelItem | null>(null);
  const [modalSoundOn, setModalSoundOn] = useState(true);
  const progressTimer = useRef<number | null>(null);

  const activeReel = MUSE_REELS[activeIdx];

  // Animated gold progress bar for centre reel
  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 0;
        return prev + 1.2;
      });
    }, 250);
    return () => clearInterval(interval);
  }, [isPlaying, activeIdx]);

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
    ambientAudio.toggleSound(true);
    setModalSoundOn(true);
  };

  const closeFullScreen = () => {
    setFullScreenReel(null);
    ambientAudio.toggleSound(false);
    setModalSoundOn(false);
  };

  const toggleModalAudio = () => {
    const next = !modalSoundOn;
    ambientAudio.toggleSound(next);
    setModalSoundOn(next);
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
      className="scroll-mt-24 w-full bg-[#ebf1f0] py-12 md:py-16 lg:py-24 px-4 md:px-6 lg:px-8 relative overflow-hidden border-t border-[#d4e0de]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Top Header & Top-Right Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 sm:pb-6 border-b border-[#d4e0de] mb-12">
          <div>
            <span className="font-sans text-xs uppercase tracking-[0.12em] font-semibold text-[#9b7832] block mb-3">
              Architectural Backdrops
            </span>
            <h2 className="font-display text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold tracking-[-0.015em] leading-[1.18] text-[#0f2022]">
              Silk, in motion.
            </h2>
            <p className="mt-4 font-sans text-base text-[#3c5254] font-normal leading-[1.65] max-w-[65ch]">
              Five saree reels captured unscripted in South India's historic temple courtyards.
            </p>
          </div>

          {/* Top-Right Controls: Previous, Pause/Play, Next */}
          <div className="flex items-center gap-2 bg-white px-3 py-1 rounded-full border border-[#c7d8d6] shadow-xs self-start md:self-auto">
            <button
              onClick={handlePrev}
              aria-label="Previous reel"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-[#ebf2f1] text-[#0f3a3d] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              onClick={() => setIsPlaying(!isPlaying)}
              aria-label={isPlaying ? 'Pause reel preview' : 'Play reel preview'}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-[#ebf2f1] text-[#0f3a3d] transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4 fill-current" />
              )}
            </button>

            <button
              onClick={handleNext}
              aria-label="Next reel"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-[#ebf2f1] text-[#0f3a3d] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 3D Curved Arc of Vertical Reel Cards */}
        <div
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="relative flex items-center justify-center min-h-[460px] sm:min-h-[620px] overflow-hidden select-none touch-pan-y"
        >
          <div className="relative w-full max-w-5xl h-[520px] sm:h-[580px] flex items-center justify-center perspective-[1200px]">
            {MUSE_REELS.map((reel, idx) => {
              const diff = (idx - activeIdx + MUSE_REELS.length) % MUSE_REELS.length;
              let offset = diff;
              if (diff > MUSE_REELS.length / 2) {
                offset = diff - MUSE_REELS.length;
              }

              const isCenter = offset === 0;
              const isVisible = Math.abs(offset) <= 2;

              if (!isVisible) return null;

              // Arc positioning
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
              } else if (offset === -2) {
                xTrans = -440;
                zTrans = -160;
                rotY = 35;
                scale = 0.72;
                opacity = 0.35;
                zIndex = 10;
              } else if (offset === 2) {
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
                  className={`absolute w-[220px] sm:w-[280px] h-[400px] sm:h-[500px] rounded-3xl overflow-hidden shadow-2xl cursor-pointer transition-all duration-500 ease-out border border-[#c7d8d6] bg-[#091f21] ${
                    isCenter
                      ? 'ring-4 ring-[#c59e4d] shadow-[0_25px_60px_rgba(15,58,61,0.35)]'
                      : 'hover:opacity-85'
                  }`}
                >
                  {/* Poster Image */}
                  <img
                    src={reel.videoPoster}
                    alt={`${reel.title} at ${reel.location}`}
                    className="w-full h-full object-contain object-bottom pt-6"
                    referrerPolicy="no-referrer"
                  />

                  {/* Gradient Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/30" />

                  {/* Reel Top Bar: Reel Number & Duration */}
                  <div className="absolute top-4 inset-x-4 flex items-center justify-between text-white text-xs font-semibold z-20">
                    <span className="num px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/20 font-mono tracking-[0.02em] whitespace-nowrap">
                      {reel.reelNumber}
                    </span>
                    <div className="num flex items-center gap-2 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/20 tracking-[0.02em] whitespace-nowrap">
                      <Clock className="w-3.5 h-3.5 text-[#d4af37]" />
                      <span>{reel.durationFormatted}</span>
                    </div>
                  </div>

                  {/* Centre Reel Play Button & Tap Fullscreen Hint */}
                  {isCenter && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-20">
                      <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md border-2 border-[#d4af37] flex items-center justify-center text-white shadow-xl transform group-hover:scale-110 transition-transform">
                        {isPlaying ? (
                          <Play className="w-6 h-6 fill-current text-[#edd392] ml-1" />
                        ) : (
                          <Pause className="w-6 h-6 text-[#edd392]" />
                        )}
                      </div>
                      <span className="mt-3 text-xs uppercase tracking-[0.1em] text-[#f6ecd8] font-semibold bg-black/45 px-3 py-1 rounded-full backdrop-blur-xs">
                        Tap for full screen
                      </span>
                    </div>
                  )}

                  {/* Bottom Metadata: Fabric Type, Title & Location */}
                  <div className="absolute bottom-4 inset-x-4 z-20 text-white">
                    <span className="font-sans text-xs uppercase font-semibold tracking-[0.1em] text-[#e8c872] block">
                      {reel.fabric}
                    </span>
                    <h3 className="font-display text-lg sm:text-xl font-semibold tracking-[-0.01em] mt-1">
                      {reel.title}
                    </h3>
                    <div className="flex items-center gap-1 text-xs text-[#ded2c3] mt-1">
                      <MapPin className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                      <span className="truncate">{reel.location}</span>
                    </div>

                    {/* Gold Progress Bar on Centre Reel (Prompt specified) */}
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

      {/* Full-Screen Reel Modal with Sound (Prompt specified) */}
      {fullScreenReel && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={fullScreenReel.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-lg p-2 sm:p-4 animate-in fade-in duration-300"
        >
          {/* Mobile-Proportioned Vertical Reel Container */}
          <div className="relative w-full max-w-sm sm:max-w-md h-[92vh] max-h-[820px] rounded-3xl overflow-hidden bg-black shadow-2xl border border-white/15 flex flex-col justify-between">
            {/* Reel Video Surface */}
            <div className="absolute inset-0 z-0">
              <img
                src={fullScreenReel.videoPoster}
                alt={fullScreenReel.title}
                className="w-full h-full object-cover object-center scale-105 animate-pulse duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-transparent to-black/70" />
            </div>

            {/* Top Bar Controls */}
            <div className="relative z-20 p-6 flex items-center justify-between text-white">
              <div className="flex items-center gap-2">
                <span className="num px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-mono tracking-[0.02em] border border-white/20 whitespace-nowrap">
                  {fullScreenReel.reelNumber}
                </span>
                <span className="num text-xs font-semibold uppercase tracking-[0.08em] text-[#edd595] whitespace-nowrap">
                  {fullScreenReel.durationFormatted}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {/* Audio toggle */}
                <button
                  onClick={toggleModalAudio}
                  aria-label={modalSoundOn ? 'Mute reel audio' : 'Enable reel audio'}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white hover:bg-black/70 transition-colors cursor-pointer"
                >
                  {modalSoundOn ? (
                    <Volume2 className="w-4 h-4 text-[#edd595]" />
                  ) : (
                    <VolumeX className="w-4 h-4 text-white/70" />
                  )}
                </button>

                {/* Close Button */}
                <button
                  onClick={closeFullScreen}
                  aria-label="Close full screen reel"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white hover:bg-black/70 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Bottom Content & Reel Interaction */}
            <div className="relative z-20 p-6 text-white space-y-3">
              <div className="inline-block px-3 py-1 rounded-full bg-[#0f3a3d]/85 backdrop-blur-md border border-[#d4af37] text-xs font-semibold tracking-[0.1em] uppercase text-[#f4f7f7]">
                {fullScreenReel.fabric}
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.01em]">
                {fullScreenReel.title}
              </h3>

              <div className="flex items-center gap-2 font-sans text-xs text-[#c7d8d6]">
                <MapPin className="w-4 h-4 text-[#d4af37]" />
                <span>{fullScreenReel.location}</span>
              </div>

              <p className="font-quote text-base text-[#e3eceb] font-normal leading-[1.65] max-w-[55ch]">
                "{fullScreenReel.description}"
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center gap-3">
                <button
                  onClick={() => {
                    closeFullScreen();
                    onQuickShop?.({
                      id: fullScreenReel.id,
                      name: fullScreenReel.title,
                      price: 94000,
                      image: fullScreenReel.videoPoster,
                    });
                  }}
                  className="flex-1 min-h-[44px] flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-[#0f3a3d] hover:bg-[#165156] text-white font-semibold text-[13px] tracking-[0.08em] uppercase border border-[#d4af37] shadow-lg transition-all cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#edd595]" />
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
