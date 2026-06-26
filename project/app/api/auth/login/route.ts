import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db/mongodb';
import { createSessionToken, getSessionMaxAge, SESSION_COOKIE_NAME } from '@/lib/auth/session';
import { isValidEmail, normalizeEmail } from '@/lib/auth/validation';
import { User } from '@/models/User';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = normalizeEmail(body.email ?? '');
    const password = String(body.password ?? '');
    const rememberMe = Boolean(body.rememberMe);

    if (!isValidEmail(email) || !password) {
      return NextResponse.json({ message: 'Enter a valid email and password.' }, { status: 400 });
    }

    await connectToDatabase();

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return NextResponse.json({ message: 'Invalid email or password.' }, { status: 401 });
    }

    if (user.isBlocked) {
      return NextResponse.json({ message: 'This account has been blocked.' }, { status: 403 });
    }

    const isValidPassword = await user.comparePassword(password);
    if (!isValidPassword) {
      return NextResponse.json({ message: 'Invalid email or password.' }, { status: 401 });
    }

    const maxAge = getSessionMaxAge(rememberMe);
    const sessionUser = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
    };
    const token = await createSessionToken(sessionUser, `${maxAge}s`);

    cookies().set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge,
    });

    return NextResponse.json({
      message: 'Login successful.',
      user: sessionUser,
      redirectTo: user.role === 'admin' ? '/admin/dashboard' : '/',
    });
  } catch (error) {
    console.error('LOGIN_ERROR', error);
    return NextResponse.json({ message: 'Unable to login right now.' }, { status: 500 });
  }
}
