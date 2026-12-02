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
  ExternalLink,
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
  const [progress, setProgress] = useState(15);
  const [fullScreenReel, setFullScreenReel] = useState<ReelItem | null>(null);

  const activeReel = MUSE_REELS[activeIdx];

  // Animated progress bar for active reel indicator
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
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 sm:pb-6 border-b border-[#dfd6c7] mb-10">
          <div>
            <span className="font-sans text-xs uppercase tracking-[0.08em] font-semibold text-[#825f1d] block mb-3">
              Architectural Backdrops
            </span>
            <h2 className="font-display text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold tracking-[-0.015em] leading-[1.18] text-[#1c1917]">
              Silk, in motion.
            </h2>
            <p className="mt-4 font-sans text-base text-[#575049] font-normal leading-[1.65] max-w-[65ch]">
              Five authentic reels from{' '}
              <a
                href="https://www.instagram.com/diveshaseelai/"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-[#2c1c12] underline underline-offset-4 hover:text-[#825f1d]"
              >
                @diveshaseelai
              </a>{' '}
              showcasing sculpted corsetry and heirloom drapes in motion.
            </p>
          </div>

          {/* Top-Right Controls: Previous, Pause/Play Indicator, Next */}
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
              aria-label={isPlaying ? 'Pause reel timeline' : 'Resume reel timeline'}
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

        {/* 3D Curved Arc of Vertical Reel Cards */}
        <div
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="relative flex items-center justify-center min-h-[500px] sm:min-h-[620px] overflow-hidden select-none touch-pan-y"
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
                xTrans = -260;
                zTrans = -60;
                rotY = 22;
                scale = 0.84;
                opacity = 0.68;
                zIndex = 20;
              } else if (offset === 1) {
                xTrans = 260;
                zTrans = -60;
                rotY = -22;
                scale = 0.84;
                opacity = 0.68;
                zIndex = 20;
              } else if (offset < -1) {
                xTrans = -460;
                zTrans = -160;
                rotY = 35;
                scale = 0.72;
                opacity = 0.35;
                zIndex = 10;
              } else {
                xTrans = 460;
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
                    if (!isCenter) {
                      setActiveIdx(idx);
                      setProgress(0);
                    }
                  }}
                  style={{
                    transform: `translateX(${xTrans}px) translateZ(${zTrans}px) rotateY(${rotY}deg) scale(${scale})`,
                    opacity,
                    zIndex,
                  }}
                  className={`absolute w-[270px] sm:w-[320px] h-[470px] sm:h-[550px] rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 ease-out border border-[#d6cbb8] bg-[#1c140e] ${
                    isCenter
                      ? 'ring-4 ring-[#c59e4d] shadow-[0_25px_60px_rgba(44,28,18,0.28)]'
                      : 'cursor-pointer hover:opacity-90'
                  }`}
                >
                  {isCenter ? (
                    <div className="relative w-full h-full flex flex-col bg-white">
                      {/* Top Compact Overlay Controls over active Instagram Reel */}
                      <div className="flex items-center justify-between px-3 py-2 bg-[#1c140e] text-white text-xs font-semibold shrink-0">
                        <span className="num px-2.5 py-0.5 rounded-full bg-white/10 border border-white/20 tracking-[0.02em]">
                          {reel.reelNumber}
                        </span>
                        <span className="truncate px-2 text-[#f0d48a] font-medium">
                          {reel.title}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openFullScreen(reel);
                          }}
                          aria-label={`Open ${reel.title} in full screen`}
                          className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                          title="Expand full screen"
                        >
                          <Maximize2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Official Instagram Reel Video Embed */}
                      <div className="relative flex-1 min-h-0 bg-[#1c140e]">
                        <iframe
                          key={reel.id}
                          src={reel.instagramEmbedUrl}
                          title={`${reel.title} — Divesha Seelai Instagram Reel`}
                          className="w-full h-full border-0"
                          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                          allowFullScreen
                          loading="lazy"
                        />
                      </div>

                      {/* Bottom Progress Hairline */}
                      <div className="h-1 w-full bg-[#e5dccd] shrink-0">
                        <div
                          className="h-full bg-gradient-to-r from-[#825f1d] to-[#2c1c12] transition-all duration-300"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  ) : (
                    <>
                      {/* Side Card Poster Image */}
                      <img
                        src={reel.videoPoster}
                        alt={`${reel.title} — ${reel.fabric}`}
                        className="w-full h-full object-cover object-top"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/30" />
                      <div className="absolute top-4 inset-x-4 flex items-center justify-between text-white text-xs font-semibold z-20">
                        <span className="num px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/20 tracking-[0.02em] whitespace-nowrap">
                          {reel.reelNumber}
                        </span>
                        <div className="num flex items-center gap-2 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/20 tracking-[0.02em] whitespace-nowrap">
                          <Clock className="w-3.5 h-3.5 text-[#d4af37]" />
                          <span>{reel.durationFormatted}</span>
                        </div>
                      </div>
                      <div className="absolute bottom-4 inset-x-4 z-20 text-white">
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
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Reel Footer Caption + Direct Link & Shop Action */}
        <div className="mt-6 max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 px-5 py-4 rounded-2xl bg-[#f5efe6] border border-[#dfd6c7]">
          <div className="text-center sm:text-left">
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#825f1d] block">
              {activeReel.fabric}
            </span>
            <p className="font-display text-lg font-semibold text-[#1c1917] leading-snug">
              {activeReel.title}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
            <a
              href={activeReel.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#2c1c12] text-[#2c1c12] hover:bg-[#2c1c12] hover:text-white text-xs font-semibold uppercase tracking-[0.06em] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Watch on Instagram</span>
            </a>
            <button
              type="button"
              onClick={() => openFullScreen(activeReel)}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2c1c12] hover:bg-[#442c16] text-white text-xs font-semibold uppercase tracking-[0.06em] transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5 text-[#f0d48a]" aria-hidden="true" />
              <span>Full View</span>
            </button>
          </div>
        </div>
      </div>

      {/* Full-Screen Reel Modal */}
      {fullScreenReel && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={fullScreenReel.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-lg p-2 sm:p-4 animate-in fade-in duration-300"
        >
          <div className="relative w-full max-w-sm sm:max-w-md h-[92vh] max-h-[820px] rounded-3xl overflow-hidden bg-[#1c140e] shadow-2xl border border-white/15 flex flex-col justify-between">
            {/* Top Bar Controls */}
            <div className="relative z-20 px-4 py-3 flex items-center justify-between text-white border-b border-white/10 shrink-0">
              <div className="flex items-center gap-2">
                <span className="num px-3 py-1 rounded-full bg-white/10 text-xs font-semibold tracking-[0.02em] border border-white/20 whitespace-nowrap">
                  {fullScreenReel.reelNumber}
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#f0d48a] truncate">
                  @diveshaseelai
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={fullScreenReel.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open reel on Instagram"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={closeFullScreen}
                  aria-label="Close full screen reel"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Live Instagram Reel Embed Viewport */}
            <div className="relative flex-1 min-h-0 bg-white">
              <iframe
                src={fullScreenReel.instagramEmbedUrl}
                title={`${fullScreenReel.title} — Divesha Seelai Instagram Reel`}
                className="w-full h-full border-0"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            {/* Bottom Content & Reel Interaction */}
            <div className="relative z-20 p-4 bg-[#1c140e] text-white space-y-2 border-t border-white/10 shrink-0">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold truncate">
                  {fullScreenReel.title}
                </h3>
                <span className="text-xs text-[#f0d48a] font-medium shrink-0">
                  {fullScreenReel.fabric}
                </span>
              </div>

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
                className="w-full min-h-[44px] flex items-center justify-center gap-2 py-2.5 px-6 rounded-full bg-[#2c1c12] hover:bg-[#442c16] text-white font-semibold text-xs tracking-[0.06em] uppercase border border-[#d4af37] shadow-lg transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-[#f0d48a]" />
                <span>Drape this Silk</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
