import React from 'react';
import { ShoppingBag, MessageCircle, Check } from 'lucide-react';
import { ProductTheme, DEFAULT_PRODUCT_THEME } from '../../types/theme';
import { HeroPrice } from '../PriceDisplay';

interface StickyCartBarProps {
  price: number;
  selectedColourName: string;
  selectedSize: string;
  isAdded: boolean;
  onAddToCart: () => void;
  onWhatsAppOrder: () => void;
  theme?: ProductTheme;
}

export const StickyCartBar: React.FC<StickyCartBarProps> = ({
  price,
  selectedColourName,
  selectedSize,
  isAdded,
  onAddToCart,
  onWhatsAppOrder,
  theme = DEFAULT_PRODUCT_THEME,
}) => {
  return (
    <aside
      aria-label="Mobile Sticky Purchase Bar"
      style={{
        backgroundColor: theme.stickyBarBg,
        borderColor: theme.cardBorder,
      }}
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 backdrop-blur-xl border-t rounded-t-2xl sm:rounded-t-3xl px-3 min-[380px]:px-4 sm:px-6 md:px-8 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] shadow-[0_-8px_30px_rgba(0,0,0,0.15)] transition-transform animate-in slide-in-from-bottom duration-300"
    >
      <div className="w-full max-w-4xl mx-auto flex items-center justify-between gap-2 min-[380px]:gap-3 sm:gap-6">
        {/* Left: Price & Selected Configuration Specs */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-xs min-w-0">
            <span
              style={{ color: theme.textMuted }}
              className="truncate min-w-0 max-w-[104px] min-[420px]:max-w-[160px] sm:max-w-[240px] md:max-w-xs font-medium"
            >
              {selectedColourName}
            </span>
            <span className="text-[#a49183] shrink-0">·</span>
            <span
              style={{
                backgroundColor: theme.badgeBg || '#f2e8dc',
                color: theme.textPrimary,
              }}
              className="shrink-0 px-2 py-1 rounded font-bold text-xs uppercase tracking-[0.08em] whitespace-nowrap"
            >
              Size {selectedSize}
            </span>
          </div>

          <div className="flex items-baseline gap-2 sm:gap-3 mt-1">
            <HeroPrice
              amount={price}
              style={{ color: theme.isDark ? theme.accentGold : theme.primaryBtnBg }}
              className="text-base min-[380px]:text-lg sm:text-xl font-bold"
            />
            <span
              className={`hidden min-[400px]:inline text-xs font-semibold whitespace-nowrap ${
                theme.isDark ? 'text-[#e8c872]' : 'text-[#5c3e21]'
              }`}
            >
              Free Express
            </span>
          </div>
        </div>

        {/* Right: Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* WhatsApp Direct Inquire Outline Secondary Button */}
          <button
            type="button"
            onClick={onWhatsAppOrder}
            title="Order on WhatsApp"
            className={`w-11 h-11 md:w-auto md:px-4 min-w-[44px] min-h-[44px] rounded-full border-2 flex items-center justify-center md:gap-2 transition-colors cursor-pointer active:scale-95 shrink-0 ${
              theme.isDark
                ? 'border-[#c59747] text-[#f0d48a] hover:bg-[#5c3e21] hover:text-white hover:border-[#5c3e21]'
                : 'border-[var(--whatsapp)] text-[var(--whatsapp)] bg-white hover:bg-[var(--whatsapp)] hover:text-white'
            }`}
            aria-label="Order on WhatsApp"
          >
            <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span className="hidden md:inline text-xs font-semibold uppercase tracking-[0.06em] whitespace-nowrap">
              WhatsApp
            </span>
          </button>

          {/* Add to Cart Primary Button */}
          <button
            type="button"
            onClick={onAddToCart}
            style={{
              backgroundColor: isAdded ? '#5c3e21' : theme.primaryBtnBg,
              color: isAdded ? '#ffffff' : theme.primaryBtnText,
            }}
            className="min-h-[44px] px-3 min-[380px]:px-4 sm:px-6 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.08em] shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 shrink-0"
          >
            {isAdded ? (
              <>
                <Check className={`w-4 h-4 shrink-0 ${theme.id === 'western' || theme.isDark ? 'text-white' : 'text-[#e5c07b]'}`} />
                <span className="whitespace-nowrap">Added!</span>
              </>
            ) : (
              <>
                <ShoppingBag className={`w-4 h-4 shrink-0 ${theme.id === 'western' ? 'text-[#fcebf2]' : theme.isDark ? 'text-[#111114]' : 'text-[#e5c07b]'}`} />
                <span className="whitespace-nowrap">Add to Bag</span>
              </>
            )}
          </button>
        </div>
      </div>
    </aside>
  );
};
