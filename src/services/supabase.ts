import { createClient, SupabaseClient, User } from '@supabase/supabase-js';
import { Product, Order, OrderItem } from '../types/supabase';

// Initial seed products matching the NOOLAM catalog with codes NL-001 through NL-014
export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-nl-001',
    code: 'NL-001',
    name: 'Heritage Anarkali Corset Blouse',
    category: 'Couture Corsets',
    price: 6499,
    fabric: 'Pure Mulberry Silk with Zari Brocade',
    color: 'Sandstone Gold & Antique Crimson',
    weave: 'Hand-Boned Silk Corsetry with Zari Insets',
    description: 'Signature boned corset blouse with royal arch neckline, gold thread zardozi vines, and tailored couture fit.',
    thumbnail_url: '/assets/aistudio/image_df34028b.png',
    images: [
      '/assets/aistudio/image_df34028b.png',
      '/assets/images/saree_bridal_crimson_1794303954929.jpg',
    ],
    in_stock: true,
    created_at: new Date(Date.now() - 86400000 * 12).toISOString(),
  },
  {
    id: 'prod-nl-002',
    code: 'NL-002',
    name: 'Mayilkann Peacock Jacquard',
    category: 'Silk Sarees',
    price: 84500,
    fabric: 'Double Warp Heavy Silk',
    color: 'Peacock Blue & Emerald',
    weave: 'Mayil Eye Motif Jacquard',
    description: 'Nilambari cyan with iridescent peacock feather eye jacquard borders, woven on heritage pit looms in Kanchipuram.',
    thumbnail_url: '/assets/images/saree_peacock_blue_1794303956748.jpg',
    images: ['/assets/images/saree_peacock_blue_1794303956748.jpg'],
    in_stock: true,
    created_at: new Date(Date.now() - 86400000 * 10).toISOString(),
  },
  {
    id: 'prod-nl-003',
    code: 'NL-003',
    name: 'Aanai Ivory Elephant Brocade',
    category: 'Silk Sarees',
    price: 92000,
    fabric: 'Organza Pure Silk Blend',
    color: 'Alabaster Ivory & Champagne Zari',
    weave: 'Brocade Elephant Medallions',
    description: 'Ceremonial Aanai elephant medallions marching along sacred temple steps, accented in fine unadulterated gold thread.',
    thumbnail_url: '/assets/images/saree_ivory_gold_1794303957282.jpg',
    images: ['/assets/images/saree_ivory_gold_1794303957282.jpg'],
    in_stock: true,
    created_at: new Date(Date.now() - 86400000 * 8).toISOString(),
  },
  {
    id: 'prod-nl-004',
    code: 'NL-004',
    name: 'Manga Butta Rani Crimson',
    category: 'Silk Sarees',
    price: 65000,
    fabric: 'Mulberry Silk 3-Ply',
    color: 'Deep Rani Pink & Antique Gold',
    weave: 'Paisley Butta Handloom Weave',
    description: 'Generational paisley manga buttas interspersed with pure zari jaal over rich vermilion crimson silk.',
    thumbnail_url: '/assets/images/saree_bridal_crimson_1794303954929.jpg',
    images: ['/assets/images/saree_bridal_crimson_1794303954929.jpg'],
    in_stock: true,
    created_at: new Date(Date.now() - 86400000 * 6).toISOString(),
  },
  {
    id: 'prod-nl-005',
    code: 'NL-005',
    name: 'Thanjavur Dhavani Ensemble',
    category: 'Half Sarees',
    price: 48000,
    fabric: 'Raw Silk & Chanderi Tissue',
    color: 'Mustard Gold & Ruby Dhavani',
    weave: 'Pleated Skirt & Embroidered Pallu',
    description: 'South Indian heirloom half-saree with pleated mustard skirt and contrasting ruby dhavani dupatta.',
    thumbnail_url: '/assets/images/saree_bridal_crimson_1794303954929.jpg',
    images: [
      '/assets/images/saree_bridal_crimson_1794303954929.jpg',
      '/assets/images/saree_handloom_pallu_1794303957990.jpg',
    ],
    in_stock: true,
    created_at: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
  {
    id: 'prod-nl-006',
    code: 'NL-006',
    name: 'Chola Pavada Half Saree',
    category: 'Half Sarees',
    price: 52000,
    fabric: 'Pure Kanchipuram Silk',
    color: 'Parrot Green & Royal Magenta',
    weave: 'Temple Border Pavada Set',
    description: 'Vibrant contrast silk pavada set inspired by Chola dynasty temple fresco hues.',
    thumbnail_url: '/assets/images/saree_peacock_blue_1794303956748.jpg',
    images: ['/assets/images/saree_peacock_blue_1794303956748.jpg'],
    in_stock: true,
    created_at: new Date(Date.now() - 86400000 * 4).toISOString(),
  },
  {
    id: 'prod-nl-007',
    code: 'NL-007',
    name: 'Royal Brocade Sweetheart Corset',
    category: 'Couture Corsets',
    price: 7800,
    fabric: 'Heavy Handloom Brocade Silk',
    color: 'Crimson Vermilion & Gold',
    weave: 'Boned Sweetheart Corset with Gold Piping',
    description: 'Bespoke hand-boned corset with sweetheart neck cut, genuine 24K zardozi floral vines, and eyelet lace-up back.',
    thumbnail_url: '/assets/images/corset_lehenga_fusion_1794505294083.jpg',
    images: [
      '/assets/images/corset_lehenga_fusion_1794505294083.jpg',
      '/assets/images/corset_lehenga_gold_1794505833160.jpg',
    ],
    in_stock: true,
    created_at: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
  {
    id: 'prod-nl-008',
    code: 'NL-008',
    name: 'Sculpted Raw Silk Bridal Bustier',
    category: 'Couture Corsets',
    price: 11500,
    fabric: 'Shot Raw Silk',
    color: 'Peacock Green & Gold',
    weave: 'Aari & Needlework Sculpted Bustier',
    description: 'Handcrafted bridal bustier corset with emerald cutwork, internal flexible boning, and golden pearl tassel tie-backs.',
    thumbnail_url: '/assets/images/corset_dhoti_cape_1794505295608.jpg',
    images: [
      '/assets/images/corset_dhoti_cape_1794505295608.jpg',
      '/assets/images/corset_saree_modern_1794505833351.jpg',
    ],
    in_stock: true,
    created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: 'prod-nl-009',
    code: 'NL-009',
    name: '24K Swarnachari Gold Saree',
    category: 'Zari & Brocade',
    price: 125000,
    fabric: 'Pure Heirloom Silk',
    color: 'Pure Gold Tissue & Champagne',
    weave: 'All-Over 24-Karat Brocade Pallu',
    description: 'Solid unsevered gold zari swarnachari weave with pure silver-gilt filament aged with an antique luster.',
    thumbnail_url: '/assets/images/saree_ivory_gold_1794303957282.jpg',
    images: [
      '/assets/images/saree_ivory_gold_1794303957282.jpg',
      '/assets/images/saree_handloom_pallu_1794303957990.jpg',
    ],
    in_stock: true,
    created_at: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
  {
    id: 'prod-nl-010',
    code: 'NL-010',
    name: 'Kundan Embroidered Silk Corset',
    category: 'Couture Corsets',
    price: 9200,
    fabric: 'Raw Silk with Semi-Precious Kundan & Zari',
    color: 'Ivory Champagne & Antique Gold',
    weave: 'Hand-Embellished Boned Couture Corset',
    description: 'Hand-embellished semi-precious Kundan stones set across structured mulberry silk boning with adjustable lace-up back.',
    thumbnail_url: '/assets/images/corset_saree_modern_1794505833351.jpg',
    images: [
      '/assets/images/corset_saree_modern_1794505833351.jpg',
      '/assets/images/corset_saree_styling_1794505293446.jpg',
    ],
    in_stock: true,
    created_at: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
  {
    id: 'prod-nl-011',
    code: 'NL-011',
    name: 'Sculpted Corset & Pre-Draped Silk',
    category: 'Indo-Western Corsets',
    price: 14200,
    fabric: 'Architectural Satin & Handwoven Silk',
    color: 'Espresso Slate & Champagne',
    weave: 'Tailored Asymmetric Western Corset',
    description: 'Modern runway Indo-Western structured corset designed for sharp evening tailoring, blazers, and fluid pre-draped silhouettes.',
    thumbnail_url: '/assets/images/corset_trouser_blazer_1794505295649.jpg',
    images: [
      '/assets/images/corset_trouser_blazer_1794505295649.jpg',
      '/assets/images/corset_shirt_layering_1794505296842.jpg',
    ],
    in_stock: true,
    created_at: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
  {
    id: 'prod-nl-012',
    code: 'NL-012',
    name: 'Asymmetric Velvet Evening Corset',
    category: 'Indo-Western Corsets',
    price: 8400,
    fabric: 'Plush Micro-Velvet & Satin Lining',
    color: 'Midnight Noir & Warm Brass',
    weave: 'Contoured Steel-Boned Evening Bustier',
    description: 'Contemporary structured velvet bustier featuring an asymmetric neckline, internal flexible boning, and sculpted waist definition.',
    thumbnail_url: '/assets/images/corset_jeans_chic_1794505832516.jpg',
    images: [
      '/assets/images/corset_jeans_chic_1794505832516.jpg',
      '/assets/images/corset_jeans_casual_1794505830068.jpg',
    ],
    in_stock: true,
    created_at: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
  {
    id: 'prod-nl-014',
    code: 'NL-014',
    name: 'Mangala Kalyani Royal Crimson Bridal',
    category: 'Bridal',
    price: 135000,
    fabric: 'Triple-ply Kanchipuram Raw Silk',
    color: 'Royal Muhurtham Crimson',
    weave: 'Grand Gaja-Mayil 48-inch Pallu',
    description: 'Heavy 48-inch grand pallu featuring Gaja-Mayil motifs woven with pure certified 24-karat gold wire for the sacred bridal walk.',
    thumbnail_url: '/assets/images/saree_bridal_crimson_1794303954929.jpg',
    images: [
      '/assets/images/saree_bridal_crimson_1794303954929.jpg',
      '/assets/images/saree_handloom_pallu_1794303957990.jpg',
    ],
    in_stock: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'prod-nl-015',
    code: 'NL-015',
    name: 'Nilambari Peacock Heritage Korvai',
    category: 'Bridal',
    price: 118000,
    fabric: 'Double-warp Kanchi Mulberry Silk',
    color: 'Peacock Blue & Emerald Zari',
    weave: 'Intricate Temple Spire Gopuram Korvai',
    description: 'Intricate temple spire gopuram border interlock with 6-inch solid zari border and contrast body.',
    thumbnail_url: '/assets/images/saree_peacock_blue_1794303956748.jpg',
    images: [
      '/assets/images/saree_peacock_blue_1794303956748.jpg',
      '/assets/images/saree_handloom_pallu_1794303957990.jpg',
    ],
    in_stock: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'prod-nl-016',
    code: 'NL-016',
    name: 'Swarnalatha Ivory Lotus Mudra',
    category: 'Bridal',
    price: 142000,
    fabric: 'Pure Muga Mulberry Tissue Silk',
    color: 'Alabaster Ivory & 24K Patina Gold',
    weave: 'Hand-knotted Korvai Interlock with 3-ply Weft',
    description: 'Hand-knotted korvai interlock with double-warp 3-ply mulberry silk, peacock medallion motifs and heavy gold brocade pallu.',
    thumbnail_url: '/assets/images/saree_ivory_gold_1794303957282.jpg',
    images: [
      '/assets/images/saree_ivory_gold_1794303957282.jpg',
      '/assets/images/hero_saree_showroom_1794303954185.jpg',
    ],
    in_stock: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'prod-nl-017',
    code: 'NL-017',
    name: 'Rani Shikargarh Forest Heritage',
    category: 'Bridal',
    price: 126000,
    fabric: 'Pure Kanchipuram Silk with Zari Kadwa',
    color: 'Rani Magenta & Antique Gold',
    weave: 'Generational Shikargarh Kadwa Jaal',
    description: 'Traditional hunting scene with deer, parrots, and elephant buttas intricately hand-woven in gold thread.',
    thumbnail_url: '/assets/images/saree_bridal_crimson_1794303954929.jpg',
    images: [
      '/assets/images/saree_bridal_crimson_1794303954929.jpg',
      '/assets/images/saree_handloom_pallu_1794303957990.jpg',
    ],
    in_stock: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'prod-nl-018',
    code: 'NL-018',
    name: 'Vaidurya Emerald Royal Durbar',
    category: 'Bridal',
    price: 152000,
    fabric: 'Triple-ply Heavy Silk Warp',
    color: 'Royal Durbar Emerald & 24K Zari',
    weave: 'Solid Unsevered Gold Zari Pallu',
    description: 'Solid unsevered gold zari pallu with rudraksha border lines and peacock feather medallions.',
    thumbnail_url: '/assets/images/saree_peacock_blue_1794303956748.jpg',
    images: [
      '/assets/images/saree_peacock_blue_1794303956748.jpg',
      '/assets/images/hero_saree_showroom_1794303954185.jpg',
    ],
    in_stock: true,
    created_at: new Date().toISOString(),
  },
];

// Initial seed orders for sales analysis
export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-7801',
    customer_name: 'Priyadarshini Ramaswamy',
    phone: '9840012345',
    address: '42 Poes Garden, Cathedral Road, Chennai 600086',
    items: [
      {
        id: 'item-1',
        order_id: 'ORD-7801',
        product_code: 'NL-001',
        product_name: 'Rudraksha Korvai Kanchipuram',
        price: 78000,
        quantity: 1,
        thumbnail_url: '/assets/images/saree_bridal_crimson_1794303954929.jpg',
      },
      {
        id: 'item-2',
        order_id: 'ORD-7801',
        product_code: 'NL-007',
        product_name: 'Zardozi Temple Cut Blouse',
        price: 14500,
        quantity: 1,
        thumbnail_url: '/assets/images/saree_bridal_crimson_1794303954929.jpg',
      },
    ],
    total: 92500,
    status: 'delivered',
    created_at: new Date(Date.now() - 86400000 * 8).toISOString(),
  },
  {
    id: 'ORD-7802',
    customer_name: 'Dr. Meenakshi Sundaram',
    phone: '9444089721',
    address: '15 Anna Nagar East, 2nd Main Road, Chennai 600102',
    items: [
      {
        id: 'item-3',
        order_id: 'ORD-7802',
        product_code: 'NL-014',
        product_name: 'Mangala Kalyani Royal Crimson Bridal',
        price: 135000,
        quantity: 1,
        thumbnail_url: '/assets/images/saree_bridal_crimson_1794303954929.jpg',
      },
    ],
    total: 135000,
    status: 'paid',
    created_at: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
  {
    id: 'ORD-7803',
    customer_name: 'Ananya Krishnan',
    phone: '9880123456',
    address: '88 Indiranagar 100ft Road, Bangalore 560038',
    items: [
      {
        id: 'item-4',
        order_id: 'ORD-7803',
        product_code: 'NL-002',
        product_name: 'Mayilkann Peacock Jacquard',
        price: 84500,
        quantity: 1,
        thumbnail_url: '/assets/images/saree_peacock_blue_1794303956748.jpg',
      },
    ],
    total: 84500,
    status: 'pending',
    created_at: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
];

const STORAGE_KEYS = {
  SUPABASE_URL: 'NOOLAM_SUPABASE_URL',
  SUPABASE_KEY: 'NOOLAM_SUPABASE_ANON_KEY',
  PRODUCTS: 'NOOLAM_LOCAL_PRODUCTS',
  ORDERS: 'NOOLAM_LOCAL_ORDERS',
  AUTH_SESSION: 'NOOLAM_DEMO_ADMIN_SESSION',
};

// Retrieve environment or stored credentials
export function getSupabaseCredentials(): { url: string; anonKey: string } {
  const envUrl = (import.meta.env.VITE_SUPABASE_URL as string) || '';
  const envKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string) || '';
  const storedUrl = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEYS.SUPABASE_URL) || '' : '';
  const storedKey = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEYS.SUPABASE_KEY) || '' : '';

  return {
    url: envUrl || storedUrl,
    anonKey: envKey || storedKey,
  };
}

export function saveSupabaseCredentials(url: string, anonKey: string): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.SUPABASE_URL, url.trim());
    localStorage.setItem(STORAGE_KEYS.SUPABASE_KEY, anonKey.trim());
  }
}

let supabaseInstance: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  const { url, anonKey } = getSupabaseCredentials();
  if (!url || !anonKey || !url.startsWith('http')) {
    return null;
  }
  if (!supabaseInstance) {
    try {
      supabaseInstance = createClient(url, anonKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
        },
      });
    } catch (e) {
      console.warn('Failed to initialize Supabase client:', e);
      return null;
    }
  }
  return supabaseInstance;
}

export function resetSupabaseClient(): void {
  supabaseInstance = null;
}

export function isSupabaseConnected(): boolean {
  return getSupabase() !== null;
}

/**
 * Local Fallback Storage Engine
 * Keeps storefront and admin panel working smoothly out-of-the-box
 */
export const LocalDB = {
  getProducts(): Product[] {
    if (typeof window === 'undefined') return INITIAL_PRODUCTS;
    const data = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(INITIAL_PRODUCTS));
      return INITIAL_PRODUCTS;
    }
    try {
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const existingCodes = new Set(parsed.map((p: Product) => (p.code || '').toUpperCase()));
        const missingSeeds = INITIAL_PRODUCTS.filter(
          (seed) => !existingCodes.has(seed.code.toUpperCase())
        );
        return missingSeeds.length > 0 ? [...parsed, ...missingSeeds] : parsed;
      }
      return INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  },

  saveProducts(products: Product[]): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  },

  getOrders(): Order[] {
    if (typeof window === 'undefined') return INITIAL_ORDERS;
    const data = localStorage.getItem(STORAGE_KEYS.ORDERS);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(INITIAL_ORDERS));
      return INITIAL_ORDERS;
    }
    try {
      const parsed = JSON.parse(data);
      return Array.isArray(parsed) ? parsed : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  },

  saveOrders(orders: Order[]): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  },

  saveOrder(order: Order): Order {
    const orders = this.getOrders();
    const updated = [order, ...orders.filter((o) => o.id !== order.id)];
    this.saveOrders(updated);
    return order;
  },

  updateOrderStatus(orderId: string, status: 'pending' | 'paid' | 'delivered'): void {
    const orders = this.getOrders().map((o) => (o.id === orderId ? { ...o, status } : o));
    this.saveOrders(orders);
  },
};

/**
 * Supabase SQL Migration Script to set up tables, RLS, and image storage
 */
export const SUPABASE_SETUP_SQL = `-- 1. CREATE PRODUCTS TABLE
create table if not exists public.products (
  id uuid default gen_random_uuid() primary key,
  code text unique not null,
  name text not null,
  category text not null,
  price numeric not null,
  description text default '',
  fabric text default '',
  color text default '',
  weave text default '',
  images text[] default '{}',
  thumbnail_url text default '',
  in_stock boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. CREATE ORDERS TABLE
create table if not exists public.orders (
  id text primary key,
  customer_name text not null,
  phone text not null,
  address text not null,
  items jsonb default '[]'::jsonb,
  total numeric not null,
  status text check (status in ('pending', 'paid', 'delivered')) default 'pending',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. CREATE ORDER ITEMS TABLE
create table if not exists public.order_items (
  id uuid default gen_random_uuid() primary key,
  order_id text references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_code text not null,
  product_name text not null,
  price numeric not null,
  quantity integer not null default 1,
  thumbnail_url text default '',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. ROW LEVEL SECURITY (RLS)
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

-- Public can read products
create policy "Allow public read access to products"
  on public.products for select
  using (true);

-- Authenticated admins can modify products
create policy "Allow authenticated admin full access to products"
  on public.products for all
  to authenticated
  using (true)
  with check (true);

-- Authenticated admins can view and manage orders
create policy "Allow authenticated admin full access to orders"
  on public.orders for all
  to authenticated
  using (true)
  with check (true);

-- Authenticated admins can view and manage order items
create policy "Allow authenticated admin full access to order_items"
  on public.order_items for all
  to authenticated
  using (true)
  with check (true);

-- 5. STORAGE BUCKET (saree-images)
insert into storage.buckets (id, name, public)
values ('saree-images', 'saree-images', true)
on conflict (id) do update set public = true;

create policy "Allow public viewing of saree images"
  on storage.objects for select
  using (bucket_id = 'saree-images');

create policy "Allow authenticated upload of saree images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'saree-images');
`;
