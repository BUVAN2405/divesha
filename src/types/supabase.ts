export interface Product {
  id: string;
  code: string; // e.g. "NL-001", "NL-014"
  name: string;
  category: string;
  price: number;
  description: string;
  fabric: string;
  images: string[];
  thumbnail_url: string;
  in_stock: boolean;
  created_at: string;
  weave?: string;
  color?: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id?: string;
  product_code: string;
  product_name: string;
  price: number;
  quantity: number;
  thumbnail_url?: string;
  created_at?: string;
}

export interface Order {
  id: string;
  customer_name: string;
  phone: string;
  address: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'paid' | 'delivered';
  created_at: string;
}

export interface SupabaseConfig {
  url: string;
  anonKey: string;
}
