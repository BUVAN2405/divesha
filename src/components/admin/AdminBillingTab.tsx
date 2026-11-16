import React, { useState } from 'react';
import { FileText, Sparkles, Check, Plus, Trash2, ArrowRight, RefreshCw, ShoppingBag } from 'lucide-react';
import { Product, OrderItem } from '../../types/supabase';
import { parseWhatsAppOrderText } from '../../utils/whatsappUtils';
import { createOrder } from '../../services/orderService';
import { formatINR } from '../../utils/sareeUtils';
import { HeroPrice } from '../PriceDisplay';

interface AdminBillingTabProps {
  products: Product[];
  onOrderSaved: () => void;
  onNavigateToSales: () => void;
}

export const AdminBillingTab: React.FC<AdminBillingTabProps> = ({
  products,
  onOrderSaved,
  onNavigateToSales,
}) => {
  const [rawText, setRawText] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [orderItems, setOrderItems] = useState<
    {
      productCode: string;
      productName: string;
      price: number;
      quantity: number;
      thumbnailUrl: string;
    }[]
  >([]);
  const [orderStatus, setOrderStatus] = useState<'pending' | 'paid' | 'delivered'>('pending');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccessId, setSaveSuccessId] = useState<string | null>(null);

  // Run Rule-Based Extractor
  const handleExtract = (textToParse: string) => {
    const extracted = parseWhatsAppOrderText(textToParse, products);
    setCustomerName(extracted.customerName);
    setCustomerPhone(extracted.phone);
    setCustomerAddress(extracted.address);
    setOrderItems(extracted.items);
  };

  const handlePasteChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    setRawText(text);
    if (text.trim().length > 10) {
      handleExtract(text);
    }
  };

  const handleLoadSample = () => {
    const sample = `Namaste Divesha Seelai Atelier,

I would like to order:
1. Mangala Kalyani Royal Crimson Bridal
   Code: NL-014
   Qty: 1 - ₹1,35,000

2. Zardozi Temple Cut Blouse
   Code: NL-007
   Qty: 1 - ₹14,500

My Delivery Details:
Name: Priyadarshini Ramaswamy
Phone: 9840012345
Address: 42 Poes Garden, Cathedral Road, Chennai 600086

Please share payment QR and dispatch timeline.`;

    setRawText(sample);
    handleExtract(sample);
  };

  // Line items controls
  const handleUpdateItemQty = (index: number, newQty: number) => {
    if (newQty <= 0) return;
    setOrderItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, quantity: newQty } : item))
    );
  };

  const handleUpdateItemPrice = (index: number, newPrice: number) => {
    setOrderItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, price: newPrice } : item))
    );
  };

  const handleRemoveItem = (index: number) => {
    setOrderItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleAddManualProduct = (productCode: string) => {
    const product = products.find((p) => p.code.toUpperCase() === productCode.toUpperCase());
    if (product) {
      setOrderItems((prev) => [
        ...prev,
        {
          productCode: product.code,
          productName: product.name,
          price: product.price,
          quantity: 1,
          thumbnailUrl: product.thumbnail_url || (product.images && product.images[0]) || '',
        },
      ]);
    }
  };

  const calculatedTotal = orderItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleSaveOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || orderItems.length === 0) {
      alert('Please ensure customer name, phone, and at least one product are added.');
      return;
    }

    setIsSaving(true);
    try {
      const orderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;

      const items: OrderItem[] = orderItems.map((item, idx) => ({
        id: `item-${Date.now()}-${idx}`,
        order_id: orderId,
        product_code: item.productCode,
        product_name: item.productName,
        price: item.price,
        quantity: item.quantity,
        thumbnail_url: item.thumbnailUrl,
      }));

      const saved = await createOrder({
        id: orderId,
        customer_name: customerName.trim(),
        phone: customerPhone.trim(),
        address: customerAddress.trim() || 'Counter Pickup / Pending Address',
        items,
        total: calculatedTotal,
        status: orderStatus,
      });

      setSaveSuccessId(saved.id);
      onOrderSaved();

      // Reset form
      setRawText('');
      setCustomerName('');
      setCustomerPhone('');
      setCustomerAddress('');
      setOrderItems([]);
    } catch (err: any) {
      alert(`Error saving order: ${err.message}`);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="bg-white p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-[#dce6e4] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg sm:text-xl lg:text-2xl font-semibold tracking-[-0.01em] text-[#0f2022]">
            WhatsApp Billing & Fast Invoicing
          </h3>
          <span className="text-xs text-[#4f6769] mt-1 block">
            Paste WhatsApp conversation to extract product codes, phone & address instantly without re-typing.
          </span>
        </div>

        <button
          type="button"
          onClick={handleLoadSample}
          className="min-h-[44px] text-xs font-semibold text-[#0f3a3d] bg-[#ebf1f0] hover:bg-[#dbe6e4] px-4 py-2 rounded-full border border-[#c7d8d6] flex items-center gap-2 transition-colors cursor-pointer shrink-0 w-full sm:w-auto justify-center"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#b8903e]" />
          <span>Load Sample WhatsApp Text</span>
        </button>
      </div>

      {saveSuccessId && (
        <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 animate-in fade-in">
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5 text-emerald-600 shrink-0" />
            <div>
              <h4 className="num text-xs sm:text-sm font-bold">Order #{saveSuccessId} Saved Successfully!</h4>
              <span className="text-xs text-emerald-700 block">
                Logged to orders and order_items tables. Viewable in Sales ledger.
              </span>
            </div>
          </div>
          <button
            onClick={onNavigateToSales}
            className="min-h-[36px] text-xs font-semibold uppercase tracking-[0.08em] text-emerald-900 bg-emerald-200/60 hover:bg-emerald-200 px-3 py-1 rounded-lg transition-colors cursor-pointer self-start sm:self-auto"
          >
            Go to Sales Tab →
          </button>
        </div>
      )}

      {/* 2-Column Responsive Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start">
        {/* Left: WhatsApp Paste Box (5 cols) */}
        <div className="lg:col-span-5 bg-white p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-[#dce6e4] shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold uppercase tracking-[0.08em] text-[#1e3538] flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#0f3a3d]" />
              <span>Paste WhatsApp Message</span>
            </label>
            {rawText && (
              <button
                type="button"
                onClick={() => {
                  setRawText('');
                  handleExtract('');
                }}
                className="min-h-[32px] text-xs text-[#587274] hover:text-[#0f3a3d] cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          <textarea
            rows={5}
            placeholder={`Paste the customer's WhatsApp message here...\n\nExample:\n"Hi I want piece NL-014.\nMy name is Priyadarshini\nPhone: 9840012345\nAddress: 42 Poes Garden Chennai"`}
            value={rawText}
            onChange={handlePasteChange}
            className="w-full p-3 rounded-xl border border-[#c7d8d6] text-xs font-sans text-[#0f2022] focus:outline-none focus:border-[#0f3a3d] bg-[#f4f7f7] leading-relaxed resize-none"
          />

          <div className="flex items-center justify-between pt-1 gap-2">
            <span className="text-xs text-[#587274] line-clamp-1 sm:line-clamp-none">
              Auto-detects code (e.g. NL-014), phone, and address.
            </span>
            <button
              type="button"
              onClick={() => handleExtract(rawText)}
              className="min-h-[40px] px-3 py-2 rounded-lg bg-[#0f3a3d] text-white text-xs font-semibold hover:bg-[#165156] flex items-center gap-1 cursor-pointer shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Extract</span>
            </button>
          </div>
        </div>

        {/* Right: Extracted & Editable Billing Form (7 cols) */}
        <div className="lg:col-span-7 bg-white p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-[#dce6e4] shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#e5eceb] pb-3">
            <h4 className="font-display text-lg font-semibold tracking-[-0.01em] text-[#0f2022]">
              Order Verification Form
            </h4>
            <span className="text-xs text-[#587274]">
              All fields are editable
            </span>
          </div>

          <form onSubmit={handleSaveOrder} className="space-y-4">
            {/* Customer Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#2d484a] mb-1">
                  Customer Name *
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Priyadarshini Ramaswamy"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#c7d8d6] text-xs text-[#0f2022] focus:outline-none focus:border-[#0f3a3d]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#2d484a] mb-1">
                  10-Digit Phone *
                </label>
                <input
                  required
                  type="tel"
                  placeholder="e.g. 9840012345"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="num w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#c7d8d6] text-xs font-mono font-bold text-[#0f3a3d] tracking-[0.02em] focus:outline-none focus:border-[#0f3a3d]"
                />
              </div>
            </div>

            {/* Address */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#2d484a] mb-1">
                Delivery Address *
              </label>
              <textarea
                rows={2}
                placeholder="Door/Flat No., Street, City, State, Pincode"
                value={customerAddress}
                onChange={(e) => setCustomerAddress(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#c7d8d6] text-xs text-[#0f2022] focus:outline-none focus:border-[#0f3a3d] resize-none"
              />
            </div>

            {/* Line Items */}
            <div className="space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <label className="num text-xs font-semibold uppercase tracking-[0.08em] text-[#2d484a]">
                  Products Ordered ({orderItems.length} items)
                </label>

                {/* Quick Add Product Dropdown */}
                <select
                  onChange={(e) => {
                    if (e.target.value) {
                      handleAddManualProduct(e.target.value);
                      e.target.value = '';
                    }
                  }}
                  defaultValue=""
                  className="num min-h-[40px] text-xs border border-[#c7d8d6] rounded-lg px-2 py-1 bg-[#f4f7f7] text-[#2d484a] w-full sm:w-auto"
                >
                  <option value="" disabled>+ Add Piece by Code...</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.code}>
                      {p.code} - {p.name} ({formatINR(p.price)})
                    </option>
                  ))}
                </select>
              </div>

              {orderItems.length === 0 ? (
                <div className="p-4 sm:p-6 text-center border-2 border-dashed border-[#c7d8d6] rounded-xl text-xs text-[#587274]">
                  No products detected yet. Paste WhatsApp text on the left or select an item from the dropdown above.
                </div>
              ) : (
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {orderItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-[#f4f7f7] border border-[#dce6e4] flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3 text-xs"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        {item.thumbnailUrl && (
                          <img
                            src={item.thumbnailUrl}
                            alt={item.productName}
                            className="w-9 h-11 sm:w-10 sm:h-12 rounded-lg object-cover object-top border border-[#c7d8d6] shrink-0"
                          />
                        )}
                        <div className="min-w-0">
                          <span className="font-mono text-xs font-bold text-[#0f3a3d] tracking-[0.02em] mr-2 whitespace-nowrap">
                            {item.productCode}
                          </span>
                          <span className="font-semibold text-[#0f2022] truncate block text-xs">
                            {item.productName}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-3 shrink-0 pt-2 sm:pt-0 border-t border-[#e5eceb] sm:border-0">
                        <div className="flex items-center gap-1">
                          <span className="text-xs text-[#4f6769]">Qty:</span>
                          <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) => handleUpdateItemQty(idx, parseInt(e.target.value) || 1)}
                            className="num w-12 px-1 py-1 rounded border border-[#c7d8d6] text-center font-bold text-xs"
                          />
                        </div>

                        <div className="flex items-center gap-1">
                          <span className="text-xs text-[#4f6769]">₹</span>
                          <input
                            type="number"
                            value={item.price}
                            onChange={(e) => handleUpdateItemPrice(idx, parseInt(e.target.value) || 0)}
                            className="num w-20 px-2 py-1 rounded border border-[#c7d8d6] text-right font-bold text-xs"
                          />
                        </div>

                        <button
                          type="button"
                          onClick={() => handleRemoveItem(idx)}
                          className="min-w-[40px] min-h-[40px] flex items-center justify-center p-2 text-[#6a8385] hover:text-rose-700 cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Total & Status */}
            <div className="border-t border-[#e5eceb] flex items-center justify-between gap-3 bg-[#f4f7f7] p-3 rounded-xl">
              <div className="flex items-center gap-2">
                <label className="text-xs font-semibold uppercase tracking-[0.08em] text-[#2d484a]">
                  Status:
                </label>
                <select
                  value={orderStatus}
                  onChange={(e) => setOrderStatus(e.target.value as any)}
                  className="min-h-[36px] px-2 py-1 rounded-lg border border-[#c7d8d6] text-xs font-semibold bg-white"
                >
                  <option value="pending">Pending</option>
                  <option value="paid">Paid</option>
                  <option value="delivered">Delivered</option>
                </select>
              </div>

              <div className="text-right">
                <span className="text-xs text-[#587274] block mb-1">Order Grand Total</span>
                <HeroPrice
                  amount={calculatedTotal}
                  className="text-lg sm:text-xl font-bold text-[#0f3a3d]"
                />
              </div>
            </div>

            {/* Save Button */}
            <button
              type="submit"
              disabled={isSaving || orderItems.length === 0}
              className="w-full min-h-[44px] py-3 px-4 rounded-full bg-[#0f3a3d] hover:bg-[#165156] text-white text-xs font-semibold uppercase tracking-[0.1em] shadow-md shadow-[#0f3a3d]/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isSaving ? (
                <span>Writing to Database...</span>
              ) : (
                <>
                  <Check className="w-4 h-4 text-[#c59e4d]" />
                  <span>Save Order to Database</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
