import { CartItem } from './sareeUtils';
import { Product } from '../types/supabase';

export interface ExtractedOrderData {
  customerName: string;
  phone: string;
  address: string;
  items: {
    productCode: string;
    productName: string;
    price: number;
    quantity: number;
    thumbnailUrl: string;
  }[];
  total: number;
  rawText: string;
}

/**
 * Returns the client's WhatsApp business number from env or fallback
 */
export function getWhatsAppBusinessNumber(): string {
  const envNumber = (import.meta.env.VITE_WHATSAPP_NUMBER as string) || '';
  const storedNumber = typeof window !== 'undefined' ? localStorage.getItem('NOOLAM_WHATSAPP_NUMBER') || '' : '';
  // Default to demo showroom concierge number if not yet configured
  const raw = envNumber || storedNumber || '919840012345';
  // Strip non-digits
  return raw.replace(/[^0-9]/g, '');
}

export function saveWhatsAppBusinessNumber(phone: string): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('NOOLAM_WHATSAPP_NUMBER', phone.trim());
  }
}

/**
 * Builds the wa.me URL for Cart Checkout with item names, codes, prices and links
 */
export function buildWhatsAppCartCheckoutUrl(
  items: CartItem[],
  customerDetails?: { name?: string; phone?: string; address?: string }
): string {
  const phone = getWhatsAppBusinessNumber();
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://noolam.com';

  let message = `Namaste Divesha Seelai Atelier,\n\nI would like to place an order for the following handcrafted drapes:\n\n`;

  let subtotal = 0;
  items.forEach((item, idx) => {
    const code = item.code || `NL-${String(idx + 1).padStart(3, '0')}`;
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;
    const productLink = `${origin}/product/${code}`;

    message += `${idx + 1}. *${item.name}*\n`;
    message += `   • Code: ${code}\n`;
    message += `   • Price: ₹${item.price.toLocaleString('en-IN')} (Qty: ${item.quantity})\n`;
    message += `   • Product Link: ${productLink}\n\n`;
  });

  const gst = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + gst;

  message += `*Grand Total (incl. 5% Handloom GST): ₹${grandTotal.toLocaleString('en-IN')}*\n\n`;

  if (customerDetails?.name || customerDetails?.phone || customerDetails?.address) {
    message += `*My Delivery Details:*\n`;
    if (customerDetails.name) message += `Name: ${customerDetails.name}\n`;
    if (customerDetails.phone) message += `Phone: ${customerDetails.phone}\n`;
    if (customerDetails.address) message += `Address: ${customerDetails.address}\n`;
  } else {
    message += `*My Delivery Details:*\nName: \nPhone: \nAddress: \n`;
  }

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a direct single product WhatsApp link
 */
export function buildWhatsAppSingleProductUrl(product: Product): string {
  const phone = getWhatsAppBusinessNumber();
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://noolam.com';
  const productLink = `${origin}/product/${product.code}`;

  const message = `Namaste Divesha Seelai Atelier,\n\nI am interested in ordering this handloom silk:\n\n*${product.name}*\n• Code: ${product.code}\n• Fabric: ${product.fabric}\n• Price: ₹${product.price.toLocaleString('en-IN')}\n• Link: ${productLink}\n\nPlease let me know if this piece is ready for dispatch.\n\nMy Details:\nName:\nPhone:\nAddress:`;

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

/**
 * Rule-Based Parser (No Paid AI)
 * Matches product codes (e.g., NL-014), 10-digit phone number, name, and address.
 */
export function parseWhatsAppOrderText(
  rawText: string,
  availableProducts: Product[]
): ExtractedOrderData {
  if (!rawText || !rawText.trim()) {
    return {
      customerName: '',
      phone: '',
      address: '',
      items: [],
      total: 0,
      rawText: '',
    };
  }

  const lines = rawText.split('\n').map((l) => l.trim()).filter(Boolean);

  let customerName = '';
  let phone = '';
  let addressLines: string[] = [];
  const foundItems: {
    productCode: string;
    productName: string;
    price: number;
    quantity: number;
    thumbnailUrl: string;
  }[] = [];

  // 1. Extract 10-digit Indian Phone number
  // Looks for +91 9840012345 or 98400 12345 or 10 contiguous digits starting with 6, 7, 8, or 9
  const phoneMatch = rawText.match(/(?:\+91[\s\-]?)?([6-9]\d{4}[\s\-]?\d{5})\b/) ||
                     rawText.match(/\b([6-9]\d{9})\b/);
  if (phoneMatch) {
    phone = phoneMatch[1].replace(/[\s\-]/g, '');
  }

  // 2. Extract Product Codes (e.g., NL-014, NL-001, NL014, NL 014)
  const codeRegex = /\b(NL[\s\-]?\d{1,4})\b/gi;
  const matchedCodes = new Set<string>();
  let match: RegExpExecArray | null;

  while ((match = codeRegex.exec(rawText)) !== null) {
    const rawCode = match[1].replace(/[\s]/g, '-').toUpperCase();
    // Normalize e.g. NL014 to NL-014
    const normalized = rawCode.includes('-')
      ? rawCode
      : rawCode.replace(/NL/i, 'NL-');
    matchedCodes.add(normalized);
  }

  // For each detected product code, find matching product in database
  matchedCodes.forEach((code) => {
    // Look for exact match or padded match e.g. NL-14 -> NL-014
    const numPart = code.replace(/[^0-9]/g, '');
    const product = availableProducts.find((p) => {
      const pNum = p.code.replace(/[^0-9]/g, '');
      return p.code.toUpperCase() === code || (numPart && pNum && parseInt(numPart) === parseInt(pNum));
    });

    if (product) {
      // Check if quantity is mentioned near this code
      let qty = 1;
      const qtyRegex = new RegExp(`${code}[^\\n]*?(?:qty|quantity|x|count)[:\\s]*(\\d+)`, 'i');
      const qtyMatch = rawText.match(qtyRegex);
      if (qtyMatch && parseInt(qtyMatch[1]) > 0) {
        qty = parseInt(qtyMatch[1]);
      }

      foundItems.push({
        productCode: product.code,
        productName: product.name,
        price: product.price,
        quantity: qty,
        thumbnailUrl: product.thumbnail_url || (product.images && product.images[0]) || '',
      });
    }
  });

  // If no codes matched by NL-xxx regex, search for product names in text
  if (foundItems.length === 0) {
    availableProducts.forEach((product) => {
      if (rawText.toLowerCase().includes(product.name.toLowerCase())) {
        foundItems.push({
          productCode: product.code,
          productName: product.name,
          price: product.price,
          quantity: 1,
          thumbnailUrl: product.thumbnail_url || (product.images && product.images[0]) || '',
        });
      }
    });
  }

  // 3. Extract Customer Name
  const nameLine = lines.find((l) => /^(?:name|customer name|recipient)[:\-]\s*(.+)$/i.test(l));
  if (nameLine) {
    const m = nameLine.match(/^(?:name|customer name|recipient)[:\-]\s*(.+)$/i);
    if (m) customerName = m[1].replace(/[*_~]/g, '').trim();
  }

  // 4. Extract Address
  let capturingAddress = false;
  for (const line of lines) {
    const clean = line.replace(/[*_~]/g, '').trim();

    if (/^(?:address|delivery address|ship to|destination)[:\-]\s*(.*)$/i.test(clean)) {
      capturingAddress = true;
      const inline = clean.replace(/^(?:address|delivery address|ship to|destination)[:\-]\s*/i, '').trim();
      if (inline) addressLines.push(inline);
      continue;
    }

    if (capturingAddress) {
      // Stop if line looks like phone, total, or payment
      if (/^(?:phone|mobile|total|grand total|payment|status|items?)[:\-]/i.test(clean)) {
        capturingAddress = false;
      } else if (clean.length > 0 && !clean.includes('http')) {
        addressLines.push(clean);
      }
    }
  }

  // If name not found by keyword, inspect header lines (e.g. "I am Priya from Chennai")
  if (!customerName) {
    for (const line of lines) {
      const clean = line.replace(/[*_~#]/g, '').trim();
      // Skip greetings, links, codes, and phone lines
      if (/^(?:namaste|hello|hi|dear|i want|i would|please|order|link)/i.test(clean)) continue;
      if (clean.includes('http') || clean.includes(phone) || /NL-\d+/i.test(clean)) continue;
      if (clean.length > 2 && clean.length < 40 && !clean.includes('₹') && !clean.includes('GST')) {
        customerName = clean;
        break;
      }
    }
  }

  // If address lines were not captured by keyword, check remaining lines that look like address
  if (addressLines.length === 0) {
    for (const line of lines) {
      const clean = line.replace(/[*_~#]/g, '').trim();
      if (clean === customerName) continue;
      if (clean.includes(phone) || clean.includes('http') || /NL-\d+/i.test(clean)) continue;
      if (/^(?:namaste|hello|hi|total|grand|price|qty|order)/i.test(clean)) continue;
      // Address usually has pin code or city or comma or road/street/nagar
      if (/\b(?:road|street|nagar|colony|layout|lane|flat|apt|door|chennai|bangalore|hyderabad|mumbai|delhi|\d{6})\b/i.test(clean)) {
        addressLines.push(clean);
      }
    }
  }

  const calculatedTotal = foundItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return {
    customerName: customerName || '',
    phone: phone || '',
    address: addressLines.join(', ') || '',
    items: foundItems,
    total: calculatedTotal,
    rawText,
  };
}
