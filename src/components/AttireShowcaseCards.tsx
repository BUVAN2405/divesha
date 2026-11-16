import React, { useState } from 'react';
import { ShoppingBag, Heart, Check, ArrowRight } from 'lucide-react';
import { formatINR } from '../utils/sareeUtils';
import {
  BRIDAL_CRIMSON_IMG,
  PEACOCK_BLUE_IMG,
  IVORY_GOLD_IMG,
  HANDLOOM_PALLU_IMG,
  USER_HERITAGE_CARD_IMG,
  JHAROKHA_FRAME_IMG,
  CORSET_FRAME_IMG,
  TRADITIONAL_TEMPLATE_IMG,
} from '../data/sareeData';
import { CorsetProductCard } from './product/CorsetProductCard';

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

export const ATTIRE_SHOWCASE_PRODUCTS: AttireProduct[] = [
  // 1. Heritage Anarkali (Signature Corset Ensemble)
  {
    id: 'corset-1',
    code: 'NL-001',
    name: 'Heritage Anarkali',
    subtitle: 'Bespoke Zari Brocade Corset & Silk Drape Ensemble',
    priceINR: 6499,
    priceUSD: 79.0,
    image: '/assets/images/corset_saree_styling_1794505293446.jpg',
    type: 'traditional',
    itemType: 'corset',
    category: 'Couture Corset',
    badge: 'Signature Atelier',
  },

  // 2. Additional Corsets (Brand's Primary Specialty)
  {
    id: 'corset-2',
    code: 'NL-007',
    name: 'Royal Brocade Sweetheart Corset',
    subtitle: 'Heavy Brocade with Boned Structure & Zari Piping',
    priceINR: 7800,
    priceUSD: 95.0,
    image: '/assets/images/corset_lehenga_fusion_1794505294083.jpg',
    type: 'traditional',
    itemType: 'corset',
    category: 'Couture Corset',
    badge: 'Hand-Boned Silk',
  },
  {
    id: 'corset-3',
    code: 'NL-008',
    name: 'Sculpted Raw Silk Bridal Bustier',
    subtitle: '24K Thread Zardozi Needlework with Arch Neckline',
    priceINR: 11500,
    priceUSD: 139.0,
    image: '/assets/images/corset_dhoti_cape_1794505295608.jpg',
    type: 'traditional',
    itemType: 'corset',
    category: 'Couture Corset',
    badge: 'Bridal Edit',
  },
  {
    id: 'corset-4',
    code: 'NL-010',
    name: 'Kundan Embroidered Silk Corset',
    subtitle: 'Hand-Embellished Semi-Precious Stones & Zari',
    priceINR: 9200,
    priceUSD: 110.0,
    image: '/assets/images/corset_saree_modern_1794505833351.jpg',
    type: 'traditional',
    itemType: 'corset',
    category: 'Couture Corset',
    badge: 'Heirloom Gem',
  },

  // 3. Indo-Western Corset & Silhouette
  {
    id: 'indo-1',
    code: 'NL-011',
    name: 'Sculpted Corset & Pre-Draped Silk',
    subtitle: 'Asymmetric Handwoven Silk with Minimalist Tailoring',
    priceINR: 14200,
    priceUSD: 170.0,
    image: '/assets/images/corset_trouser_blazer_1794505295649.jpg',
    type: 'indowestern',
    itemType: 'corset',
    category: 'Indo-Western Fusion',
    badge: 'Modern Runway',
  },
  {
    id: 'indo-2',
    code: 'NL-012',
    name: 'Asymmetric Velvet Evening Corset',
    subtitle: 'Contemporary Structured Bustier with Pleated Shoulder Drape',
    priceINR: 8400,
    priceUSD: 99.0,
    image: '/assets/images/corset_jeans_chic_1794505832516.jpg',
    type: 'indowestern',
    itemType: 'corset',
    category: 'Indo-Western Fusion',
    badge: 'Cocktail Gala',
  },

  // 4. Curated Heritage Sarees (Pairing with Corsets)
  {
    id: 'saree-1',
    code: 'NL-014',
    name: 'Mangala Kalyani Royal Crimson Saree',
    subtitle: 'Triple-ply mulberry silk paired with bespoke corset styling',
    priceINR: 135000,
    priceUSD: 1620.0,
    image: HANDLOOM_PALLU_IMG,
    type: 'traditional',
    itemType: 'saree',
    category: 'Curated Saree',
    badge: 'Heirloom Saree',
  },
  {
    id: 'saree-2',
    code: 'NL-002',
    name: 'Mayilkann Peacock Teal Saree',
    subtitle: 'Traditional Temple Border & Floral Pallu for Corset Pairings',
    priceINR: 84000,
    priceUSD: 999.0,
    image: PEACOCK_BLUE_IMG,
    type: 'traditional',
    itemType: 'saree',
    category: 'Curated Saree',
    badge: 'Pure Silk',
  },
];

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
  currency?: 'USD' | 'INR';
}

/**
 * 1. TRADITIONAL JHAROKHA ARCH CARD (Exact User Design Layout)
 * Features the ornate carved Indian palace arch with side pillars, lotus pedestals,
 * arched model window, editorial serif title, price, and dark bronze ADD TO CART button.
 */
export const TraditionalJharokhaCard: React.FC<{
  product: AttireProduct;
  currency: 'USD' | 'INR';
} & CardActionProps> = ({
  product,
  currency,
  onAddToCart,
  onSelectProduct,
  onToggleWishlist,
  isWishlisted,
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

  // If this item is the flagship with the exact user card graphic
  if (product.useExactCardAsset) {
    return (
      <div className="group relative w-full max-w-[172px] min-[390px]:max-w-[185px] sm:max-w-[240px] md:w-[316px] aspect-[530/747] transition-transform duration-300 hover:-translate-y-2 select-none cursor-pointer">
        <div
          onClick={handleCardClick}
          className="relative w-full h-full drop-shadow-[0_16px_28px_rgba(72,42,16,0.18)]"
        >
          {/* Authentic High-Res Card Artwork from User Attachment */}
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain pointer-events-none"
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
              className="absolute top-[5%] right-[6%] z-30 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white/85 hover:bg-white text-[#781028] shadow-md transition-transform active:scale-90 cursor-pointer"
              aria-label="Save to Wishlist"
            >
              <Heart className={`w-4 h-4 ${wish ? 'fill-[#781028]' : ''}`} />
            </button>
          )}

          {/* Interactive Dynamic Add to Cart Button positioned right over card button */}
          <div className="absolute bottom-[6%] left-0 right-0 flex justify-center z-20 px-3 sm:px-6">
            <button
              type="button"
              onClick={handleAdd}
              className={`w-[88%] sm:w-[196px] h-[36px] sm:h-[44px] rounded-md font-sans text-xs font-semibold uppercase tracking-[0.06em] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm active:scale-95 ${
                added
                  ? 'bg-emerald-700 text-white'
                  : 'bg-[#5c3e21] hover:bg-[#483018] text-[#fffdf9]'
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

  // Dynamic products (corsets, bustiers, and sarees) rendered within the Traditional ornate frame
  return (
    <div className="group relative w-full max-w-[172px] min-[390px]:max-w-[185px] sm:max-w-[240px] md:w-[316px] aspect-[530/747] transition-transform duration-300 hover:-translate-y-2 select-none cursor-pointer">
      <div
        onClick={handleCardClick}
        className="relative w-full h-full drop-shadow-[0_16px_28px_rgba(72,42,16,0.18)]"
      >
        {/* Layer 1: Product Image inside Traditional Frame Window */}
        <div className="absolute top-[1%] left-[9.2%] w-[80.5%] h-[72%] overflow-hidden z-0 rounded-sm">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover object-top"
            referrerPolicy="no-referrer"
            style={{
              WebkitMaskImage:
                'linear-gradient(to bottom, black 80%, transparent 100%)',
              maskImage:
                'linear-gradient(to bottom, black 80%, transparent 100%)',
            }}
          />
        </div>

        {/* Layer 2: Traditional Ornate Frame Overlay (maroon border, gold corners, gold bottom) */}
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

        {/* Layer 3: Product Info & CTA in lower pedestal area (above gold bottom border) */}
        <div className="absolute bottom-[9%] left-[12%] right-[12%] z-20 flex flex-col items-center text-center">
          {product.badge && (
            <span className="hidden sm:block text-xs font-sans uppercase tracking-[0.12em] font-semibold text-[#dba731] mb-1 line-clamp-1 drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]">
              {product.badge}
            </span>
          )}

          <h3 className="font-display text-[13px] sm:text-lg font-semibold text-[#f6e5cf] leading-tight line-clamp-1 drop-shadow-[0_1px_3px_rgba(0,0,0,0.5)]">
            {product.name}
          </h3>

          <div className="num price font-sans text-xs sm:text-sm font-semibold text-[#dba731] my-1 drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]">
            {displayPrice}
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`w-[92%] sm:w-[196px] h-[34px] sm:h-[44px] mt-1 rounded-md font-sans text-xs font-semibold uppercase tracking-[0.06em] transition-all flex items-center justify-center gap-1 sm:gap-2 cursor-pointer shadow-sm active:scale-95 ${
              added
                ? 'bg-emerald-700 text-white'
                : 'bg-[#dba731] hover:bg-[#c9962a] text-[#2e1008]'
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
 * Contemporary asymmetric rounded card with face line-art silhouette overlay.
 */
export const IndoWesternCard: React.FC<{
  product: AttireProduct;
  currency: 'USD' | 'INR';
} & CardActionProps> = ({
  product,
  currency,
  onAddToCart,
  onSelectProduct,
  onToggleWishlist,
  isWishlisted,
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

  return (
    <div
      onClick={() => product.code && onSelectProduct && onSelectProduct(product.code)}
      className="western-card w-full max-w-[172px] min-[390px]:max-w-[185px] sm:max-w-[240px] md:w-[316px] h-[344px] sm:h-[420px] md:h-[468px] bg-white p-3 sm:p-4 md:p-6 relative overflow-hidden transition-transform duration-300 hover:-translate-y-2 cursor-pointer select-none border border-[#d6e2e0]"
      style={{
        borderRadius: '20px 40px 40px 20px',
        boxShadow: '0 16px 28px rgba(15, 32, 34, 0.08)',
      }}
    >
      {/* Right Column Asymmetric Accent Background Panel */}
      <div
        className="western-card-panel absolute top-0 right-0 w-[34%] h-full bg-[#dfeae8] pointer-events-none z-[1]"
        style={{
          borderRadius: '40px 0 0 40px',
        }}
      />

      {/* Minimalist Line-Art Silhouette Face Overlay */}
      <svg
        className="western-face-svg absolute right-[4px] top-[25px] sm:top-[50px] w-[60px] sm:w-[95px] h-[160px] sm:h-[240px] z-[2] pointer-events-none opacity-60 sm:opacity-100"
        viewBox="0 0 100 240"
        fill="none"
      >
        <path
          d="M45 15 C68 25, 78 55, 72 85 C68 102, 85 112, 82 122 C79 130, 68 130, 68 136 C74 140, 74 146, 66 150 C72 155, 68 164, 58 168 C45 174, 38 195, 42 225"
          stroke="#1b4d50"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M52 78 C60 75, 66 78, 70 82"
          stroke="#1b4d50"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M55 88 C61 90, 66 89, 69 87"
          stroke="#1b4d50"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>

      {/* Wishlist Button */}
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
          className="absolute top-3 sm:top-4 left-3 sm:left-4 z-20 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white/90 hover:bg-white text-[#0f3a3d] shadow-xs transition-transform active:scale-90 cursor-pointer"
          aria-label="Wishlist"
        >
          <Heart className={`w-4 h-4 ${wish ? 'fill-[#0f3a3d] text-[#0f3a3d]' : ''}`} />
        </button>
      )}

      {/* Model Image with Asymmetric Offset */}
      <img
        className="card-image relative z-[3] w-[76%] h-[176px] sm:h-[232px] md:h-[280px] object-cover rounded-[10px] sm:rounded-[14px] shadow-xs"
        src={product.image}
        alt={product.name}
        referrerPolicy="no-referrer"
      />

      {/* Card Details */}
      <div className="card-details relative z-[3] mt-3 sm:mt-4 flex flex-col items-start text-left">
        {product.badge && (
          <span className="hidden sm:block text-xs font-sans uppercase tracking-[0.12em] font-semibold text-[#9b7832] line-clamp-1">
            {product.badge}
          </span>
        )}
        <h3 className="font-sans text-[13px] sm:text-base font-semibold text-[#0f2022] line-clamp-1 mt-1">
          {product.name}
        </h3>
        <div className="num price font-sans text-xs sm:text-sm font-medium text-[#3c5254] my-1">
          {displayPrice}
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className={`btn-cta mt-1 min-h-[40px] sm:min-h-[44px] px-3 sm:px-6 py-2 rounded-full text-xs font-sans font-semibold tracking-[0.06em] transition-all cursor-pointer flex items-center gap-2 ${
            added
              ? 'bg-[#0f3a3d] text-white border border-[#0f3a3d]'
              : 'border border-[#0f3a3d] text-[#0f3a3d] hover:bg-[#0f3a3d] hover:text-white'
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
 * Focus: Mainly Corsets with Curated Sarees for Pairing
 */
export const AttireShowcaseCards: React.FC<CardActionProps> = (props) => {
  const [filter, setFilter] = useState<'all' | 'corset' | 'saree'>('all');
  const [currency, setCurrency] = useState<'USD' | 'INR'>('USD');

  const filtered = ATTIRE_SHOWCASE_PRODUCTS.filter((p) => {
    if (filter === 'all') return true;
    if (filter === 'corset') return p.itemType === 'corset';
    if (filter === 'saree') return p.itemType === 'saree';
    return true;
  });

  return (
    <section
      id="attire-showcase"
      className="scroll-mt-24 w-full bg-[#ebf1f0] py-12 md:py-16 lg:py-24 px-4 md:px-6 lg:px-8 border-t border-[#d4e0de] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Editorial Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white border border-[#cddcd9] text-[#0f3a3d] text-xs font-semibold tracking-[0.12em] uppercase mb-3 shadow-xs">
            <span>Specialty Atelier</span>
            <span className="w-1 h-1 rounded-full bg-[#9b7832]" />
            <span>Mainly Corsets & Handcrafted Sarees</span>
          </div>

          <h2 className="font-display text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold tracking-[-0.015em] leading-[1.18] text-[#0f2022]">
            Traditional Attire & Modern Corsetry
          </h2>

          <p className="mt-4 font-serif italic text-base sm:text-lg text-[#3c5254] leading-[1.65] max-w-[65ch] mx-auto">
            Signature boned corsets, hand-embroidered bustiers, and heirloom Kanchipuram silk drapes.
          </p>

          {/* Controls: Filter Pills & Currency Selector */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {/* Filter Pills: Corset, Saree, All */}
            <div className="inline-flex items-center gap-1 p-1 bg-white/90 backdrop-blur-md rounded-full border border-[#c7d8d6] shadow-xs">
              <button
                onClick={() => setFilter('all')}
                className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-semibold tracking-[0.08em] uppercase transition-colors cursor-pointer ${
                  filter === 'all'
                    ? 'bg-[#0f3a3d] text-white shadow-xs'
                    : 'text-[#3c5254] hover:text-[#0f2022]'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilter('corset')}
                className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-semibold tracking-[0.08em] uppercase transition-colors cursor-pointer ${
                  filter === 'corset'
                    ? 'bg-[#0f3a3d] text-white shadow-xs'
                    : 'text-[#3c5254] hover:text-[#0f2022]'
                }`}
              >
                Corset
              </button>
              <button
                onClick={() => setFilter('saree')}
                className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-semibold tracking-[0.08em] uppercase transition-colors cursor-pointer ${
                  filter === 'saree'
                    ? 'bg-[#0f3a3d] text-white shadow-xs'
                    : 'text-[#3c5254] hover:text-[#0f2022]'
                }`}
              >
                Saree
              </button>
            </div>

            {/* Currency Selector ($ / ₹) */}
            <div className="num inline-flex items-center gap-1 p-1 bg-white/90 backdrop-blur-md rounded-full border border-[#c7d8d6] shadow-xs text-xs font-semibold">
              <button
                onClick={() => setCurrency('USD')}
                className={`min-h-[40px] px-3 py-2 rounded-full transition-colors cursor-pointer ${
                  currency === 'USD'
                    ? 'bg-[#0f3a3d] text-white'
                    : 'text-[#3c5254] hover:text-[#0f2022]'
                }`}
              >
                USD ($)
              </button>
              <button
                onClick={() => setCurrency('INR')}
                className={`min-h-[40px] px-3 py-2 rounded-full transition-colors cursor-pointer ${
                  currency === 'INR'
                    ? 'bg-[#0f3a3d] text-white'
                    : 'text-[#3c5254] hover:text-[#0f2022]'
                }`}
              >
                INR (₹)
              </button>
            </div>
          </div>
        </div>

        {/* Product Cards Grid / Flex Showcase: 2x2 layout on mobile, flex on desktop */}
        <div className="grid grid-cols-2 md:flex md:flex-wrap md:items-center md:justify-center gap-3 sm:gap-6 md:gap-8 justify-items-center">
          {filtered.map((item) => {
            if (item.itemType === 'corset') {
              return (
                <CorsetProductCard
                  key={item.id}
                  product={item}
                  currency={currency}
                  {...props}
                />
              );
            }
            return (
              <TraditionalJharokhaCard
                key={item.id}
                product={item}
                currency={currency}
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
