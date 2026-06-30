import { NextResponse } from 'next/server';
import { getCurrentSession } from '@/lib/auth/session';

export const dynamic = 'force-dynamic';

export async function GET() {
  const session = await getCurrentSession();

  const headers = {
    'Cache-Control': 'no-store, max-age=0, must-revalidate',
  };

  if (!session) {
    return NextResponse.json({ user: null }, { status: 401, headers });
  }

  return NextResponse.json({ user: session.user }, { headers });
}

