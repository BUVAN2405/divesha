import { createClient, SupabaseClient, User } from '@supabase/supabase-js';
import { Product, Order, OrderItem } from '../types/supabase';
import { getSeedProducts } from '../data/catalog';

// Single source of truth seed products (NL-001 through NL-014)
export const INITIAL_PRODUCTS: Product[] = getSeedProducts();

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
  PRODUCTS: 'NOOLAM_LOCAL_PRODUCTS_V2',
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
