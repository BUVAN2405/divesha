/**
 * Pure utility functions for pricing, bundle discounts, formatting, and filtering.
 */

export interface LookItem {
  id: string;
  name: string;
  category: 'saree' | 'blouse' | 'choker' | 'jhumkas' | 'ottiyanam' | 'bangles';
  price: number;
  image: string;
}

export interface CartItem {
  id: string;
  name: string;
  category?: string;
  price: number;
  image: string;
  size?: string;
  quantity: number;
  code?: string;
}

export interface RackItem {
  id: string;
  code?: string;
  name: string;
  category: string;
  price: number;
  imageFront: string;
  imageBack: string;
  fabric: string;
  color: string;
  weave: string;
}

/**
 * Calculates bundle price with 10% discount
 */
export function calculateBundlePrice(items: LookItem[]): {
  subtotal: number;
  discount: number;
  finalPrice: number;
} {
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const discount = Math.round(subtotal * 0.1);
  const finalPrice = subtotal - discount;
  return { subtotal, discount, finalPrice };
}

/**
 * Formats a number in Indian Rupee currency (e.g., ₹24,500)
 */
export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/** @deprecated Use formatPrice instead */
export const formatINR = formatPrice;

/**
 * Calculates cart totals including free shipping threshold and 5% GST on luxury handlooms
 */
export function calculateCartSummary(items: CartItem[]): {
  totalItems: number;
  subtotal: number;
  shipping: number;
  gst: number;
  grandTotal: number;
} {
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 15000 || subtotal === 0 ? 0 : 500;
  const gst = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + shipping + gst;
  return { totalItems, subtotal, shipping, gst, grandTotal };
}

/**
 * Filter items on the rail by category filter chip
 */
export function filterRackProducts(products: RackItem[], selectedFilter: string): RackItem[] {
  if (!selectedFilter || selectedFilter === 'All pieces') {
    return products;
  }
  return products.filter((item) => item.category === selectedFilter);
}

/**
 * Formats seconds to mm:ss for video reels
 */
export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

/**
 * Converts a database Product to a storefront RackItem
 */
export function productToRackItem(p: {
  id: string;
  code?: string;
  name: string;
  category: string;
  price: number;
  thumbnail_url?: string;
  images?: string[];
  fabric?: string;
  color?: string;
  weave?: string;
}): RackItem {
  const front = p.thumbnail_url || (p.images && p.images[0]) || '';
  const back = (p.images && p.images[1]) || front;
  return {
    id: p.id,
    code: p.code || 'NL-001',
    name: p.name,
    category: (p.category as any) || 'Silk Sarees',
    price: p.price,
    imageFront: front,
    imageBack: back,
    fabric: p.fabric || 'Pure Mulberry Silk',
    color: p.color || 'Sacred Drape',
    weave: p.weave || 'Traditional Pit Loom',
  };
}

