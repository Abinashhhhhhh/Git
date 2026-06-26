import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db/mongodb';
import { validateRegisterInput, normalizeEmail } from '@/lib/auth/validation';
import { User } from '@/models/User';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const errors = validateRegisterInput(body);

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ message: 'Please fix the highlighted fields.', errors }, { status: 400 });
    }

    await connectToDatabase();

    const email = normalizeEmail(body.email);
    const existingUser = await User.findOne({ email }).select('_id').lean();

    if (existingUser) {
      return NextResponse.json(
        { message: 'An account with this email already exists.', errors: { email: 'Email is already registered.' } },
        { status: 409 }
      );
    }

    await User.create({
      name: body.name.trim(),
      email,
      password: body.password,
      phone: body.phone?.trim() ?? '',
      role: 'user',
    });

    return NextResponse.json({ message: 'Account created successfully.' }, { status: 201 });
  } catch (error) {
    console.error('REGISTER_ERROR', error);
    return NextResponse.json({ message: 'Unable to create account right now.' }, { status: 500 });
  }
}
