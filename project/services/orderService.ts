import { getSupabaseClient } from '@/lib/supabase';
import type { Order, OrderItem, OrderStatus } from '@/types';

export async function createOrder(params: {
  userId?: string;
  total: number;
  currency?: string;
  items: { productId: string; quantity: number; unitPrice: number }[];
}): Promise<{ order: Order; items: OrderItem[] } | null> {
  const supabase = getSupabaseClient();
  const { userId, total, currency = 'USD', items } = params;

  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert({
      user_id: userId ?? null,
      total,
      currency,
      status: 'pending' satisfies OrderStatus,
    })
    .select()
    .single();

  if (orderError) throw orderError;

  const orderItems = items.map((item) => ({
    order_id: order.id,
    product_id: item.productId,
    quantity: item.quantity,
    unit_price: item.unitPrice,
  }));

  const { data: insertedItems, error: itemsError } = await supabase
    .from('order_items')
    .insert(orderItems)
    .select();

  if (itemsError) throw itemsError;

  return { order, items: insertedItems ?? [] };
}

export async function getOrdersByUser(userId: string): Promise<Order[]> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data ?? [];
}
