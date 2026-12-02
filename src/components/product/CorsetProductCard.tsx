import React, { useState } from 'react';
import { ShoppingBag, Heart, Check } from 'lucide-react';
import { formatINR } from '../../utils/sareeUtils';
import { CORSET_FRAME_IMG, CORSET_FRAME_SVG } from '../../data/sareeData';

export interface AttireProduct {
  id: string;
  code?: string;
  name: string;
  subtitle: string;
  priceINR: number;
  priceUSD: number;
  image: string;
  type: 'traditional' | 'indowestern';
  itemType: 'corset' | 'saree';
  category: string;
  badge?: string;
  useExactCardAsset?: boolean;
}

export interface CorsetProductCardProps {
  product: AttireProduct;
  currency: 'USD' | 'INR';
  onAddToCart: (item: {
    id: string;
    code?: string;
    name: string;
    price: number;
    image: string;
    category?: string;
  }) => void;
  onSelectProduct?: (code: string) => void;
  onToggleWishlist?: (item: {
    id: string;
    name: string;
    price: number;
    image: string;
  }) => void;
  isWishlisted?: (id: string) => boolean;
  className?: string;
}

/**
 * CorsetProductCard
 *
 * Implements the user's bespoke card template for corset products:
 * - Rectangular portrait card frame
 * - Signature feminine wavy-hair cutout & minimalist woman's face line-art in the bottom-right corner
 * - Framed corset photography window in the upper canvas
 * - Editorial atelier product details, price, wishlist toggle, and quick cart CTA
 */
export const CorsetProductCard: React.FC<CorsetProductCardProps> = ({
  product,
  currency,
  onAddToCart,
  onSelectProduct,
  onToggleWishlist,
  isWishlisted,
  className = '',
}) => {
  const [added, setAdded] = useState(false);
  const wish = isWishlisted ? isWishlisted(product.id) : false;

  const displayPrice =
    currency === 'USD'
      ? `$${product.priceUSD.toFixed(2)}`
      : formatINR(product.priceINR);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart({
      id: product.id,
      code: product.code,
      name: product.name,
      price: product.priceINR,
      image: product.image,
      category: product.category,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleCardClick = () => {
    if (product.code && onSelectProduct) {
      onSelectProduct(product.code);
    }
  };

  return (
    <div
      onClick={handleCardClick}
      className={`corset-card group relative w-full max-w-[172px] min-[390px]:max-w-[185px] sm:max-w-[240px] md:w-[316px] aspect-[530/747] bg-white cursor-pointer select-none transition-all duration-300 hover:-translate-y-2 hover:drop-shadow-[0_22px_38px_rgba(15,32,34,0.18)] drop-shadow-[0_12px_24px_rgba(15,32,34,0.08)] ${className}`}
    >
      {/* 1. Corset Product Photography (Framed in the upper card window) */}
      <div className="absolute top-[2.5%] left-[3.2%] right-[7.2%] h-[66%] overflow-hidden bg-[radial-gradient(circle_at_50%_38%,#fbf9f5_0%,#e5ecea_100%)]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain object-bottom pt-2 transition-transform duration-500 ease-out group-hover:scale-106"
          referrerPolicy="no-referrer"
          loading="lazy"
          style={{
            WebkitMaskImage: 'linear-gradient(to bottom, black 90%, transparent 100%)',
            maskImage: 'linear-gradient(to bottom, black 90%, transparent 100%)',
          }}
        />

        {/* Subtle hover quick-view overlay hint */}
        <div className="absolute inset-0 bg-[#0f3a3d]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </div>

      {/* 2. Top Badges & Controls inside the frame */}
      {/* Product Code Badge */}
      {product.code && (
        <span className="num absolute top-[4.5%] left-[5%] z-20 text-[10px] sm:text-xs font-mono font-medium tracking-wide text-[#0f3a3d] bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded border border-[#d2e0de] shadow-2xs pointer-events-none">
          {product.code}
        </span>
      )}

      {/* Wishlist Button (Top Right corner) */}
      {onToggleWishlist && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist({
              id: product.id,
              name: product.name,
              price: product.priceINR,
              image: product.image,
            });
          }}
          className="absolute top-[4.2%] right-[8.5%] z-30 min-w-[36px] min-h-[36px] sm:min-w-[40px] sm:min-h-[40px] flex items-center justify-center rounded-full bg-white/85 hover:bg-white text-[#781028] shadow-xs backdrop-blur-xs transition-transform active:scale-90 cursor-pointer"
          aria-label={wish ? 'Remove from Wishlist' : 'Save to Wishlist'}
        >
          <Heart
            className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-colors ${
              wish ? 'fill-[#781028] text-[#781028]' : 'text-[#781028]'
            }`}
          />
        </button>
      )}

      {/* 3. Bespoke Card Template Frame Overlay */}
      {/* The authentic user artwork with straight borders, wavy hair cut-out, and woman's face line-art in bottom-right */}
      <img
        src={CORSET_FRAME_SVG}
        alt="Bespoke Corset Card Frame"
        className="absolute inset-0 w-full h-full object-fill pointer-events-none z-10 select-none"
        referrerPolicy="no-referrer"
        onError={(e) => {
          // Fallback to PNG if SVG fails
          const target = e.currentTarget as HTMLImageElement;
          if (target.src !== CORSET_FRAME_IMG) {
            target.src = CORSET_FRAME_IMG;
          }
        }}
      />

      {/* 4. Atelier Product Information & Quick Action Deck */}
      {/* Positioned in bottom-left to leave the bottom-right corner open for the signature face line art */}
      <div className="absolute bottom-[3.5%] left-[5.5%] w-[63%] z-20 flex flex-col items-start text-left">
        {/* Category / Atelier Badge */}
        <span className="text-[10px] sm:text-xs font-sans uppercase font-bold tracking-[0.14em] text-[#9b7832] line-clamp-1 block">
          {product.badge || product.category || 'Couture Corset'}
        </span>

        {/* Product Title */}
        <h3
          className="font-display text-[13px] sm:text-base font-semibold text-[#0f2022] leading-tight line-clamp-1 mt-0.5"
          title={product.name}
        >
          {product.name}
        </h3>

        {/* Price Tag */}
        <div className="num font-sans text-xs sm:text-sm font-semibold text-[#1b3b3a] my-0.5 sm:my-1">
          {displayPrice}
        </div>

        {/* Add to Cart CTA Button */}
        <button
          type="button"
          onClick={handleAdd}
          className={`w-full h-[32px] sm:h-[38px] px-2 sm:px-3 rounded-md font-sans text-[10px] sm:text-xs font-semibold uppercase tracking-[0.06em] transition-all flex items-center justify-center gap-1 sm:gap-1.5 cursor-pointer shadow-xs active:scale-95 ${
            added
              ? 'bg-emerald-700 text-white'
              : 'bg-[#0f3a3d] hover:bg-[#1a4f52] text-[#fffdf9]'
          }`}
        >
          {added ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Added</span>
            </>
          ) : (
            <>
              <ShoppingBag className="w-3.5 h-3.5" />
              <span className="truncate">Add to Cart</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
