import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, MessageCircle, Copy, Check, ExternalLink } from 'lucide-react';
import { CartItem, calculateCartSummary, formatPrice } from '../utils/sareeUtils';
import { buildWhatsAppCartCheckoutUrl, getWhatsAppBusinessNumber } from '../utils/whatsappUtils';
import { HeroPrice } from './PriceDisplay';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onNavigateToProduct?: (code: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onNavigateToProduct,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const { totalItems, subtotal, shipping, gst, grandTotal } = calculateCartSummary(items);
  const businessNumber = getWhatsAppBusinessNumber();

  const handleWhatsAppCheckout = () => {
    const url = buildWhatsAppCartCheckoutUrl(items, {
      name: customerName,
      phone: customerPhone,
      address: customerAddress,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyOrderText = () => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://noolam.com';
    let text = `Namaste Divesha Seelai Atelier,\n\nI would like to order the following drapes:\n\n`;
    items.forEach((item, idx) => {
      const code = item.code || `NL-${String(idx + 1).padStart(3, '0')}`;
      text += `${idx + 1}. ${item.name} - ${formatPrice(item.price)} x ${item.quantity}\n   ${origin}/product/${code}\n`;
    });
    text += `\nGrand Total: ${formatPrice(grandTotal)}\n`;
    if (customerName) text += `Name: ${customerName}\n`;
    if (customerPhone) text += `Phone: ${customerPhone}\n`;
    if (customerAddress) text += `Address: ${customerAddress}\n`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={onClose}
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-300"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between border-l border-[#dfd6c7] animate-in slide-in-from-right duration-300"
      >
        {/* Drawer Header */}
        <div className="p-4 sm:p-6 border-b border-[#dfd6c7] flex items-center justify-between bg-[#faf8f5]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#2c1c12]/10 flex items-center justify-center text-[#2c1c12] shrink-0">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold tracking-[-0.01em] text-[#1c1917]">
                Shopping Bag
              </h3>
              <span className="num font-sans text-xs text-[#575049] block">
                {totalItems} {totalItems === 1 ? 'heirloom piece' : 'heirloom pieces'} · WhatsApp Checkout
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close bag drawer"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2 rounded-full hover:bg-[#f5efe6] text-[#4a433b] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {items.length === 0 ? (
            <div className="py-24 text-center space-y-3">
              <ShoppingBag className="w-14 h-14 text-[#c9bca8] mx-auto stroke-1" />
              <h4 className="text-base font-bold text-[#1c1917] uppercase tracking-[0.08em]">
                Your Bag is Empty
              </h4>
              <p className="text-base leading-[1.65] text-[#575049] font-normal max-w-xs mx-auto">
                Explore our atelier silhouettes, try curated ensembles, or pick an heirloom silk on the rail.
              </p>
            </div>
          ) : (
            <>
              {/* Items List */}
              <div className="space-y-3">
                {items.map((item, idx) => {
                  const code = item.code || `NL-${String(idx + 1).padStart(3, '0')}`;
                  return (
                    <div
                      key={item.id}
                      className="p-3 sm:p-4 rounded-2xl bg-[#faf8f5] border border-[#dfd6c7] transition-all hover:border-[#c9bca8]"
                    >
                      <div className="flex items-start gap-3">
                        {/* Thumbnail */}
                        <div
                          onClick={() => {
                            if (onNavigateToProduct) {
                              onNavigateToProduct(code);
                              onClose();
                            }
                          }}
                          className="w-16 h-20 rounded-xl overflow-hidden bg-[#1c140e] shrink-0 border border-[#d6cbb8] relative group cursor-pointer"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform"
                            referrerPolicy="no-referrer"
                          />
                          <span className="absolute bottom-1 right-1 p-1 bg-black/60 rounded text-white opacity-0 group-hover:opacity-100 transition-opacity">
                            <ExternalLink className="w-3 h-3" />
                          </span>
                        </div>

                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            {item.category && (
                              <span className="text-xs font-semibold text-[#2c1c12] whitespace-nowrap">
                                {item.category}
                              </span>
                            )}
                            {item.size && (
                              <span className="num text-xs text-[#575049] whitespace-nowrap">
                                Size: {item.size}
                              </span>
                            )}
                          </div>

                          <h5
                            onClick={() => {
                              if (onNavigateToProduct) {
                                onNavigateToProduct(code);
                                onClose();
                              }
                            }}
                            className="text-sm font-semibold text-[#1c1917] truncate cursor-pointer hover:text-[#2c1c12]"
                            title={item.name}
                          >
                            {item.name}
                          </h5>

                          <div className="mt-1 flex items-baseline gap-2 flex-wrap">
                            <span className="num text-xs font-bold text-[#2c1c12] whitespace-nowrap">
                              {formatPrice(item.price)}
                            </span>
                            <span className="num text-xs text-[#575049] whitespace-nowrap">
                              Total: {formatPrice(item.price * item.quantity)}
                            </span>
                          </div>
                        </div>

                        {/* Steppers & Remove */}
                        <div className="flex flex-col items-end gap-2 shrink-0">
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2 rounded-lg text-[#575049] hover:text-[#2c1c12] hover:bg-[#f5efe6] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>

                          <div className="flex items-center gap-1 bg-white rounded-lg border border-[#d6cbb8] p-1 shadow-xs">
                            <button
                              onClick={() => onUpdateQuantity(item.id, -1)}
                              aria-label="Decrease quantity"
                              className="min-w-[32px] min-h-[32px] flex items-center justify-center text-[#4a433b] hover:text-[#2c1c12] p-1 cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="num text-xs font-bold min-w-[20px] text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, 1)}
                              aria-label="Increase quantity"
                              className="min-w-[32px] min-h-[32px] flex items-center justify-center text-[#4a433b] hover:text-[#2c1c12] p-1 cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Optional Customer Delivery Details Accordion */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddressForm(!showAddressForm)}
                  className="w-full min-h-[44px] py-2 px-3 rounded-xl bg-[#f5efe6] border border-[#dfd6c7] text-left text-xs font-semibold text-[#2c1c12] flex items-center justify-between gap-2 hover:bg-[#efe6d6] transition-colors cursor-pointer"
                >
                  <span>
                    {showAddressForm ? '− Hide Delivery Details' : '+ Add Name & Address for WhatsApp Invoice'}
                  </span>
                  <span className="text-xs text-[#575049] font-normal shrink-0">Optional</span>
                </button>

                {showAddressForm && (
                  <div className="mt-3 p-4 rounded-xl bg-[#faf8f5] border border-[#dfd6c7] space-y-3 animate-in fade-in duration-200">
                    <div>
                      <label className="block text-xs uppercase tracking-[0.08em] font-bold text-[#4a433b] mb-1">
                        Your Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Priyadarshini Ramaswamy"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#d6cbb8] text-sm text-[#1c1917] focus:outline-none focus:border-[#2c1c12] bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.08em] font-bold text-[#4a433b] mb-1">
                        Phone Number (10 digits)
                      </label>
                      <input
                        type="tel"
                        placeholder="e.g. 9840012345"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="num w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#d6cbb8] text-sm text-[#1c1917] focus:outline-none focus:border-[#2c1c12] bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.08em] font-bold text-[#4a433b] mb-1">
                        Delivery Address
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Door / Flat No., Street, City, Pincode"
                        value={customerAddress}
                        onChange={(e) => setCustomerAddress(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-[#d6cbb8] text-sm text-[#1c1917] focus:outline-none focus:border-[#2c1c12] bg-white resize-none"
                      />
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Drawer Footer with Calculations & WhatsApp Checkout Button */}
        {items.length > 0 && (
          <div className="p-4 sm:p-6 border-t border-[#dfd6c7] bg-[#faf8f5] space-y-3">
            <div className="space-y-2 text-xs text-[#575049]">
              <div className="flex justify-between gap-2">
                <span className="num">Subtotal ({totalItems} items):</span>
                <span className="num font-semibold whitespace-nowrap">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="num">Handloom GST (5%):</span>
                <span className="num font-semibold whitespace-nowrap">{formatPrice(gst)}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span>Insured White-Glove Shipping:</span>
                <span className="num font-semibold text-[#5c3e21] whitespace-nowrap">
                  {shipping === 0 ? 'Complimentary' : formatPrice(shipping)}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-[#dfd6c7] flex items-baseline justify-between gap-2">
              <div>
                <span className="font-sans text-xs uppercase tracking-[0.08em] text-[#575049] font-semibold block mb-1">
                  Grand Total
                </span>
                <HeroPrice
                  amount={grandTotal}
                  className="text-2xl font-bold text-[#2c1c12]"
                />
              </div>

              <div className="text-right">
                <span className="num text-xs text-[#575049] block tracking-[0.02em] whitespace-nowrap">
                  Concierge: +{businessNumber.slice(0, 2)} {businessNumber.slice(2)}
                </span>
              </div>
            </div>

            {/* Feature 2: WhatsApp Checkout Button */}
            <div className="space-y-2 pt-1">
              <button
                onClick={handleWhatsAppCheckout}
                className="w-full min-h-[48px] py-3 px-6 rounded-full bg-[#5c3e21] hover:bg-[#442c16] text-white font-bold text-xs sm:text-sm tracking-[0.08em] uppercase shadow-lg shadow-[#5c3e21]/25 transition-all flex items-center justify-center gap-2 transform active:scale-98 cursor-pointer"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>Checkout via WhatsApp</span>
                <ArrowRight className="w-4 h-4 text-[#e5c07b]" />
              </button>

              <div className="flex items-center justify-between text-xs text-[#575049] px-1">
                <span className="truncate">
                  Previews product photos & codes automatically
                </span>
                <button
                  type="button"
                  onClick={handleCopyOrderText}
                  className="min-h-[32px] inline-flex items-center gap-1 hover:text-[#2c1c12] transition-colors shrink-0 ml-2 font-medium cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#825f1d]" />
                      <span className="text-[#5c3e21]">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Text</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
