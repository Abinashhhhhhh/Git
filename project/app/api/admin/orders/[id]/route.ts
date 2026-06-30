import { NextResponse } from 'next/server';
import { getCurrentSession } from '@/lib/auth/session';
import { updateOrderStatus } from '@/services/orderService';
import type { OrderStatus } from '@/types';

export const dynamic = 'force-dynamic';

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getCurrentSession();
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ message: 'Unauthorized access.' }, { status: 403 });
    }

    const body = await request.json();
    const { status } = body as { status: OrderStatus };

    const validStatuses: OrderStatus[] = [
      'pending',
      'confirmed',
      'processing',
      'packed',
      'shipped',
      'out_for_delivery',
      'delivered',
      'cancelled',
    ];

    if (!validStatuses.includes(status)) {
      return NextResponse.json({ message: 'Invalid status value.' }, { status: 400 });
    }

    const order = await updateOrderStatus(params.id, status);

    if (!order) {
      return NextResponse.json({ message: 'Order not found.' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Order status updated successfully.', order });
  } catch (error: any) {
    console.error('ADMIN_UPDATE_ORDER_ERROR', error);
    return NextResponse.json(
      { message: 'Internal server error.' },
      { status: 500 }
    );
  }
}
