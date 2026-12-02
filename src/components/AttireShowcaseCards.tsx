import React, { useState } from 'react';
import { ShoppingBag, Heart, Check, ArrowRight } from 'lucide-react';
import { formatPrice } from '../utils/sareeUtils';
import { TRADITIONAL_TEMPLATE_IMG } from '../data/sareeData';
import { getGridCatalogProducts } from '../data/catalog';
import { CorsetProductCard, AttireProduct } from './product/CorsetProductCard';

export type { AttireProduct } from './product/CorsetProductCard';

export const ATTIRE_SHOWCASE_PRODUCTS: AttireProduct[] = getGridCatalogProducts().map((p) => ({
  id: p.id,
  code: p.code,
  name: p.name,
  subtitle: p.subtitle,
  priceINR: p.price,
  image: p.thumbnail_url,
  type: p.type,
  itemType: p.itemType,
  category: p.category,
  badge: p.badge,
}));

interface CardActionProps {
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
}

/**
 * 1. TRADITIONAL JHAROKHA ARCH CARD
 * Features the ornate carved Indian palace arch with side pillars, lotus pedestals,
 * arched model window, editorial serif title, INR price, and ADD TO CART button.
 */
export const TraditionalJharokhaCard: React.FC<{
  product: AttireProduct;
} & CardActionProps> = ({
  product,
  onAddToCart,
  onSelectProduct,
  onToggleWishlist,
  isWishlisted,
}) => {
  const [added, setAdded] = useState(false);
  const wish = isWishlisted ? isWishlisted(product.id) : false;

  const displayPrice = formatPrice(product.priceINR);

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

  if (product.useExactCardAsset) {
    return (
      <div className="group relative w-full max-w-[172px] min-[390px]:max-w-[185px] sm:max-w-[240px] md:w-[316px] aspect-[530/747] transition-transform duration-300 hover:-translate-y-2 select-none cursor-pointer">
        <div
          onClick={handleCardClick}
          className="relative w-full h-full drop-shadow-[0_16px_28px_rgba(72,42,16,0.18)]"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain pointer-events-none"
            referrerPolicy="no-referrer"
          />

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
              className="absolute top-[5%] right-[6%] z-30 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white/85 hover:bg-white text-[#781028] shadow-md transition-transform active:scale-90 cursor-pointer"
              aria-label="Save to Wishlist"
            >
              <Heart className={`w-4 h-4 ${wish ? 'fill-[#781028]' : ''}`} />
            </button>
          )}

          <div className="absolute bottom-[6%] left-0 right-0 flex justify-center z-20 px-3 sm:px-6">
            <button
              type="button"
              onClick={handleAdd}
              className={`w-[88%] sm:w-[196px] h-[36px] sm:h-[44px] rounded-md font-sans text-xs font-semibold uppercase tracking-[0.06em] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm active:scale-95 ${
                added
                  ? 'bg-[#5c3e21] text-white'
                  : 'bg-[#2c1c12] hover:bg-[#442c16] text-[#fffdf9]'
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
                  <span>ADD TO CART</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative w-full max-w-[172px] min-[390px]:max-w-[185px] sm:max-w-[240px] md:w-[316px] aspect-[530/747] transition-transform duration-300 hover:-translate-y-2 select-none cursor-pointer">
      <div
        onClick={handleCardClick}
        className="relative w-full h-full drop-shadow-[0_16px_28px_rgba(72,42,16,0.18)]"
      >
        {/* Layer 1: Warm Ivory Arch Canvas + Product Image inside Traditional Frame Window */}
        <div className="absolute top-[1%] bottom-[7.5%] left-[9.2%] w-[80.5%] overflow-hidden z-0 rounded-sm bg-[#fcf8f0]">
          <div className="w-full h-[57%] overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
              style={{
                WebkitMaskImage:
                  'linear-gradient(to bottom, black 72%, transparent 100%)',
                maskImage:
                  'linear-gradient(to bottom, black 72%, transparent 100%)',
              }}
            />
          </div>
        </div>

        {/* Layer 2: Traditional Ornate Frame Overlay */}
        <img
          src={TRADITIONAL_TEMPLATE_IMG}
          alt="Traditional Ornate Frame"
          className="absolute inset-0 w-full h-full object-contain pointer-events-none z-10"
          referrerPolicy="no-referrer"
        />

        {/* Wishlist Button Overlay */}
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
            className="absolute top-[3%] right-[3%] z-30 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white/85 hover:bg-white text-[#781028] shadow-md transition-transform active:scale-90 cursor-pointer"
            aria-label="Save to Wishlist"
          >
            <Heart className={`w-4 h-4 ${wish ? 'fill-[#781028]' : ''}`} />
          </button>
        )}

        {/* Layer 3: Product Info & CTA Button (anchored above paisley bottom border) */}
        <div className="absolute bottom-[9%] left-[14.5%] right-[14.5%] z-20 flex flex-col items-center text-center">
          <div className="w-full px-1 flex flex-col items-center text-center">
            {product.badge && (
              <span className="hidden sm:block text-xs font-sans uppercase tracking-[0.08em] font-bold text-[#825f1d] line-clamp-1">
                {product.badge}
              </span>
            )}

            <h3
              className="font-display text-sm sm:text-base font-semibold text-[#1c1917] leading-[1.2] line-clamp-2 mt-0.5"
              title={product.name}
            >
              {product.name}
            </h3>

            <div className="num price font-sans text-xs sm:text-sm font-semibold text-[#2c1c12] my-1 sm:my-1.5">
              {displayPrice}
            </div>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`w-full max-w-[204px] h-[32px] sm:h-[38px] rounded-md font-sans text-xs font-semibold uppercase tracking-[0.06em] transition-all flex items-center justify-center gap-1 sm:gap-2 cursor-pointer shadow-sm active:scale-95 ${
              added
                ? 'bg-[#5c3e21] text-white'
                : 'bg-[#2c1c12] hover:bg-[#442c16] text-[#ffffff]'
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
                <span>ADD TO CART</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

/**
 * 2. INDO-WESTERN ASYMMETRIC CARD (Modern Minimalist Silhouette)
 */
export const IndoWesternCard: React.FC<{
  product: AttireProduct;
} & CardActionProps> = ({
  product,
  onAddToCart,
  onSelectProduct,
  onToggleWishlist,
  isWishlisted,
}) => {
  const [added, setAdded] = useState(false);
  const wish = isWishlisted ? isWishlisted(product.id) : false;

  const displayPrice = formatPrice(product.priceINR);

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

  return (
    <div
      onClick={() => product.code && onSelectProduct && onSelectProduct(product.code)}
      className="western-card w-full max-w-[172px] min-[390px]:max-w-[185px] sm:max-w-[240px] md:w-[316px] h-[344px] sm:h-[420px] md:h-[468px] bg-white p-3 sm:p-4 md:p-6 relative overflow-hidden transition-transform duration-300 hover:-translate-y-2 cursor-pointer select-none border border-[#dfd6c7]"
      style={{
        borderRadius: '20px 40px 40px 20px',
        boxShadow: '0 16px 28px rgba(15, 32, 34, 0.08)',
      }}
    >
      <div
        className="western-card-panel absolute top-0 right-0 w-[34%] h-full bg-[#efe6d6] pointer-events-none z-[1]"
        style={{
          borderRadius: '40px 0 0 40px',
        }}
      />

      <svg
        className="western-face-svg absolute right-[4px] top-[25px] sm:top-[50px] w-[60px] sm:w-[95px] h-[160px] sm:h-[240px] z-[2] pointer-events-none opacity-60 sm:opacity-100"
        viewBox="0 0 100 240"
        fill="none"
      >
        <path
          d="M45 15 C68 25, 78 55, 72 85 C68 102, 85 112, 82 122 C79 130, 68 130, 68 136 C74 140, 74 146, 66 150 C72 155, 68 164, 58 168 C45 174, 38 195, 42 225"
          stroke="#5c3e21"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M52 78 C60 75, 66 78, 70 82"
          stroke="#5c3e21"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M55 88 C61 90, 66 89, 69 87"
          stroke="#5c3e21"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>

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
          className="absolute top-3 sm:top-4 left-3 sm:left-4 z-20 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white/90 hover:bg-white text-[#2c1c12] shadow-xs transition-transform active:scale-90 cursor-pointer"
          aria-label="Wishlist"
        >
          <Heart className={`w-4 h-4 ${wish ? 'fill-[#2c1c12] text-[#2c1c12]' : ''}`} />
        </button>
      )}

      <img
        className="card-image relative z-[3] w-[76%] h-[176px] sm:h-[232px] md:h-[280px] object-cover rounded-[10px] sm:rounded-[14px] shadow-xs"
        src={product.image}
        alt={product.name}
        referrerPolicy="no-referrer"
      />

      <div className="card-details relative z-[3] mt-3 sm:mt-4 flex flex-col items-start text-left">
        {product.badge && (
          <span className="hidden sm:block text-xs font-sans uppercase tracking-[0.08em] font-semibold text-[#825f1d] line-clamp-1">
            {product.badge}
          </span>
        )}
        <h3 className="font-sans text-[13px] sm:text-base font-semibold text-[#1c1917] line-clamp-1 mt-1">
          {product.name}
        </h3>
        <div className="num price font-sans text-xs sm:text-sm font-medium text-[#575049] my-1">
          {displayPrice}
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className={`btn-cta mt-1 min-h-[40px] sm:min-h-[44px] px-3 sm:px-6 py-2 rounded-full text-xs font-sans font-semibold tracking-[0.06em] transition-all cursor-pointer flex items-center gap-2 ${
            added
              ? 'bg-[#2c1c12] text-white border border-[#2c1c12]'
              : 'border border-[#2c1c12] text-[#2c1c12] hover:bg-[#2c1c12] hover:text-white'
          }`}
        >
          {added ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Added</span>
            </>
          ) : (
            <>
              <span>Shop Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};

/**
 * Main Showcase Section: Divesha Seelai Silhouette Gallery
 * Restores the bespoke Corset & Traditional Jharokha arch card showcase.
 */
export const AttireShowcaseCards: React.FC<CardActionProps> = (props) => {
  const [filter, setFilter] = useState<'all' | 'corset' | 'saree'>('all');

  const filtered = ATTIRE_SHOWCASE_PRODUCTS.filter((p) => {
    if (filter === 'all') return true;
    if (filter === 'corset') return p.itemType === 'corset';
    if (filter === 'saree') return p.itemType === 'saree';
    return true;
  });

  return (
    <section
      id="attire-showcase"
      className="scroll-mt-24 w-full bg-[#faf8f5] py-14 lg:py-24 px-4 md:px-6 lg:px-8 border-t border-[#dfd6c7] relative overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto">
        {/* Editorial Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white border border-[#dfd6c7] text-[#2c1c12] text-xs font-semibold tracking-[0.08em] uppercase mb-3 shadow-xs">
            <span>Specialty Atelier</span>
            <span className="w-1 h-1 rounded-full bg-[#825f1d]" aria-hidden="true" />
            <span>Mainly Corsets & Handcrafted Sarees</span>
          </div>

          <h2 className="font-display text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold tracking-[-0.015em] leading-[1.18] text-[#1c1917]">
            Traditional Attire & Modern Corsetry
          </h2>

          <p className="mt-4 font-serif italic text-base sm:text-lg text-[#575049] leading-[1.65] max-w-[65ch] mx-auto">
            Signature boned corsets, hand-embroidered bustiers, and heirloom Kanchipuram silk drapes.
          </p>

          {/* Controls: Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <div className="inline-flex items-center gap-1 p-1 bg-white/90 backdrop-blur-md rounded-full border border-[#d6cbb8] shadow-xs">
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold tracking-[0.06em] uppercase transition-colors cursor-pointer ${
                  filter === 'all'
                    ? 'bg-[#2c1c12] text-white shadow-xs'
                    : 'text-[#575049] hover:text-[#1c1917]'
                }`}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => setFilter('corset')}
                className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold tracking-[0.06em] uppercase transition-colors cursor-pointer ${
                  filter === 'corset'
                    ? 'bg-[#2c1c12] text-white shadow-xs'
                    : 'text-[#575049] hover:text-[#1c1917]'
                }`}
              >
                Corset
              </button>
              <button
                type="button"
                onClick={() => setFilter('saree')}
                className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold tracking-[0.06em] uppercase transition-colors cursor-pointer ${
                  filter === 'saree'
                    ? 'bg-[#2c1c12] text-white shadow-xs'
                    : 'text-[#575049] hover:text-[#1c1917]'
                }`}
              >
                Saree
              </button>
            </div>
          </div>
        </div>

        {/* Product Cards Grid / Flex Showcase: 2 columns on mobile, flex showcase on desktop */}
        <div className="grid grid-cols-2 md:flex md:flex-wrap md:items-center md:justify-center gap-3 sm:gap-6 md:gap-8 justify-items-center">
          {filtered.map((item) => {
            if (item.itemType === 'corset') {
              return (
                <CorsetProductCard
                  key={item.id}
                  product={item}
                  {...props}
                />
              );
            }
            return (
              <TraditionalJharokhaCard
                key={item.id}
                product={item}
                {...props}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export { CorsetProductCard } from './product/CorsetProductCard';
