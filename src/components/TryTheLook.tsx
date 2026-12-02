import React, { useState, useRef, useEffect, useCallback } from 'react';
import { LOOKS_DATA, LookBundle } from '../data/sareeData';

interface TryTheLookProps {
  onAddItemToBag?: (item: {
    id: string;
    name: string;
    price: number;
    image: string;
    category?: string;
  }) => void;
  onAddFullLookToBag?: (look: LookBundle) => void;
  onToggleWishlist?: (item: {
    id: string;
    name: string;
    price: number;
    image: string;
  }) => void;
  isWishlisted?: (id: string) => boolean;
}

export const TryTheLook: React.FC<TryTheLookProps> = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  // Drag handling state
  const stageRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const dragDistance = useRef(0);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? LOOKS_DATA.length - 1 : prev - 1));
  }, []);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === LOOKS_DATA.length - 1 ? 0 : prev + 1));
  }, []);

  // Auto-advance timer: moves every 3.5 seconds, pauses when hovered or dragged
  useEffect(() => {
    if (!isAutoPlaying || isHovered) return;
    const interval = setInterval(() => {
      handleNext();
    }, 3500);
    return () => clearInterval(interval);
  }, [isAutoPlaying, isHovered, handleNext]);

  // Drag & Touch swipe listeners
  const onMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    startX.current = e.clientX;
    dragDistance.current = 0;
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    dragDistance.current = e.clientX - startX.current;
  };

  const onMouseUp = () => {
    if (!isDragging.current) return;
    isDragging.current = false;
    if (dragDistance.current < -40) {
      handleNext();
    } else if (dragDistance.current > 40) {
      handlePrev();
    }
    dragDistance.current = 0;
  };

  const onTouchStart = (e: React.TouchEvent) => {
    isDragging.current = true;
    startX.current = e.touches[0].clientX;
    dragDistance.current = 0;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current) return;
    dragDistance.current = e.touches[0].clientX - startX.current;
  };

  const onTouchEnd = () => {
    if (!isDragging.current) return;
    isDragging.current = false;
    if (dragDistance.current < -35) {
      handleNext();
    } else if (dragDistance.current > 35) {
      handlePrev();
    }
    dragDistance.current = 0;
  };

  // Keyboard navigation when near section
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev]);

  return (
    <section
      id="try-the-look"
      className="scroll-mt-24 w-full bg-[#f4f7f7] py-12 md:py-16 lg:py-24 px-4 md:px-6 lg:px-8 relative overflow-hidden border-t border-[#dce6e4]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header & Counter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 sm:pb-6 border-b border-[#d6e2e0] mb-12">
          <div>
            <span className="font-sans text-xs uppercase tracking-[0.12em] font-semibold text-[#9b7832] block mb-3">
              Curated Ensembles
            </span>
            <h2 className="font-display text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold tracking-[-0.015em] leading-[1.18] text-[#0f2022]">
              Try the Look.
            </h2>
          </div>

        </div>

        {/* Centered Showcase Carousel Stage with 8 Styled Models */}
        <div className="flex justify-center w-full">
          {/* Drag/Scroll White Stage Carousel with 8 Models */}
          <div
            ref={stageRef}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => {
              setIsHovered(false);
              onMouseUp();
            }}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onTouchStart={(e) => {
              setIsHovered(true);
              onTouchStart(e);
            }}
            onTouchMove={onTouchMove}
            onTouchEnd={() => {
              setIsHovered(false);
              onTouchEnd();
            }}
            className="w-full max-w-5xl select-none cursor-grab active:cursor-grabbing relative flex flex-col items-center justify-center min-h-[460px] sm:min-h-[620px] bg-white rounded-3xl p-4 sm:p-8 border border-[#dce6e4] shadow-[0_16px_40px_rgba(15,32,34,0.05)] overflow-hidden touch-pan-y"
          >
            {/* Auto-Slide Hairline Progress Bar Indicator */}
            <div className="absolute top-0 inset-x-0 h-1 bg-[#e5eceb] overflow-hidden rounded-t-3xl z-30 pointer-events-none">
              <div
                key={`${currentIndex}-${isAutoPlaying}-${isHovered}`}
                className="h-full bg-gradient-to-r from-[#b8903e] via-[#196469] to-[#0f3a3d]"
                style={{
                  animation: isAutoPlaying && !isHovered ? 'autoSlideProgress 3.5s linear' : 'none',
                  width: !isAutoPlaying || isHovered ? '100%' : undefined,
                  opacity: !isAutoPlaying ? 0.35 : 1,
                }}
              />
            </div>
            {/* Ambient Stage Lighting & Pedestal Shadow */}
            <div className="absolute inset-0 bg-radial from-teal-50/40 via-white to-[#f6f9f9] pointer-events-none" />
            <div className="absolute bottom-6 w-3/4 h-8 bg-black/10 blur-xl rounded-full pointer-events-none" />

            {/* Stage Viewport */}
            <div className="relative w-full h-[420px] sm:h-[560px] flex items-center justify-center">
              {LOOKS_DATA.map((look, idx) => {
                const diff = (idx - currentIndex + LOOKS_DATA.length) % LOOKS_DATA.length;
                let offset = diff;
                if (diff > LOOKS_DATA.length / 2) {
                  offset = diff - LOOKS_DATA.length;
                }

                const isCenter = offset === 0;
                const isVisible = Math.abs(offset) <= 2;

                if (!isVisible) return null;

                // Center is sharp, sides blur and fade
                let transformStyle = '';
                let opacityStyle = 0.25;
                let blurStyle = 'blur-md';
                let zIndex = 10;

                if (isCenter) {
                  transformStyle = 'translateX(0) scale(1)';
                  opacityStyle = 1;
                  blurStyle = 'blur-none';
                  zIndex = 30;
                } else if (offset === -1) {
                  transformStyle = 'translateX(-50%) scale(0.82)';
                  opacityStyle = 0.45;
                  blurStyle = 'blur-xs';
                  zIndex = 20;
                } else if (offset === 1) {
                  transformStyle = 'translateX(50%) scale(0.82)';
                  opacityStyle = 0.45;
                  blurStyle = 'blur-xs';
                  zIndex = 20;
                } else if (offset < -1) {
                  transformStyle = 'translateX(-90%) scale(0.68)';
                  opacityStyle = 0.2;
                  blurStyle = 'blur-md';
                  zIndex = 10;
                } else if (offset > 1) {
                  transformStyle = 'translateX(90%) scale(0.68)';
                  opacityStyle = 0.2;
                  blurStyle = 'blur-md';
                  zIndex = 10;
                }

                return (
                  <div
                    key={look.id}
                    onClick={() => {
                      if (!isCenter) setCurrentIndex(idx);
                    }}
                    style={{
                      transform: transformStyle,
                      opacity: opacityStyle,
                      zIndex,
                    }}
                    className={`absolute transition-all duration-500 ease-out flex flex-col items-center ${blurStyle}`}
                  >
                    {/* Arch Framed Full-Length Model */}
                    <div
                      className={`relative w-[200px] sm:w-[310px] aspect-[3/4.6] rounded-t-full rounded-b-2xl overflow-hidden bg-[radial-gradient(circle_at_50%_35%,#1a4a4e_0%,#091f21_100%)] shadow-2xl transition-all duration-500 ${
                        isCenter
                          ? 'ring-4 ring-[#c59e4d]/70 shadow-[0_20px_50px_rgba(15,58,61,0.25)]'
                          : 'opacity-70 hover:opacity-90'
                      }`}
                    >
                      <img
                        src={look.modelImage}
                        alt={`Look ${look.name} model wearing ${look.colorName}`}
                        className="w-full h-full object-contain object-bottom pt-4"
                        referrerPolicy="no-referrer"
                      />

                      {/* Model Vignette */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

                      {/* Active Tag - positioned at bottom so model face and temple jewelry are never obscured */}
                      {isCenter && (
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-black/75 backdrop-blur-md border border-[#d4af37]/60 text-[#f5e5b8] text-xs font-medium tracking-[0.1em] uppercase pointer-events-none whitespace-nowrap shadow-md z-20">
                          {look.colorName}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Quick Selector Dots */}
            <div className="relative z-30 flex items-center gap-2 mt-4">
              {LOOKS_DATA.map((look, i) => (
                <button
                  key={look.id}
                  onClick={() => setCurrentIndex(i)}
                  aria-label={`Switch to look ${look.name}`}
                  className="min-w-[28px] min-h-[44px] flex items-center justify-center cursor-pointer"
                >
                  <span
                    className={`h-2 rounded-full transition-all block ${
                      currentIndex === i
                        ? 'w-7 bg-[#0f3a3d]'
                        : 'w-2 bg-[#c2d4d2] hover:bg-[#7fa19e]'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
