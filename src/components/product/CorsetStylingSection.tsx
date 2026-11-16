import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  X,
  Play,
  Pause,
} from 'lucide-react';
import { ProductTheme, DEFAULT_PRODUCT_THEME } from '../../types/theme';

export interface CostumeStylingCard {
  id: string;
  costumeName: string;
  subtitle: string;
  cardImage: string;
  sliderImages: string[];
}

export const COSTUME_STYLING_CARDS: CostumeStylingCard[] = [
  {
    id: 'saree',
    costumeName: 'Saree',
    subtitle: 'Corset worn as a couture silk blouse',
    cardImage: '/assets/images/corset_saree_styling_1794505293446.jpg',
    sliderImages: [
      '/assets/images/corset_saree_styling_1794505293446.jpg',
      '/assets/images/corset_saree_modern_1794505833351.jpg',
      '/assets/images/saree_handloom_pallu_1794303957990.jpg',
    ],
  },
  {
    id: 'lehenga',
    costumeName: 'Lehenga',
    subtitle: 'Tucked into voluminous flared gala skirts',
    cardImage: '/assets/images/corset_lehenga_fusion_1794505294083.jpg',
    sliderImages: [
      '/assets/images/corset_lehenga_fusion_1794505294083.jpg',
      '/assets/images/corset_lehenga_gold_1794505833160.jpg',
      '/assets/images/saree_ivory_gold_1794303957282.jpg',
    ],
  },
  {
    id: 'jeans',
    costumeName: 'Jeans',
    subtitle: 'Casual & streetwear denim pairing',
    cardImage: '/assets/images/corset_jeans_casual_1794505830068.jpg',
    sliderImages: [
      '/assets/images/corset_jeans_casual_1794505830068.jpg',
      '/assets/images/corset_jeans_chic_1794505832516.jpg',
      '/assets/images/corset_shirt_layering_1794505296842.jpg',
    ],
  },
  {
    id: 'trousers',
    costumeName: 'Trousers & Blazer',
    subtitle: 'Tailored wide-leg palazzo & power suits',
    cardImage: '/assets/images/corset_trouser_blazer_1794505295649.jpg',
    sliderImages: [
      '/assets/images/corset_trouser_blazer_1794505295649.jpg',
      '/assets/images/corset_shirt_layering_1794505296842.jpg',
      '/assets/images/corset_jeans_chic_1794505832516.jpg',
    ],
  },
  {
    id: 'dhoti-cape',
    costumeName: 'Dhoti & Cape',
    subtitle: 'Draped pre-pleated dhoti & airy organza cape',
    cardImage: '/assets/images/corset_dhoti_cape_1794505295608.jpg',
    sliderImages: [
      '/assets/images/corset_dhoti_cape_1794505295608.jpg',
      '/assets/images/corset_lehenga_gold_1794505833160.jpg',
      '/assets/images/corset_saree_modern_1794505833351.jpg',
    ],
  },
];

interface CorsetStylingSectionProps {
  theme?: ProductTheme;
}

export const CorsetStylingSection: React.FC<CorsetStylingSectionProps> = ({
  theme = DEFAULT_PRODUCT_THEME,
}) => {
  // Selected card whose images are shown in the centered overlay
  const [selectedCard, setSelectedCard] = useState<CostumeStylingCard | null>(null);

  // Active slide index
  const [activeSlideIdx, setActiveSlideIdx] = useState<number>(0);

  // Auto-play toggle
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(true);

  // Auto-play progress (0 - 100%)
  const [autoPlayProgress, setAutoPlayProgress] = useState<number>(0);

  // Temporary pause on hover
  const [isHovered, setIsHovered] = useState<boolean>(false);

  // Touch and mouse drag states for swipe sliding
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchCurrentX, setTouchCurrentX] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  // Timers
  const autoPlayTimerRef = useRef<NodeJS.Timeout | null>(null);
  const progressTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Prevent background scroll when overlay is active
  useEffect(() => {
    if (selectedCard) {
      const originalBodyOverflow = document.body.style.overflow;
      const originalHtmlOverflow = document.documentElement.style.overflow;

      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';

      return () => {
        document.body.style.overflow = originalBodyOverflow;
        document.documentElement.style.overflow = originalHtmlOverflow;
      };
    }
  }, [selectedCard]);

  // Handle open card
  const handleOpenCard = (card: CostumeStylingCard) => {
    setSelectedCard(card);
    setActiveSlideIdx(0);
    setAutoPlayProgress(0);
    setIsAutoPlaying(true);
  };

  // Handle close overlay
  const handleCloseOverlay = useCallback(() => {
    setSelectedCard(null);
    setAutoPlayProgress(0);
  }, []);

  const totalSlides = selectedCard ? selectedCard.sliderImages.length : 0;

  const handleNextSlide = useCallback(() => {
    if (!selectedCard) return;
    setActiveSlideIdx((prev) => (prev + 1) % selectedCard.sliderImages.length);
    setAutoPlayProgress(0);
  }, [selectedCard]);

  const handlePrevSlide = useCallback(() => {
    if (!selectedCard) return;
    setActiveSlideIdx((prev) =>
      prev === 0 ? selectedCard.sliderImages.length - 1 : prev - 1
    );
    setAutoPlayProgress(0);
  }, [selectedCard]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedCard) return;
      if (e.key === 'Escape') {
        handleCloseOverlay();
      } else if (e.key === 'ArrowRight') {
        handleNextSlide();
      } else if (e.key === 'ArrowLeft') {
        handlePrevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCard, handleCloseOverlay, handleNextSlide, handlePrevSlide]);

  // Auto-play loop
  useEffect(() => {
    if (!selectedCard || !isAutoPlaying || isHovered || isDragging) {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
      return;
    }

    const SLIDE_DURATION = 3500;
    const INTERVAL = 50;
    const step = (INTERVAL / SLIDE_DURATION) * 100;

    progressTimerRef.current = setInterval(() => {
      setAutoPlayProgress((prev) => (prev >= 100 ? 0 : prev + step));
    }, INTERVAL);

    autoPlayTimerRef.current = setInterval(() => {
      handleNextSlide();
    }, SLIDE_DURATION);

    return () => {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
    };
  }, [selectedCard, isAutoPlaying, isHovered, isDragging, handleNextSlide]);

  // Touch & Drag handlers for swiping images
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
    setTouchCurrentX(e.touches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    setTouchCurrentX(e.touches[0].clientX);
  };

  const onTouchEnd = () => {
    if (touchStartX !== null && touchCurrentX !== null) {
      const diff = touchStartX - touchCurrentX;
      if (diff > 45) {
        handleNextSlide();
      } else if (diff < -45) {
        handlePrevSlide();
      }
    }
    setTouchStartX(null);
    setTouchCurrentX(null);
  };

  const onMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setTouchStartX(e.clientX);
    setTouchCurrentX(e.clientX);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || touchStartX === null) return;
    setTouchCurrentX(e.clientX);
  };

  const onMouseUp = () => {
    if (isDragging && touchStartX !== null && touchCurrentX !== null) {
      const diff = touchStartX - touchCurrentX;
      if (diff > 45) {
        handleNextSlide();
      } else if (diff < -45) {
        handlePrevSlide();
      }
    }
    setIsDragging(false);
    setTouchStartX(null);
    setTouchCurrentX(null);
  };

  return (
    <section aria-label="How to style your corset" className="w-full">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 sm:mb-8">
        <div>
          <span
            style={{ color: theme.accentGold }}
            className="text-xs font-sans uppercase tracking-[0.12em] font-semibold block"
          >
            Costume Pairings
          </span>
          <h2
            style={{ color: theme.textPrimary }}
            className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-[-0.015em] leading-[1.2] mt-1 text-balance"
          >
            How to Style Your Corset
          </h2>
          <p
            style={{ color: theme.textMuted }}
            className="text-base leading-[1.65] mt-2 max-w-[60ch] font-sans"
          >
            Tap any costume card to preview real styling sample images in a full-screen view.
          </p>
        </div>

        <span style={{ color: theme.textMuted }} className="num text-xs hidden sm:block whitespace-nowrap">
          5 Signature Costume Pairings
        </span>
      </div>

      {/* Grid of Five Interactive Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
        {COSTUME_STYLING_CARDS.map((card) => (
          <article
            key={card.id}
            onClick={() => handleOpenCard(card)}
            style={{
              backgroundColor: theme.cardBg,
              borderColor: theme.cardBorder,
            }}
            className="group cursor-pointer rounded-2xl border p-2 sm:p-3 transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 overflow-hidden flex flex-col items-center justify-center"
            title="Click to view styling looks in full overlay"
          >
            <div
              className={`w-full aspect-[3/4] rounded-xl overflow-hidden relative ${
                theme.id === 'western' ? 'bg-[#f4eaf1]' : 'bg-[#24130d]'
              }`}
            >
              <img
                src={card.cardImage}
                alt=""
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-108"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
          </article>
        ))}
      </div>

      {/* CENTERED BIG OVERLAY CARD (Images Only, Clean, Slider with Drag & Auto-play) */}
      {selectedCard && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Corset styling with ${selectedCard.costumeName}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 select-none animate-in fade-in duration-200"
          style={{ touchAction: 'none' }}
        >
          {/* Dark Backdrop (Click to close) */}
          <div
            onClick={handleCloseOverlay}
            className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
          />

          {/* Big Centered Overlay Card */}
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => {
              setIsHovered(false);
              onMouseUp();
            }}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            className="relative z-10 w-full max-w-4xl max-h-[92vh] sm:max-h-[88vh] aspect-[4/3] sm:aspect-[16/11] md:aspect-[16/10] bg-[#120b08] rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden border border-[#5a4233] flex items-center justify-center cursor-grab active:cursor-grabbing animate-in zoom-in-95 duration-200"
          >
            {/* Active Sliding Image */}
            <img
              key={selectedCard.sliderImages[activeSlideIdx]}
              src={selectedCard.sliderImages[activeSlideIdx]}
              alt={`How to style corset with ${selectedCard.costumeName} - look ${activeSlideIdx + 1}`}
              className="w-full h-full object-contain sm:object-cover object-center pointer-events-none transition-all duration-500 ease-out"
              draggable={false}
              referrerPolicy="no-referrer"
            />

            {/* Top Auto-play subtle progress bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-white/20 z-30">
              <div
                className="h-full transition-all duration-75 ease-linear"
                style={{
                  width: `${autoPlayProgress}%`,
                  backgroundColor: isAutoPlaying && !isHovered && !isDragging ? '#e6b366' : '#a89484',
                }}
              />
            </div>

            {/* Floating Top Controls: Costume Label + Auto-play Toggle + Close Button */}
            <div className="absolute top-3 sm:top-4 left-3 sm:left-4 right-3 sm:right-4 flex items-center justify-between z-30 pointer-events-auto">
              {/* Minimal costume badge */}
              <div className="bg-black/65 backdrop-blur-md px-3 py-2 rounded-full border border-white/15 text-white shadow-lg flex items-center gap-2">
                <span className="text-xs sm:text-sm font-semibold tracking-wide text-[#fae9cb]">
                  Styling with {selectedCard.costumeName}
                </span>
                <span className="text-white/40 text-xs">·</span>
                <span className="num font-mono text-xs text-white/80 tracking-[0.02em] whitespace-nowrap">
                  {activeSlideIdx + 1}/{totalSlides}
                </span>
              </div>

              {/* Right Action Cluster */}
              <div className="flex items-center gap-2">
                {/* Auto-play toggle */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsAutoPlaying((prev) => !prev);
                  }}
                  className="min-w-[44px] min-h-[44px] bg-black/65 backdrop-blur-md text-[#fae9cb] p-2 sm:px-3 sm:py-2 rounded-full border border-white/15 hover:bg-black/90 transition-colors cursor-pointer flex items-center justify-center gap-2 text-xs shadow-lg"
                  title={isAutoPlaying ? 'Pause Auto-Play' : 'Resume Auto-Play'}
                >
                  {isAutoPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5 text-[#e6b366]" />
                      <span className="hidden sm:inline text-xs font-medium">
                        {isHovered ? 'Hover Paused' : 'Playing'}
                      </span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 text-[#e6b366]" />
                      <span className="hidden sm:inline text-xs font-medium">Play</span>
                    </>
                  )}
                </button>

                {/* Close Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCloseOverlay();
                  }}
                  className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-black/65 backdrop-blur-md text-white border border-white/20 hover:bg-black/95 transition-transform hover:scale-105 cursor-pointer flex items-center justify-center shadow-lg"
                  aria-label="Close image overlay"
                  title="Close (Esc)"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Floating Left Manual Navigation Arrow */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrevSlide();
              }}
              className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 min-w-[44px] min-h-[44px] rounded-full bg-black/60 backdrop-blur-md text-white border border-white/20 hover:bg-black/90 hover:scale-110 active:scale-95 transition-all flex items-center justify-center cursor-pointer z-30 shadow-xl pointer-events-auto"
              aria-label="Previous styling image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Floating Right Manual Navigation Arrow */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNextSlide();
              }}
              className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 min-w-[44px] min-h-[44px] rounded-full bg-black/60 backdrop-blur-md text-white border border-white/20 hover:bg-black/90 hover:scale-110 active:scale-95 transition-all flex items-center justify-center cursor-pointer z-30 shadow-xl pointer-events-auto"
              aria-label="Next styling image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Bottom Slide Dots & Drag Hint */}
            <div className="absolute bottom-3 sm:bottom-4 left-0 right-0 flex flex-col items-center gap-2 z-30 pointer-events-auto">
              {/* Dot Indicators */}
              <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-2 rounded-full border border-white/15 shadow-lg">
                {selectedCard.sliderImages.map((_, dotIdx) => {
                  const isActive = dotIdx === activeSlideIdx;
                  return (
                    <button
                      key={dotIdx}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveSlideIdx(dotIdx);
                        setAutoPlayProgress(0);
                      }}
                      className={`transition-all duration-300 rounded-full cursor-pointer ${
                        isActive
                          ? 'w-6 h-2 bg-[#e6b366]'
                          : 'w-2 h-2 bg-white/50 hover:bg-white/90'
                      }`}
                      aria-label={`Go to slide ${dotIdx + 1}`}
                    />
                  );
                })}
              </div>

              {/* Minimal drag hint */}
              <span className="text-xs text-white/80 drop-shadow-md">
                Slide or drag to view looks
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
