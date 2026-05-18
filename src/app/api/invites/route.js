import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getTeacherFromRequest } from '@/lib/auth';
import crypto from 'crypto';

export async function POST(request) {
  const teacher = getTeacherFromRequest(request);
  if (!teacher) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { expiryHours = 24 } = await request.json();
  const token = crypto.randomBytes(16).toString('hex');
  const expiresAt = new Date(Date.now() + expiryHours * 60 * 60 * 1000);

  const invite = await prisma.invite.create({
    data: { token, teacherId: teacher.id, expiresAt },
  });

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  const link = `${baseUrl}/join/${invite.token}`;

  return NextResponse.json({ invite, link }, { status: 201 });
}

export async function GET(request) {
  const teacher = getTeacherFromRequest(request);
  if (!teacher) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const invites = await prisma.invite.findMany({
    where: { teacherId: teacher.id },
    orderBy: { createdAt: 'desc' },
    take: 10,
  });
  return NextResponse.json({ invites });
}
