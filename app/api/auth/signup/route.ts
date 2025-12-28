import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { validateEmail, validatePassword } from '@/lib/validation';
import { createSession } from '@/lib/session';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, password } = body;

    if (!name || !email || !password) {
      return NextResponse.json({ error: 'All fields required' }, { status: 400 });
    }

    if (!validateEmail(email)) {
      return NextResponse.json({ error: 'Invalid email format' }, { status: 400 });
    }

    const passwordValidation = validatePassword(password);
    if (!passwordValidation.valid) {
      return NextResponse.json({ 
        error: 'Password requirements not met',
        details: passwordValidation.errors 
      }, { status: 400 });
    }

    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return NextResponse.json({ 
        error: 'Email already exists',
        message: 'Please try logging in or use a different email'
      }, { status: 409 });
    }

    const bcrypt = require('bcryptjs');
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        tier: 'BASIC',
        subscriptionType: 'NONE',
      },
    });

    const response = NextResponse.json({ 
      success: true,
      user: { id: user.id, email: user.email, name: user.name, tier: user.tier }
    }, { status: 201 });

    await createSession({
      userId: user.id,
      email: user.email,
      name: user.name,
      tier: user.tier
    });

    return response;
  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json({ 
      error: 'Failed to create account',
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
