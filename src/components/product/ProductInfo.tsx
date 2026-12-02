import React from 'react';
import { Star, Heart, ShoppingBag, MessageCircle, ShieldCheck, RotateCcw, Truck, Sparkles, Check } from 'lucide-react';
import { Product } from '../../types/supabase';
import { formatPrice } from '../../utils/sareeUtils';
import { QuantityStepper } from './QuantityStepper';
import { ProductTheme, DEFAULT_PRODUCT_THEME } from '../../types/theme';
import { HeroPrice } from '../PriceDisplay';

interface ProductInfoProps {
  product: Product;
  selectedColourName: string;
  selectedSize: string;
  quantity: number;
  onQuantityChange: (qty: number) => void;
  isWishlisted: boolean;
  onToggleWishlist: () => void;
  onAddToCart: () => void;
  onWhatsAppOrder: () => void;
  isAdded: boolean;
  sizePickerNode?: React.ReactNode;
  colourSwatchesNode?: React.ReactNode;
  theme?: ProductTheme;
}

export const ProductInfo: React.FC<ProductInfoProps> = ({
  product,
  selectedColourName,
  selectedSize,
  quantity,
  onQuantityChange,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onWhatsAppOrder,
  isAdded,
  sizePickerNode,
  colourSwatchesNode,
  theme = DEFAULT_PRODUCT_THEME,
}) => {
  // Compute simulated original price for discount tag if not already set
  const originalPrice = Math.round(product.price * 1.15);
  const discountPercent = 15;

  return (
    <div className="w-full space-y-6 lg:sticky lg:top-24">
      {/* Code, Rating & Tagline */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <span
            style={{ color: theme.textMuted }}
            className="text-xs font-medium tracking-[0.04em] whitespace-nowrap"
          >
            SKU: {product.code}
          </span>

          {/* Star Rating */}
          <div
            style={{
              backgroundColor: theme.cardBg,
              borderColor: theme.cardBorder,
              color: theme.textPrimary,
            }}
            className="flex items-center gap-1 border px-3 py-1 rounded-full shadow-2xs"
          >
            <div style={{ color: theme.ratingStar }} className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <span className="num text-xs font-bold ml-1">4.9</span>
            <span style={{ color: theme.textMuted }} className="num text-xs">(128)</span>
          </div>
        </div>

        {/* Product Title with dynamic Colour Suffix */}
        <h1
          style={{ color: theme.textPrimary }}
          className="font-display text-[clamp(1.75rem,2.6vw,2.25rem)] font-medium tracking-[-0.02em] leading-[1.15] text-balance"
        >
          {product.name}{' '}
          <span
            style={{ color: theme.primaryBtnBg }}
            className="font-editorial italic font-normal text-[1.25rem] sm:text-[1.5rem]"
          >
            in {selectedColourName}
          </span>
        </h1>

        {/* Short Tagline */}
        <p
          style={{ color: theme.textSecondary }}
          className="mt-2 font-sans text-base font-normal leading-[1.65]"
        >
          {product.weave || 'Generational pit loom weave with 24K certified zari & mulberry warp.'}
        </p>
      </div>

      {/* Pricing Strip with Discount Tag */}
      <div
        style={{
          backgroundColor: theme.cardBg,
          borderColor: theme.cardBorder,
        }}
        className="p-4 rounded-2xl border shadow-xs space-y-2"
      >
        <div className="flex items-baseline gap-3 flex-wrap">
          <HeroPrice
            amount={product.price}
            style={{ color: theme.isDark ? theme.accentGold : theme.primaryBtnBg }}
            className="text-3xl font-bold"
          />
          <span
            style={{ color: theme.textMuted }}
            className="num text-sm line-through whitespace-nowrap"
          >
            {formatPrice(originalPrice)}
          </span>
          <span
            className={`num text-xs font-bold px-2 py-1 rounded-full whitespace-nowrap ${
              theme.isDark
                ? 'text-[#f0d48a] bg-[#2c2520] border border-[#c59747]/40'
                : 'text-[#5c3e21] bg-[#efe6d6]'
            }`}
          >
            {discountPercent}% OFF
          </span>
        </div>
        <span style={{ color: theme.textMuted }} className="text-xs block leading-[1.5]">
          Inclusive of 5% Handloom GST & tamper-proof insured express dispatch
        </span>

        {colourSwatchesNode && (
          <div style={{ borderColor: theme.cardBorder }} className="pt-3 mt-2 border-t">
            {colourSwatchesNode}
          </div>
        )}
      </div>

      {/* Plain Text Selection Confirmation Box */}
      <div
        style={{
          backgroundColor: theme.cardInnerBg,
          borderColor: theme.cardBorder,
          color: theme.textSecondary,
        }}
        className="p-4 rounded-2xl border text-xs space-y-1"
      >
        <div className="flex justify-between items-center gap-2">
          <span style={{ color: theme.textMuted }} className="uppercase text-xs font-semibold tracking-[0.08em]">
            Selected Configuration:
          </span>
          <span style={{ color: theme.primaryBtnBg }} className="font-semibold text-right">{selectedColourName}</span>
        </div>
        <div className="flex justify-between items-center gap-2">
          <span style={{ color: theme.textMuted }} className="uppercase text-xs font-semibold tracking-[0.08em]">
            Selected Size:
          </span>
          <span style={{ color: theme.textPrimary }} className="num font-bold text-right">Size {selectedSize} (Standard 6.2m Drape)</span>
        </div>
      </div>

      {/* Interactive Size Selection */}
      {sizePickerNode && (
        <div
          style={{
            backgroundColor: theme.cardBg,
            borderColor: theme.cardBorder,
          }}
          className="p-4 rounded-2xl border shadow-2xs"
        >
          {sizePickerNode}
        </div>
      )}

      {/* Stock Note */}
      <div
        style={{ color: theme.isDark ? theme.accentGold : '#825f1d' }}
        className="num flex items-center gap-2 text-sm font-semibold"
      >
        <Sparkles className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
        <span>Only 3 pieces left in {selectedColourName} on the current loom cycle</span>
      </div>

      {/* Quantity Stepper & Actions */}
      <div className="space-y-4 pt-1">
        <div className="flex items-center gap-3">
          <QuantityStepper quantity={quantity} onChange={onQuantityChange} theme={theme} />

          {/* Add to Cart Primary Button */}
          <button
            type="button"
            onClick={onAddToCart}
            style={{
              backgroundColor: isAdded ? '#5c3e21' : theme.primaryBtnBg,
              color: isAdded ? '#ffffff' : theme.primaryBtnText,
            }}
            className="flex-1 min-h-[48px] px-6 py-3 rounded-2xl text-sm font-semibold tracking-[0.06em] uppercase shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer transform active:scale-98"
          >
            {isAdded ? (
              <>
                <Check className={`w-4 h-4 ${theme.id === 'western' || theme.isDark ? 'text-white' : 'text-[#e5c07b]'}`} />
                <span>Added to Bag!</span>
              </>
            ) : (
              <>
                <ShoppingBag className={`w-4 h-4 ${theme.id === 'western' ? 'text-[#fcebf2]' : theme.isDark ? 'text-[#111114]' : 'text-[#e5c07b]'}`} />
                <span>Add to Cart</span>
              </>
            )}
          </button>

          {/* Wishlist Heart Button */}
          <button
            type="button"
            onClick={onToggleWishlist}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
            style={{
              backgroundColor: isWishlisted ? theme.primaryBtnBg : theme.cardBg,
              borderColor: isWishlisted ? theme.primaryBtnBg : theme.cardBorder,
              color: isWishlisted ? theme.primaryBtnText : theme.textSecondary,
            }}
            className="w-12 h-12 min-w-[48px] min-h-[48px] rounded-2xl border transition-all flex items-center justify-center cursor-pointer shrink-0 shadow-xs"
          >
            <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* 3 Trust Points directly under Add to Cart */}
        <div
          style={{
            backgroundColor: theme.cardInnerBg,
            borderColor: theme.cardBorder,
            color: theme.textSecondary,
          }}
          className="p-4 rounded-2xl border text-sm space-y-2.5 leading-[1.5]"
        >
          <div className="flex items-start gap-3">
            <Truck style={{ color: theme.primaryBtnBg }} className="w-4 h-4 shrink-0 mt-1" aria-hidden="true" />
            <span>
              <strong style={{ color: theme.textPrimary }}>Insured White-Glove Dispatch:</strong> Delivered in bespoke protective gift packaging within 3–5 business days across India.
            </span>
          </div>
          <div className="flex items-start gap-3">
            <RotateCcw style={{ color: theme.primaryBtnBg }} className="w-4 h-4 shrink-0 mt-1" aria-hidden="true" />
            <span>
              <strong style={{ color: theme.textPrimary }}>7-Day Heirloom Exchange:</strong> Complimentary door pickup if unstitched blouse piece is intact.
            </span>
          </div>
          <div className="flex items-start gap-3">
            <ShieldCheck style={{ color: theme.isDark ? '#f0d48a' : '#5c3e21' }} className="w-4 h-4 shrink-0 mt-1" aria-hidden="true" />
            <span>
              <strong style={{ color: theme.textPrimary }}>Authenticity Guarantee:</strong> Official Silk Mark India certified with testing seal.
            </span>
          </div>
        </div>

        {/* Secondary Outline WhatsApp Button (visually smaller & compact) */}
        <button
          type="button"
          onClick={onWhatsAppOrder}
          className={`w-full min-h-[40px] py-2 px-4 rounded-xl border-2 font-semibold text-xs tracking-[0.06em] uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer ${
            theme.isDark
              ? 'border-[#c59747] text-[#f0d48a] hover:bg-[#5c3e21] hover:text-white hover:border-[#5c3e21]'
              : 'border-[var(--whatsapp)] text-[var(--whatsapp)] hover:bg-[var(--whatsapp)] hover:text-white'
          }`}
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>Order on WhatsApp</span>
        </button>
      </div>
    </div>
  );
};
