import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request, { params }) {
  const { token } = await params;
  const invite = await prisma.invite.findUnique({
    where: { token },
    include: { teacher: { select: { name: true, department: true } } },
  });

  if (!invite) return NextResponse.json({ error: 'Invalid link' }, { status: 404 });
  if (new Date(invite.expiresAt) < new Date()) {
    return NextResponse.json({ error: 'This link has expired', expired: true }, { status: 410 });
  }

  return NextResponse.json({ invite });
}
