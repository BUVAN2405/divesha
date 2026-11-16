import { Order, OrderItem } from '../types/supabase';
import { getSupabase, LocalDB } from './supabase';

export async function fetchOrders(): Promise<Order[]> {
  const supabase = getSupabase();

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data) {
        LocalDB.saveOrders(data as Order[]);
        return data as Order[];
      }
      if (error) {
        console.warn('Supabase fetch orders error:', error.message);
      }
    } catch (err) {
      console.warn('Supabase fetch orders exception:', err);
    }
  }

  return LocalDB.getOrders();
}

export async function createOrder(
  orderInput: Omit<Order, 'id' | 'created_at'> & { id?: string }
): Promise<Order> {
  const supabase = getSupabase();
  const id = orderInput.id || `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
  const created_at = new Date().toISOString();

  const newOrder: Order = {
    ...orderInput,
    id,
    created_at,
  };

  if (supabase) {
    try {
      // 1. Insert Order
      const { error: orderError } = await supabase.from('orders').insert([
        {
          id: newOrder.id,
          customer_name: newOrder.customer_name,
          phone: newOrder.phone,
          address: newOrder.address,
          items: newOrder.items,
          total: newOrder.total,
          status: newOrder.status,
          created_at: newOrder.created_at,
        },
      ]);

      if (orderError) {
        console.warn('Supabase insert order error:', orderError.message);
      } else {
        // 2. Insert Order Items into order_items table
        if (newOrder.items && newOrder.items.length > 0) {
          const itemsToInsert = newOrder.items.map((item) => ({
            order_id: newOrder.id,
            product_code: item.product_code,
            product_name: item.product_name,
            price: item.price,
            quantity: item.quantity,
            thumbnail_url: item.thumbnail_url || '',
          }));

          const { error: itemsError } = await supabase.from('order_items').insert(itemsToInsert);
          if (itemsError) {
            console.warn('Supabase insert order_items error:', itemsError.message);
          }
        }
      }
    } catch (err) {
      console.warn('Supabase createOrder exception:', err);
    }
  }

  // Always save to LocalDB as cache / fallback
  LocalDB.saveOrder(newOrder);
  return newOrder;
}

export async function updateOrderStatus(
  orderId: string,
  status: 'pending' | 'paid' | 'delivered'
): Promise<boolean> {
  const supabase = getSupabase();

  if (supabase) {
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status })
        .eq('id', orderId);

      if (error) {
        console.warn('Supabase update order status error:', error.message);
      }
    } catch (err) {
      console.warn('Supabase update order status exception:', err);
    }
  }

  LocalDB.updateOrderStatus(orderId, status);
  return true;
}

export type DateFilterType = '7days' | '10days' | '30days' | 'all' | 'custom';

export function filterOrdersByDate(
  orders: Order[],
  filterType: DateFilterType,
  customFrom?: string,
  customTo?: string
): Order[] {
  const now = new Date();

  return orders.filter((order) => {
    const orderDate = new Date(order.created_at);

    if (filterType === 'all') return true;

    if (filterType === '7days') {
      const cutoff = new Date(now.getTime() - 7 * 86400000);
      return orderDate >= cutoff;
    }

    if (filterType === '10days') {
      const cutoff = new Date(now.getTime() - 10 * 86400000);
      return orderDate >= cutoff;
    }

    if (filterType === '30days') {
      const cutoff = new Date(now.getTime() - 30 * 86400000);
      return orderDate >= cutoff;
    }

    if (filterType === 'custom') {
      if (!customFrom && !customTo) return true;
      if (customFrom && customTo) {
        const fromDate = new Date(customFrom);
        fromDate.setHours(0, 0, 0, 0);
        const toDate = new Date(customTo);
        toDate.setHours(23, 59, 59, 999);
        return orderDate >= fromDate && orderDate <= toDate;
      }
      if (customFrom) {
        const fromDate = new Date(customFrom);
        fromDate.setHours(0, 0, 0, 0);
        return orderDate >= fromDate;
      }
      if (customTo) {
        const toDate = new Date(customTo);
        toDate.setHours(23, 59, 59, 999);
        return orderDate <= toDate;
      }
    }

    return true;
  });
}

export function exportOrdersToCSV(orders: Order[]): void {
  const headers = ['Order ID', 'Date', 'Customer Name', 'Phone', 'Address', 'Products Ordered', 'Total (INR)', 'Status'];
  
  const rows = orders.map((order) => {
    const productsSummary = order.items
      .map((item) => `${item.product_code}: ${item.product_name} (x${item.quantity})`)
      .join('; ');

    const dateStr = new Date(order.created_at).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });

    const escape = (val: string | number) => `"${String(val).replace(/"/g, '""')}"`;

    return [
      escape(order.id),
      escape(dateStr),
      escape(order.customer_name),
      escape(order.phone),
      escape(order.address),
      escape(productsSummary),
      order.total,
      escape(order.status),
    ].join(',');
  });

  const csvContent = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `Divesha_Seelai_Orders_Export_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
