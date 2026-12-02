import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  ShoppingBag,
  Check,
} from 'lucide-react';
import { BRIDAL_COLLECTION, BridalSaree } from '../data/sareeData';
import { formatINR } from '../utils/sareeUtils';
import { HeroPrice } from './PriceDisplay';

export const BRIDAL_CODE_MAP: Record<string, string> = {
  'bridal-1': 'NL-014',
  'bridal-2': 'NL-015',
  'bridal-3': 'NL-016',
  'bridal-4': 'NL-017',
  'bridal-5': 'NL-018',
};

interface TheBridalCollectionProps {
  onSelectProduct?: (code: string) => void;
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

export const TheBridalCollection: React.FC<TheBridalCollectionProps> = ({
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isAdded, setIsAdded] = useState(false);

  const activeSaree = BRIDAL_COLLECTION[activeIdx];
  const wishlisted = isWishlisted(activeSaree.id);

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? BRIDAL_COLLECTION.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev === BRIDAL_COLLECTION.length - 1 ? 0 : prev + 1));
  };

  const handleAddCart = () => {
    onAddToCart({
      id: activeSaree.id,
      name: activeSaree.name,
      price: activeSaree.price,
      image: activeSaree.image,
      category: 'Bridal Heritage',
    });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const touchStartX = React.useRef<number | null>(null);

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
      id="bridal"
      className="scroll-mt-24 w-full bg-[#f4f7f7] py-12 md:py-16 lg:py-24 px-4 md:px-6 lg:px-8 relative overflow-hidden border-t border-[#dce6e4]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Block with Line */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-sans text-xs uppercase tracking-[0.12em] font-semibold text-[#9b7832] block mb-3">
            Heirloom Muhurtham Drapes
          </span>

          <h2 className="font-display text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold tracking-[-0.015em] leading-[1.18] text-[#0f2022]">
            The Bridal Collection
          </h2>

          {/* Small line requested in prompt */}
          <p className="mt-4 font-quote text-base sm:text-lg text-[#3c5254] font-normal tracking-normal max-w-[60ch] mx-auto">
            "For the muhurtham and every vow after"
          </p>
        </div>

        {/* Tall Arch-Topped Cards on a Curved Carousel */}
        <div
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="relative flex items-center justify-center min-h-[440px] sm:min-h-[560px] overflow-hidden select-none touch-pan-y"
        >
          <div className="relative w-full max-w-5xl h-[420px] sm:h-[520px] flex items-center justify-center perspective-[1200px]">
            {BRIDAL_COLLECTION.map((saree, idx) => {
              const diff =
                (idx - activeIdx + BRIDAL_COLLECTION.length) %
                BRIDAL_COLLECTION.length;
              let offset = diff;
              if (diff > BRIDAL_COLLECTION.length / 2) {
                offset = diff - BRIDAL_COLLECTION.length;
              }

              const isCenter = offset === 0;
              const isVisible = Math.abs(offset) <= 2;

              if (!isVisible) return null;

              // Smooth 3D Curved rotation & scaling
              let xTrans = 0;
              let rotY = 0;
              let scale = 1;
              let opacity = 1;
              let zIndex = 30;

              if (isCenter) {
                xTrans = 0;
                rotY = 0;
                scale = 1;
                opacity = 1;
                zIndex = 30;
              } else if (offset === -1) {
                xTrans = -200;
                rotY = 22;
                scale = 0.85;
                opacity = 0.5;
                zIndex = 20;
              } else if (offset === 1) {
                xTrans = 200;
                rotY = -22;
                scale = 0.85;
                opacity = 0.5;
                zIndex = 20;
              } else if (offset === -2) {
                xTrans = -380;
                rotY = 36;
                scale = 0.72;
                opacity = 0.25;
                zIndex = 10;
              } else if (offset === 2) {
                xTrans = 380;
                rotY = -36;
                scale = 0.72;
                opacity = 0.25;
                zIndex = 10;
              }

              return (
                <div
                  key={saree.id}
                  onClick={() => {
                    if (isCenter && onSelectProduct) {
                      onSelectProduct(BRIDAL_CODE_MAP[saree.id] || 'NL-014');
                    } else {
                      setActiveIdx(idx);
                    }
                  }}
                  style={{
                    transform: `translateX(${xTrans}px) rotateY(${rotY}deg) scale(${scale})`,
                    opacity,
                    zIndex,
                  }}
                  className={`absolute w-[220px] sm:w-[300px] h-[370px] sm:h-[480px] rounded-t-full rounded-b-2xl overflow-hidden shadow-2xl cursor-pointer transition-all duration-500 ease-out bg-[#091f21] ${
                    isCenter
                      ? 'ring-4 ring-[#c59e4d] border-2 border-[#f7e6a8] shadow-[0_25px_60px_rgba(15,58,61,0.35)]'
                      : 'hover:opacity-75'
                  }`}
                >
                  {/* Bridal Image */}
                  <img
                    src={saree.image}
                    alt={saree.name}
                    className="w-full h-full object-contain object-bottom pt-4"
                    referrerPolicy="no-referrer"
                  />

                  {/* Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/20" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Below Centre Card: Saree Name, Fabric & Pallu Note, and Price */}
        <div className="mt-8 max-w-2xl mx-auto text-center flex flex-col items-center">
          {/* Saree Name */}
          <h3
            onClick={() => onSelectProduct?.(BRIDAL_CODE_MAP[activeSaree.id] || 'NL-014')}
            className="font-display text-[clamp(1.5rem,2.8vw,2.25rem)] font-semibold tracking-[-0.01em] text-[#0f2022] cursor-pointer hover:text-[#0f3a3d] transition-colors"
          >
            {activeSaree.name}
          </h3>

          {/* Fabric & Pallu Note (Prompt specified) */}
          <p className="mt-3 font-quote text-base sm:text-lg text-[#3c5254] font-normal leading-[1.65] max-w-[60ch] mx-auto">
            {activeSaree.palluNote}
          </p>

          <span className="num mt-2 font-sans text-[13px] text-[#6c8284] font-medium">
            Composition: {activeSaree.fabric} · {activeSaree.weaveHours} hours of pit loom artistry
          </span>

          {/* Price */}
          <div className="mt-4 flex items-baseline justify-center gap-4">
            {activeSaree.originalPrice && (
              <span className="num font-sans text-base line-through text-[#7d9294]">
                {formatINR(activeSaree.originalPrice)}
              </span>
            )}
            <HeroPrice
              amount={activeSaree.price}
              className="text-3xl sm:text-4xl font-bold text-[#0f3a3d] drop-shadow-xs"
            />
          </div>

          {/* Controls: Prev/Next Arrows, Add to Cart Button, View Details, and Heart */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
            {/* Prev Arrow */}
            <button
              onClick={handlePrev}
              aria-label="Previous bridal saree"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center p-3 rounded-full bg-white hover:bg-[#ebf2f1] text-[#0f3a3d] border border-[#c7d8d6] shadow-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* View Details Button to /product/[code] */}
            <button
              onClick={() => onSelectProduct?.(BRIDAL_CODE_MAP[activeSaree.id] || 'NL-014')}
              className="min-h-[44px] py-3 px-6 rounded-full border border-[#0f3a3d] text-[#0f3a3d] hover:bg-[#0f3a3d] hover:text-white font-semibold text-[13px] sm:text-sm tracking-[0.08em] uppercase transition-all shadow-xs cursor-pointer"
            >
              Inspect Drape
            </button>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddCart}
              className="min-h-[44px] flex items-center justify-center gap-2 py-3 px-8 rounded-full bg-[#0f3a3d] hover:bg-[#165156] text-white font-semibold text-[13px] sm:text-sm tracking-[0.08em] uppercase shadow-xl shadow-[#0f3a3d]/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              {isAdded ? (
                <>
                  <Check className="w-4 h-4 text-[#e5c07b]" />
                  <span>Added to Cart!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4 text-[#e5c07b]" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>

            {/* Heart Button */}
            <button
              onClick={() =>
                onToggleWishlist({
                  id: activeSaree.id,
                  name: activeSaree.name,
                  price: activeSaree.price,
                  image: activeSaree.image,
                })
              }
              aria-label={`Save ${activeSaree.name} to wishlist`}
              className={`min-w-[44px] min-h-[44px] flex items-center justify-center p-3 rounded-full border shadow-md transition-all hover:scale-105 active:scale-95 cursor-pointer ${
                wishlisted
                  ? 'bg-[#0f3a3d] border-[#0f3a3d] text-white'
                  : 'bg-white border-[#c7d8d6] text-[#354c4e] hover:text-[#0f3a3d]'
              }`}
            >
              <Heart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} />
            </button>

            {/* Next Arrow */}
            <button
              onClick={handleNext}
              aria-label="Next bridal saree"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center p-3 rounded-full bg-white hover:bg-[#ebf2f1] text-[#0f3a3d] border border-[#c7d8d6] shadow-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
