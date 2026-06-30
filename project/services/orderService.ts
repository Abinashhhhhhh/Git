import { connectDB } from '@/lib/mongodb';
import { Order as OrderModel } from '@/models/Order';
import type { Order, OrderItem, OrderStatus } from '@/types';

function mapOrder(order: any): Order {
  return {
    id: order._id.toString(),
    user_id: order.userId?.toString?.() ?? null,
    status: order.status as OrderStatus,
    total: order.total,
    currency: order.currency ?? 'INR',
    created_at: order.createdAt?.toISOString?.() ?? new Date().toISOString(),
    updated_at: order.updatedAt?.toISOString?.() ?? new Date().toISOString(),
  };
}

function mapOrderItem(orderId: string, item: any, index: number): OrderItem {
  return {
    id: `${orderId}-${index}`,
    order_id: orderId,
    product_id: item.productId?.toString?.() ?? null,
    quantity: item.quantity,
    unit_price: item.unitPrice,
    created_at: new Date().toISOString(),
  };
}

export async function createOrder(params: {
  userId?: string;
  total: number;
  currency?: string;
  items: { productId: string; quantity: number; unitPrice: number }[];
  shippingAddress?: string;
  shippingName?: string;
  shippingPhone?: string;
  shippingEmail?: string;
  notes?: string;
}): Promise<{ order: Order; items: OrderItem[] } | null> {
  await connectDB();
  const {
    userId,
    total,
    currency = 'INR',
    items,
    shippingAddress,
    shippingName,
    shippingPhone,
    shippingEmail,
    notes,
  } = params;

  const order = await OrderModel.create({
    userId: userId || undefined,
    total,
    currency,
    status: 'pending' satisfies OrderStatus,
    items: items.map((item) => ({
      productId: item.productId,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
    })),
    shippingAddress,
    shippingName,
    shippingPhone,
    shippingEmail,
    notes,
  });

  const mappedOrder = mapOrder(order);
  return {
    order: mappedOrder,
    items: order.items.map((item, index) => mapOrderItem(mappedOrder.id, item, index)),
  };
}

export async function getOrdersByUser(userId: string): Promise<Order[]> {
  await connectDB();
  const orders = await OrderModel.find({ userId }).sort({ createdAt: -1 }).lean();
  return orders.map(mapOrder);
}

export async function getAllOrders(): Promise<any[]> {
  await connectDB();
  // Ensure User and Product models are registered for populate
  await import('@/models/User');
  await import('@/models/Product');
  
  const orders = await OrderModel.find({})
    .sort({ createdAt: -1 })
    .populate('userId', 'name email')
    .populate('items.productId', 'name imageUrl imageAlt slug')
    .lean();

  return orders.map((order: any) => ({
    ...mapOrder(order),
    shippingName: order.shippingName || '',
    shippingPhone: order.shippingPhone || '',
    shippingEmail: order.shippingEmail || '',
    shippingAddress: order.shippingAddress || '',
    notes: order.notes || '',
    user: order.userId ? {
      name: order.userId.name || '',
      email: order.userId.email || '',
    } : null,
    items: (order.items || []).map((item: any) => ({
      product: item.productId ? {
        id: item.productId._id.toString(),
        name: item.productId.name,
        imageUrl: item.productId.imageUrl || '',
        imageAlt: item.productId.imageAlt || '',
        slug: item.productId.slug || '',
      } : null,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
    })),
  }));
}


export async function updateOrderStatus(orderId: string, status: OrderStatus): Promise<Order | null> {
  await connectDB();
  const order = await OrderModel.findByIdAndUpdate(
    orderId,
    { status },
    { new: true }
  );
  if (!order) return null;
  return mapOrder(order);
}

