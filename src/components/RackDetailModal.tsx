import React, { useState } from 'react';
import { X, Heart, ChevronLeft, ChevronRight, Check, MapPin, Sparkles } from 'lucide-react';
import { RackItem } from '../utils/sareeUtils';
import { HeroPrice } from './PriceDisplay';

interface RackDetailModalProps {
  product: RackItem | null;
  allProducts: RackItem[];
  onClose: () => void;
  onSelectProduct: (product: RackItem) => void;
  onAddToCart: (item: {
    id: string;
    code?: string;
    name: string;
    price: number;
    image: string;
    size?: string;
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

export const RackDetailModal: React.FC<RackDetailModalProps> = ({
  product,
  allProducts,
  onClose,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
}) => {
  if (!product) return null;

  const [viewAngle, setViewAngle] = useState<'front' | 'back'>('front');
  const [selectedSize, setSelectedSize] = useState<string>('38');
  const [isAdded, setIsAdded] = useState(false);
  const [showAvailability, setShowAvailability] = useState(false);

  const currentIndex = allProducts.findIndex((p) => p.id === product.id);
  const prevIndex = (currentIndex - 1 + allProducts.length) % allProducts.length;
  const nextIndex = (currentIndex + 1) % allProducts.length;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelectProduct(allProducts[prevIndex]);
    setViewAngle('front');
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelectProduct(allProducts[nextIndex]);
    setViewAngle('front');
  };

  const handleAdd = () => {
    onAddToCart({
      id: `${product.id}-${selectedSize}`,
      name: `${product.name} (Size ${selectedSize})`,
      price: product.price,
      image: viewAngle === 'front' ? product.imageFront : product.imageBack,
      size: selectedSize,
      category: product.category,
      code: product.code || 'NL-001',
    });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const wishlisted = isWishlisted(product.id);
  const activeImage = viewAngle === 'front' ? product.imageFront : product.imageBack;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md transition-all animate-in fade-in duration-300"
    >
      {/* Modal Dialog Content Container */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-[#d6e2e0] overflow-y-auto md:overflow-hidden flex flex-col md:flex-row max-h-[92vh]"
      >
        {/* Close Button at Top Right */}
        <button
          onClick={onClose}
          aria-label="Close detail modal"
          className="min-w-[44px] min-h-[44px] flex items-center justify-center absolute top-3 sm:top-4 right-3 sm:right-4 z-30 p-2 rounded-full bg-white/90 hover:bg-white text-[#0f2022] hover:text-[#0f3a3d] shadow-md border border-[#d6e2e0] transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Mobile Navigation Arrows (Visible on mobile top header) */}
        <div className="md:hidden absolute top-3 left-3 z-30 flex items-center gap-2">
          <button
            onClick={handlePrev}
            aria-label="Previous rail piece"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2 rounded-full bg-white/90 text-[#0f2022] hover:text-[#0f3a3d] shadow-md border border-[#d6e2e0] cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            aria-label="Next rail piece"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2 rounded-full bg-white/90 text-[#0f2022] hover:text-[#0f3a3d] shadow-md border border-[#d6e2e0] cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Desktop Left / Right Arrows */}
        <button
          onClick={handlePrev}
          aria-label="Previous rail piece"
          className="min-w-[44px] min-h-[44px] absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/80 hover:bg-white text-[#0f2022] hover:text-[#0f3a3d] shadow-lg border border-[#d6e2e0] transition-all hidden md:flex items-center justify-center cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={handleNext}
          aria-label="Next rail piece"
          className="min-w-[44px] min-h-[44px] absolute right-4 md:right-[46%] top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/80 hover:bg-white text-[#0f2022] hover:text-[#0f3a3d] shadow-lg border border-[#d6e2e0] transition-all hidden md:flex items-center justify-center cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Left: Lifted Off The Rail Hanging View */}
        <div className="w-full md:w-1/2 bg-[#ebf1f0] p-6 sm:p-8 flex flex-col items-center justify-center relative border-b md:border-b-0 md:border-r border-[#d6e2e0]">
          {/* Realistic Wooden Hanger & Metal Hook Mockup */}
          <div className="flex flex-col items-center w-full max-w-[280px]">
            {/* Chrome Hook */}
            <div className="w-5 h-8 border-4 border-[#b4b4b4] rounded-t-full border-b-0 -mb-1 shadow-xs" />
            {/* Carved Teak Wooden Hanger */}
            <div className="w-full h-5 bg-gradient-to-r from-[#5a3622] via-[#8c5a3b] to-[#5a3622] rounded-t-lg shadow-md flex items-center justify-center relative px-2">
              <span className="text-xs leading-none text-[#f6ecd8] tracking-[0.12em] uppercase font-bold opacity-85 truncate">
                DHIVESHA SEELAI ATELIER
              </span>
            </div>

            {/* Saree/Blouse Hanging Fabric Display */}
            <div className="relative w-full aspect-[3/4.2] rounded-b-2xl overflow-hidden shadow-2xl mt-1 bg-[#091f21] border border-[#c7d8d6]">
              <img
                src={activeImage}
                alt={`${product.name} ${viewAngle} drape`}
                className="w-full h-full object-cover object-top transition-transform duration-500 ease-out hover:scale-105"
                referrerPolicy="no-referrer"
              />

              {/* Angle Badge */}
              <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/20 text-white text-xs tracking-[0.08em] uppercase">
                {viewAngle === 'front' ? 'Front Body Drape' : 'Back Pallu & Weft'}
              </div>
            </div>
          </div>

          {/* Front / Back Toggle Buttons */}
          <div className="mt-6 flex items-center gap-2 p-1 bg-[#dce6e4] rounded-full">
            <button
              onClick={() => setViewAngle('front')}
              className={`min-h-[36px] px-4 py-1 text-xs font-semibold rounded-full transition-all cursor-pointer ${
                viewAngle === 'front'
                  ? 'bg-white text-[#0f3a3d] shadow-sm'
                  : 'text-[#3c5254] hover:text-[#0f2022]'
              }`}
            >
              Front
            </button>
            <button
              onClick={() => setViewAngle('back')}
              className={`min-h-[36px] px-4 py-1 text-xs font-semibold rounded-full transition-all cursor-pointer ${
                viewAngle === 'back'
                  ? 'bg-white text-[#0f3a3d] shadow-sm'
                  : 'text-[#3c5254] hover:text-[#0f2022]'
              }`}
            >
              Back
            </button>
          </div>
        </div>

        {/* Right: Product Details, Size Chips, Add to Bag */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
          <div>
            {/* Category tag */}
            <div className="flex items-center gap-2 text-xs text-[#9b7832] font-semibold uppercase tracking-[0.12em]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{product.category}</span>
            </div>

            {/* Product Name in Spaced Capitals */}
            <h3 className="font-display text-[clamp(1.25rem,2.4vw,1.875rem)] font-semibold tracking-[0.06em] uppercase text-[#0f2022] mt-2 leading-[1.2] text-balance">
              {product.name}
            </h3>

            {/* Price */}
            <div className="mt-3 flex items-baseline gap-3 flex-wrap">
              <HeroPrice
                amount={product.price}
                className="text-2xl sm:text-3xl font-bold text-[#0f3a3d]"
              />
              <span className="font-sans text-xs text-[#546d6f]">Inclusive of all taxes & insured dispatch</span>
            </div>

            {/* Weave & Fabric Specs */}
            <div className="mt-6 p-4 rounded-2xl bg-[#f4f7f7] border border-[#dce6e4] space-y-2 text-[13px] text-[#3c5254]">
              <div className="flex justify-between gap-2">
                <span className="text-[#6c8284]">Fabric Composition:</span>
                <span className="font-medium text-[#0f2022] text-right">{product.fabric}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#6c8284]">Weaving Tradition:</span>
                <span className="font-medium text-[#0f2022] text-right">{product.weave}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#6c8284]">Dye Colorway:</span>
                <span className="font-medium text-[#0f2022] text-right">{product.color}</span>
              </div>
            </div>

            {/* Size Chips 34–42 */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#354c4e]">
                  Select Blouse / Drape Size
                </span>
                <span className="text-xs text-[#0f3a3d] hover:underline cursor-pointer">
                  Bespoke Sizing Guide
                </span>
              </div>

              <div className="flex items-center gap-2 sm:gap-3">
                {['34', '36', '38', '40', '42'].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    aria-label={`Size ${size}`}
                    className={`num flex-1 min-h-[44px] py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                      selectedSize === size
                        ? 'bg-[#0f3a3d] text-white border-[#0f3a3d] shadow-md'
                        : 'bg-white text-[#354c4e] border-[#c7d8d6] hover:border-[#0f3a3d] hover:bg-[#ebf2f1]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="mt-8 pt-6 border-t border-[#e3eceb] space-y-4">
            <div className="flex items-center gap-3">
              {/* Primary Add to Bag Button */}
              <button
                onClick={handleAdd}
                className="flex-1 min-h-[48px] flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-[#0f3a3d] hover:bg-[#165156] text-white font-semibold text-xs sm:text-sm tracking-[0.08em] uppercase shadow-lg shadow-[#0f3a3d]/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                {isAdded ? (
                  <>
                    <Check className="w-4 h-4 text-[#e5c07b]" />
                    <span className="num">Added Size {selectedSize} to Bag!</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-[#e5c07b]" />
                    <span className="num">Add Size {selectedSize} to Bag</span>
                  </>
                )}
              </button>

              {/* Heart Button */}
              <button
                onClick={() =>
                  onToggleWishlist({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.imageFront,
                  })
                }
                aria-label={`Save ${product.name} to wishlist`}
                className={`min-w-[48px] min-h-[48px] flex items-center justify-center p-3 rounded-full border transition-all cursor-pointer ${
                  wishlisted
                    ? 'bg-[#0f3a3d] border-[#0f3a3d] text-white'
                    : 'bg-white border-[#c7d8d6] text-[#354c4e] hover:text-[#0f3a3d] hover:border-[#0f3a3d]'
                }`}
              >
                <Heart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* "See availability" link */}
            <div className="text-center">
              <button
                onClick={() => setShowAvailability(!showAvailability)}
                className="min-h-[36px] text-xs text-[#9b7832] hover:text-[#0f3a3d] font-medium tracking-wide underline decoration-[#c7d8d6] underline-offset-4 flex items-center justify-center gap-2 mx-auto cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>See online loom dispatch availability</span>
              </button>

              {showAvailability && (
                <div className="mt-3 p-3 rounded-xl bg-[#f4f7f7] border border-[#dce6e4] text-xs text-[#3c5254] text-left space-y-2 animate-in fade-in duration-200">
                  <div className="flex justify-between gap-2">
                    <span>Kanchipuram Loom Vault:</span>
                    <span className="num font-semibold text-emerald-700 text-right">In Stock (2 pieces)</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span>Chennai Atelier Dispatch:</span>
                    <span className="num font-semibold text-emerald-700 text-right">Ready to Ship (1 piece)</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span>Pan-India Express Courier:</span>
                    <span className="num font-semibold text-[#0f3a3d] text-right">Dispatches in 24 hrs</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
