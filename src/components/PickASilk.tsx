import React, { useState } from 'react';
import { Heart, Plus, Check } from 'lucide-react';
import { PICK_SILKS, PickSilkItem } from '../data/sareeData';
import { formatINR } from '../utils/sareeUtils';

export const SILK_CODE_MAP: Record<string, string> = {
  'silk-1': 'NL-001',
  'silk-2': 'NL-002',
  'silk-3': 'NL-004',
  'silk-4': 'NL-005',
  'silk-5': 'NL-003',
  'silk-6': 'NL-002',
};

interface PickASilkProps {
  onSelectSilk?: (code: string) => void;
  onAddToCart: (item: {
    id: string;
    name: string;
    price: number;
    image: string;
    category?: string;
  }) => void;
  onToggleWishlist: (item: {
    id: string;
    name: string;
    price: number;
    image: string;
  }) => void;
  isWishlisted: (id: string) => boolean;
}

export const PickASilk: React.FC<PickASilkProps> = ({
  onSelectSilk,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
}) => {
  const [addedItem, setAddedItem] = useState<string | null>(null);
  const [tilts, setTilts] = useState<Record<string, { x: number; y: number }>>({});

  const handleMouseMove = (id: string, e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -12;
    const rotateY = ((x - centerX) / centerX) * 12;
    setTilts((prev) => ({ ...prev, [id]: { x: rotateX, y: rotateY } }));
  };

  const handleMouseLeave = (id: string) => {
    setTilts((prev) => ({ ...prev, [id]: { x: 0, y: 0 } }));
  };

  const handlePlusClick = (silk: PickSilkItem, e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart({
      id: silk.id,
      name: silk.title,
      price: silk.price,
      image: silk.image,
      category: 'Silk Sarees',
    });
    setAddedItem(silk.id);
    setTimeout(() => setAddedItem(null), 1800);
  };

  return (
    <section
      id="pick-a-silk"
      className="scroll-mt-24 w-full bg-[#f4f7f7] py-12 md:py-16 lg:py-24 px-4 md:px-6 lg:px-8 relative overflow-hidden border-t border-[#dce6e4]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="font-sans text-xs uppercase tracking-[0.12em] font-semibold text-[#9b7832] block">
            Pure Hue Palette
          </span>
          <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold tracking-[-0.015em] leading-[1.2] text-[#0f2022] mt-2 text-balance">
            Pick a Silk
          </h2>
          {/* Prompt specified hint line */}
          <p className="mt-2 font-quote text-base leading-[1.65] text-[#4f6769] font-normal mx-auto">
            "Tilt a card, press it, poke the silk."
          </p>
        </div>

        {/* Fanned Arc of Tall Saree Cards */}
        <div className="mt-12 sm:mt-16 relative pb-12 overflow-x-auto lg:overflow-visible scrollbar-none touch-pan-x">
          <div className="flex items-center lg:justify-center gap-3 sm:gap-4 min-w-max px-4 sm:px-6 py-6 snap-x snap-mandatory">
            {PICK_SILKS.map((silk, idx) => {
              // Base fan arc angles and curve offsets
              const total = PICK_SILKS.length;
              const angle = ((idx - (total - 1) / 2) * 4.5); // gentle fan
              const yCurve = Math.pow(Math.abs(idx - (total - 1) / 2), 2) * 6; // gentle curve
              const tilt = tilts[silk.id] || { x: 0, y: 0 };
              const wishlisted = isWishlisted(silk.id);
              const isAdded = addedItem === silk.id;

              return (
                <div
                  key={silk.id}
                  onClick={() => onSelectSilk?.(SILK_CODE_MAP[silk.id] || 'NL-001')}
                  onMouseMove={(e) => handleMouseMove(silk.id, e)}
                  onMouseLeave={() => handleMouseLeave(silk.id)}
                  style={{
                    transform: `translateY(${yCurve}px) rotate(${angle}deg) perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                    backgroundColor: silk.bgColor,
                    color: silk.textColor,
                  }}
                  className="group relative w-[190px] sm:w-[220px] h-[390px] sm:h-[450px] rounded-3xl p-4 flex flex-col justify-between shadow-2xl transition-all duration-300 ease-out cursor-pointer active:scale-95 active:translate-y-4 hover:z-40 hover:shadow-[0_25px_60px_rgba(0,0,0,0.35)] shrink-0 overflow-hidden snap-center"
                >
                  {/* Card Subtle Silk Lustre Sheen */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-white/5 to-white/20 pointer-events-none" />

                  {/* Top Bar: Motif tag & Heart Button at Top Right */}
                  <div className="relative z-20 flex items-start justify-between gap-2">
                    <span className="text-xs tracking-[0.08em] uppercase font-semibold opacity-85 max-w-[120px] truncate pt-1">
                      {silk.motif}
                    </span>

                    {/* Heart at top right */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist({
                          id: silk.id,
                          name: silk.title,
                          price: silk.price,
                          image: silk.image,
                        });
                      }}
                      aria-label={`Save ${silk.title} to wishlist`}
                      className={`min-w-[44px] min-h-[44px] flex items-center justify-center p-2 rounded-full backdrop-blur-md transition-all cursor-pointer ${
                        wishlisted
                          ? 'bg-white text-[#0f3a3d] shadow-md'
                          : 'bg-black/25 text-white/90 hover:bg-white hover:text-[#0f3a3d]'
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          wishlisted ? 'fill-current' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {/* Huge Condensed Title BEHIND the model */}
                  <div className="absolute inset-x-2 top-20 flex items-center justify-center pointer-events-none z-10 select-none">
                    <span
                      className="font-display text-3xl sm:text-5xl font-semibold uppercase text-center leading-[0.95] tracking-[-0.02em] opacity-25 break-words max-w-full drop-shadow-sm"
                      style={{ color: silk.textColor }}
                    >
                      {silk.title}
                    </span>
                  </div>

                  {/* Model Standing in front of the title with soft shadow */}
                  <div className="relative z-20 flex-1 flex items-end justify-center my-2 pointer-events-none">
                    <div className="relative w-full h-[220px] sm:h-[270px] flex items-end justify-center">
                      {/* Soft shadow under model */}
                      <div className="absolute bottom-1 w-32 h-6 bg-black/40 blur-md rounded-full" />
                      <img
                        src={silk.image}
                        alt={`${silk.title} - ${silk.colorName}`}
                        className="relative z-10 h-full w-auto object-contain object-bottom drop-shadow-[0_15px_25px_rgba(0,0,0,0.5)] transform group-hover:scale-105 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>

                  {/* Bottom: Price at bottom left, Round Black Plus Button at bottom right */}
                  <div className="relative z-20 flex items-end justify-between pt-2 border-t border-white/20">
                    <div>
                      <span className="text-xs uppercase tracking-[0.08em] block opacity-80">
                        Handloom Pure Silk
                      </span>
                      <span className="num text-base sm:text-lg font-bold tracking-wide whitespace-nowrap">
                        {formatINR(silk.price)}
                      </span>
                    </div>

                    {/* Round Black Plus Button drops saree into bag */}
                    <button
                      onClick={(e) => handlePlusClick(silk, e)}
                      aria-label={`Add ${silk.title} to bag`}
                      className={`w-11 h-11 min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center transition-all transform hover:scale-110 active:scale-90 shadow-lg cursor-pointer ${
                        isAdded
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[#091f21] hover:bg-[#0f3a3d] text-white'
                      }`}
                    >
                      {isAdded ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <Plus className="w-5 h-5 stroke-[2.5]" />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
