import React, { useState, useRef, useEffect } from 'react';
import { Eye, ChevronLeft, ChevronRight, MousePointerClick } from 'lucide-react';
import { RACK_PRODUCTS } from '../data/sareeData';
import { formatPrice, RackItem } from '../utils/sareeUtils';

const formatRackCategoryLabel = (category: string): string => {
  switch (category) {
    case 'Half Sarees':
      return 'Half Saree';
    case 'Silk Sarees':
      return 'Silk Saree';
    case 'Couture Corsets':
      return 'Couture Corset';
    case 'Indo-Western Corsets':
      return 'Indo-Western Corset';
    default:
      return category;
  }
};

interface TheRackProps {
  onOpenDetail: (product: RackItem) => void;
  products?: RackItem[];
}

export const TheRack: React.FC<TheRackProps> = ({ onOpenDetail, products = RACK_PRODUCTS }) => {
  // Two category filter options + All: Corset, Saree, All
  const [activeFilter, setActiveFilter] = useState<'all' | 'corset' | 'saree'>('all');
  const [hoveredProduct, setHoveredProduct] = useState<RackItem | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const railScrollRef = useRef<HTMLDivElement>(null);
  const hangerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const dragStateRef = useRef({
    isDown: false,
    startX: 0,
    startScrollLeft: 0,
    hasDragged: false,
  });
  const suppressClickRef = useRef(false);

  const scrollRail = (direction: 'left' | 'right') => {
    if (railScrollRef.current) {
      const scrollAmount = direction === 'left' ? -260 : 260;
      railScrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const drag = dragStateRef.current;
      const scroller = railScrollRef.current;
      if (!drag.isDown || !scroller) return;

      const dx = e.clientX - drag.startX;
      if (!drag.hasDragged && Math.abs(dx) > 6) {
        drag.hasDragged = true;
        setIsDragging(true);
      }

      if (drag.hasDragged) {
        scroller.scrollLeft = drag.startScrollLeft - dx;
      }
    };

    const handlePointerUp = () => {
      const drag = dragStateRef.current;
      if (!drag.isDown) return;

      if (drag.hasDragged) {
        suppressClickRef.current = true;
        window.setTimeout(() => {
          suppressClickRef.current = false;
        }, 0);
      }

      drag.isDown = false;
      drag.hasDragged = false;
      setIsDragging(false);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, []);

  const handleRailPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !railScrollRef.current) return;
    dragStateRef.current = {
      isDown: true,
      startX: e.clientX,
      startScrollLeft: railScrollRef.current.scrollLeft,
      hasDragged: false,
    };
  };

  const isCorsetItem = (item: RackItem) => {
    const cat = (item.category || '').toLowerCase();
    const name = (item.name || '').toLowerCase();
    return (
      cat.includes('corset') ||
      cat.includes('blouse') ||
      cat.includes('bustier') ||
      name.includes('corset') ||
      name.includes('bustier') ||
      name.includes('blouse')
    );
  };

  const filteredItems = products.filter((item) => {
    if (activeFilter === 'all') return true;
    const isCorset = isCorsetItem(item);
    if (activeFilter === 'corset') return isCorset;
    if (activeFilter === 'saree') return !isCorset;
    return true;
  });

  const corsetCount = products.filter(isCorsetItem).length;
  const sareeCount = products.length - corsetCount;

  const filterOptions = [
    { id: 'all' as const, label: 'All', count: products.length },
    { id: 'corset' as const, label: 'Corset', count: corsetCount },
    { id: 'saree' as const, label: 'Saree', count: sareeCount },
  ];

  return (
    <section
      id="the-rack"
      className="scroll-mt-24 w-full bg-[#faf8f5] py-14 lg:py-24 px-4 md:px-6 lg:px-8 relative overflow-x-clip border-t border-[#dfd6c7]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header & Captions */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 sm:pb-6 border-b border-[#dfd6c7] mb-12">
          <div>
            <span className="font-sans text-xs uppercase tracking-[0.08em] font-semibold text-[#825f1d] block mb-3">
              Couture Rail
            </span>
            <h2 className="font-display text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold tracking-[-0.015em] leading-[1.18] text-[#1c1917]">
              Every silk, on the rail.
            </h2>
          </div>

          {/* Small Captions */}
          <div className="num flex items-center gap-3 font-sans text-sm text-[#575049]">
            <span>Explore the collection · {products.length} pieces</span>
            <span aria-hidden="true" className="text-[#825f1d]">·</span>
            <span>Online Atelier Rail</span>
          </div>
        </div>

        {/* Filter Chips with Counts: Corset, Saree, All */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {filterOptions.map((opt) => {
            const isSelected = activeFilter === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => setActiveFilter(opt.id)}
                className={`min-h-[44px] px-4 sm:px-6 py-2 rounded-full text-[13px] font-semibold tracking-[0.08em] uppercase transition-all whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer ${
                  isSelected
                    ? 'bg-[#2c1c12] text-white shadow-md'
                    : 'bg-[#faf8f5] text-[#4a433b] border border-[#dfd6c7] hover:border-[#2c1c12] hover:bg-[#f5efe6]'
                }`}
              >
                <span>{opt.label}</span>
                <span
                  className={`num text-xs px-2 py-1 rounded-full font-medium ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-[#e7dccb] text-[#4a433b]'
                  }`}
                >
                  {opt.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Couture Clothes Rail Animated UI across ALL device views (Mobile, Tablet & Desktop) */}
        <div className="mt-8 md:mt-12 relative bg-[#f5efe6] rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 border border-[#dfd6c7] shadow-[0_12px_36px_rgba(15,32,34,0.04)] w-full max-w-full overflow-hidden">
          {/* Rail Header with Title, Tap Instruction, and Scroll Arrows */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 px-1 text-sm text-[#575049] font-sans border-b border-[#dfd6c7] mb-3">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="font-semibold text-[#2c1c12] tracking-[0.06em] uppercase text-xs">
                Atelier Rail
              </span>
              <span className="num text-xs text-[#575049]">
                ({filteredItems.length} pieces on rail)
              </span>
              <span className="hidden sm:inline text-[#825f1d]" aria-hidden="true">·</span>
              <p className="inline-flex items-center gap-1.5 text-sm font-medium text-[#575049]">
                <MousePointerClick className="w-4 h-4 text-[#2c1c12] shrink-0" aria-hidden="true" />
                <span>Click or tap hanger to inspect drape</span>
              </p>
            </div>

            {/* Left/Right Scroll Arrow Controls */}
            <div className="flex items-center gap-2">
              <span className="hidden md:inline text-xs text-[#575049] mr-1">
                Arrow keys or slide
              </span>
              <button
                type="button"
                onClick={() => scrollRail('left')}
                aria-label="Slide rail left"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white hover:bg-[#efe6d6] text-[#2c1c12] border border-[#d6cbb8] shadow-2xs transition-all cursor-pointer active:scale-95"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail('right')}
                aria-label="Slide rail right"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white hover:bg-[#efe6d6] text-[#2c1c12] border border-[#d6cbb8] shadow-2xs transition-all cursor-pointer active:scale-95"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Fixed Rail Stage: Pinned Starting & Ending Knobs + Continuous Chrome Rod framing the draggable cards */}
          <div className="relative w-full max-w-full">
            {/* Fixed Starting Knob (Left End of Bar) */}
            <div
              aria-hidden="true"
              className="absolute top-4 left-0 w-4 sm:w-5 h-12 rounded-md bg-gradient-to-b from-[#6b6b6b] via-[#c9c9c9] to-[#3d3d3d] border border-[#4a4a4a]/40 shadow-[0_4px_10px_rgba(0,0,0,0.22)] z-30 pointer-events-none flex flex-col items-center justify-between py-1"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#474747]/70 shadow-inner" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#474747]/70 shadow-inner" />
            </div>

            {/* Fixed Ending Knob (Right End of Bar) */}
            <div
              aria-hidden="true"
              className="absolute top-4 right-0 w-4 sm:w-5 h-12 rounded-md bg-gradient-to-b from-[#6b6b6b] via-[#c9c9c9] to-[#3d3d3d] border border-[#4a4a4a]/40 shadow-[0_4px_10px_rgba(0,0,0,0.22)] z-30 pointer-events-none flex flex-col items-center justify-between py-1"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#474747]/70 shadow-inner" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#474747]/70 shadow-inner" />
            </div>

            {/* Fixed Continuous Chrome Rod spanning between Starting & Ending Knobs */}
            <div
              aria-hidden="true"
              className="absolute top-8 left-3 sm:left-4 right-3 sm:right-4 h-3 bg-gradient-to-b from-[#f5f5f5] via-[#cfcfcf] to-[#737373] rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.15)] z-10 pointer-events-none flex items-center"
            >
              <div className="w-full h-0.5 bg-white/80 rounded-full" />
            </div>

            {/* Dedicated Draggable Inner Rail Viewport — Cards glide cleanly between the two fixed knobs */}
            <div
              ref={railScrollRef}
              onPointerDown={handleRailPointerDown}
              className={`relative z-20 mx-4 sm:mx-6 overflow-x-auto overflow-y-hidden overscroll-x-contain py-2 px-2 select-none scrollbar-thin scrollbar-thumb-[#c9bca8] scrollbar-track-transparent ${
                isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
              style={{
                WebkitOverflowScrolling: 'touch',
                touchAction: 'pan-x pan-y',
              }}
            >
              {/* Inner Rail Track: Aligns hanger hooks directly onto the fixed chrome rod */}
              <div className="relative min-w-full w-max px-2 sm:px-4 pt-6 pb-8 flex flex-col items-center">
                {/* Invisible rod spacer matching rod height + gap so hanger hooks sit squarely over the fixed chrome bar */}
                <div className="w-full h-3 mb-3 pointer-events-none" aria-hidden="true" />

                {/* Wooden Hangers Slid Across The Rod */}
                <div className="relative min-w-full w-max flex items-start justify-around gap-4 sm:gap-6 pt-0">
                  {filteredItems.map((item, idx) => {
                    const isHovered = hoveredProduct?.id === item.id;
                    const friendlyCategory = formatRackCategoryLabel(item.category);

                    return (
                      <button
                        key={item.id}
                        type="button"
                        ref={(el) => {
                          hangerRefs.current[idx] = el;
                        }}
                        onMouseEnter={() => setHoveredProduct(item)}
                        onMouseLeave={() => setHoveredProduct(null)}
                        onFocus={() => setHoveredProduct(item)}
                        onBlur={() => setHoveredProduct(null)}
                        onTouchStart={() => setHoveredProduct(item)}
                        onClick={() => {
                          if (suppressClickRef.current) return;
                          onOpenDetail(item);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'ArrowRight') {
                            e.preventDefault();
                            const nextIdx = (idx + 1) % filteredItems.length;
                            const nextBtn = hangerRefs.current[nextIdx];
                            nextBtn?.focus();
                            nextBtn?.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
                          } else if (e.key === 'ArrowLeft') {
                            e.preventDefault();
                            const prevIdx = (idx - 1 + filteredItems.length) % filteredItems.length;
                            const prevBtn = hangerRefs.current[prevIdx];
                            prevBtn?.focus();
                            prevBtn?.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
                          } else if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onOpenDetail(item);
                          }
                        }}
                        aria-label={`${item.name}, ${friendlyCategory}, ${formatPrice(item.price)}. Inspect drape`}
                        className={`group shrink-0 flex flex-col items-center transition-all duration-300 ease-out select-none rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2c1c12] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f5efe6] ${
                          isDragging ? 'cursor-grabbing' : 'cursor-pointer'
                        } ${
                          isHovered && !isDragging
                            ? 'transform -translate-y-3 scale-105 sm:scale-108 z-30'
                            : 'hover:-translate-y-1 z-10'
                        }`}
                      >
                        {/* Chrome Hook hooking over the rail */}
                        <div className="flex flex-col items-center -mt-6">
                          {/* Metal Hook Loop */}
                          <div
                            className={`w-6 h-8 border-[3px] border-[#999999] group-hover:border-[#c59747] rounded-t-full border-b-0 transition-colors shadow-xs ${
                              isHovered ? 'border-[#c59747]' : ''
                            }`}
                          />
                          {/* Wooden Hanger Shoulder */}
                          <div className="w-28 sm:w-32 md:w-36 h-4 bg-gradient-to-r from-[#593721] via-[#825435] to-[#593721] rounded-t-md shadow-md flex items-center justify-center">
                            <span className="text-xs tracking-normal text-[#f5ebd8] uppercase font-semibold truncate px-2 leading-none">
                              DIVESHA SEELAI
                            </span>
                          </div>
                        </div>

                        {/* Saree Fabric Drape on Hanger */}
                        <div
                          className={`mt-1 w-24 sm:w-28 md:w-32 h-48 sm:h-56 md:h-64 rounded-b-xl overflow-hidden bg-[#1c140e] shadow-lg border border-[#d6cbb8] relative transition-all duration-300 ${
                            isHovered
                              ? 'shadow-[0_20px_40px_rgba(15,58,61,0.28)] ring-2 ring-[#2c1c12]'
                              : ''
                          }`}
                        >
                          <img
                            src={item.imageFront}
                            alt={`${item.name} — ${friendlyCategory}`}
                            draggable={false}
                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-108 pointer-events-none"
                            referrerPolicy="no-referrer"
                          />

                          {/* Gradient scrim & quick view badge */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10 opacity-60 group-hover:opacity-40 transition-opacity" />

                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                            <span className="p-2 rounded-full bg-white/90 text-[#2c1c12] shadow-md transform scale-90 group-hover:scale-100 transition-transform">
                              <Eye className="w-4 h-4" aria-hidden="true" />
                            </span>
                          </div>

                          <div className="absolute bottom-2 inset-x-1 text-center">
                            <span className="text-xs font-semibold tracking-[0.02em] text-white bg-[#1c1917]/80 px-2.5 py-1 rounded-full backdrop-blur-xs inline-block truncate max-w-full">
                              {friendlyCategory}
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Hovering/focusing a hanger brings it forward and shows its name and price below the rail */}
          <div className="min-h-[52px] flex items-center justify-center border-t border-[#dfd6c7] pt-4 text-center mt-2 w-full">
            {hoveredProduct ? (
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-200 flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
                <span className="text-sm sm:text-base font-semibold tracking-[0.04em] text-[#1c1917] uppercase">
                  {hoveredProduct.name}
                </span>
                <span className="hidden sm:inline text-[#825f1d]">·</span>
                <span className="num text-base font-bold text-[#2c1c12]">
                  {formatPrice(hoveredProduct.price)}
                </span>
                <span className="text-sm text-[#575049]">
                  {formatRackCategoryLabel(hoveredProduct.category)}
                </span>
              </div>
            ) : (
              <p className="text-sm text-[#575049] font-normal tracking-normal max-w-none">
                Hover, focus, or tap any wooden hanger to reveal details · Slide or use Left/Right arrows to explore rail
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
