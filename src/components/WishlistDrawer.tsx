import React from 'react';
import { X, Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { formatPrice } from '../utils/sareeUtils';

interface WishlistItem {
  id: string;
  name: string;
  price: number;
  image: string;
}

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: WishlistItem[];
  onMoveToBag: (item: WishlistItem) => void;
  onRemoveItem: (id: string) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onMoveToBag,
  onRemoveItem,
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Saved Heirlooms Wishlist"
      onClick={onClose}
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-300"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between border-l border-[#dfd6c7] animate-in slide-in-from-right duration-300"
      >
        {/* Header */}
        <div className="p-6 border-b border-[#dfd6c7] flex items-center justify-between bg-[#faf8f5]">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-[#2c1c12] fill-current" />
            <h3 className="font-display text-xl font-semibold tracking-[-0.01em] text-[#1c1917]">
              Saved Heirlooms
            </h3>
            <span className="num text-xs text-[#575049] font-medium ml-1">
              ({items.length})
            </span>
          </div>

          <button
            onClick={onClose}
            aria-label="Close wishlist drawer"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2 rounded-full hover:bg-[#f5efe6] text-[#4a433b] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="py-24 text-center space-y-3">
              <Heart className="w-12 h-12 text-[#c9bca8] mx-auto stroke-1" />
              <h4 className="text-base font-bold text-[#1c1917] uppercase tracking-[0.08em]">
                Your Wishlist is Empty
              </h4>
              <p className="text-base leading-[1.65] text-[#575049] font-normal max-w-xs mx-auto">
                Tap the heart on any corset, silk drape, or bridal piece to save it to your private vault.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-[#faf8f5] border border-[#dfd6c7]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-14 h-16 rounded-xl overflow-hidden bg-[#1c140e] shrink-0 border border-[#d6cbb8]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="min-w-0">
                    <h5 className="text-sm font-semibold text-[#1c1917] truncate">
                      {item.name}
                    </h5>
                    <span className="num text-xs font-bold text-[#2c1c12] block mt-1 whitespace-nowrap">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => onMoveToBag(item)}
                    aria-label={`Move ${item.name} to bag`}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2 rounded-full bg-[#2c1c12] hover:bg-[#165156] text-white shadow-xs transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onRemoveItem(item.id)}
                    aria-label={`Remove ${item.name} from wishlist`}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2 rounded-full text-[#575049] hover:text-[#2c1c12] transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-[#dfd6c7] bg-[#faf8f5] text-center">
            <span className="text-xs text-[#575049] font-normal block">
              Reserved in your private digital vault · Subject to atelier availability
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
