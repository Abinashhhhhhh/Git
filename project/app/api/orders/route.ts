import { NextResponse } from 'next/server';
import { createOrder } from '@/services/orderService';
import { getCurrentSession } from '@/lib/auth/session';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { items, total, shippingName, shippingPhone, shippingEmail, shippingAddress, notes } = body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ message: 'Order items are required.' }, { status: 400 });
    }

    if (typeof total !== 'number') {
      return NextResponse.json({ message: 'Order total is required.' }, { status: 400 });
    }

    // Try to get authenticated user session if exists
    const session = await getCurrentSession();
    const userId = session?.user?.id;

    const result = await createOrder({
      userId,
      total,
      currency: 'INR',
      items: items.map((item: any) => ({
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
      })),
      shippingName,
      shippingPhone,
      shippingEmail,
      shippingAddress,
      notes,
    });

    if (!result) {
      return NextResponse.json({ message: 'Failed to create order.' }, { status: 500 });
    }

    return NextResponse.json({
      message: 'Order created successfully.',
      orderNumber: result.order.id,
      order: result.order,
    }, { status: 201 });

  } catch (error: any) {
    console.error('API_CREATE_ORDER_ERROR', error);
    return NextResponse.json({ message: 'Internal server error while placing order.', error: error.message }, { status: 500 });
  }
}
