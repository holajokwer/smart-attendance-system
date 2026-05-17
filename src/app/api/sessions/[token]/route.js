import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request, { params }) {
  try {
    const { token } = await params;
    const session = await prisma.session.findUnique({
      where: { token },
      include: {
        subject: true,
        teacher: { select: { name: true, department: true } },
      },
    });

    if (!session) {
      return NextResponse.json({ error: 'Session not found' }, { status: 404 });
    }

    if (new Date(session.expiresAt) < new Date()) {
      return NextResponse.json({ error: 'Session expired' }, { status: 410 });
    }

    return NextResponse.json({ session });
  } catch (error) {
    console.error('Session lookup error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
