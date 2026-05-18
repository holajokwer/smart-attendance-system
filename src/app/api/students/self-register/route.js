import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request) {
  try {
    const { token, rollNumber, name, department } = await request.json();
    if (!token || !rollNumber || !name || !department) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    const invite = await prisma.invite.findUnique({ where: { token } });
    if (!invite) return NextResponse.json({ error: 'Invalid invite link' }, { status: 404 });
    if (new Date(invite.expiresAt) < new Date()) {
      return NextResponse.json({ error: 'This invite link has expired' }, { status: 410 });
    }

    const existing = await prisma.student.findUnique({ where: { rollNumber } });
    if (existing) return NextResponse.json({ error: 'Roll number already registered' }, { status: 409 });

    const student = await prisma.student.create({
      data: { rollNumber: rollNumber.toUpperCase(), name, department },
    });

    return NextResponse.json({ message: 'Registered successfully!', student }, { status: 201 });
  } catch (error) {
    console.error('Self-register error:', error);
    return NextResponse.json({ error: 'Registration failed' }, { status: 500 });
  }
}
