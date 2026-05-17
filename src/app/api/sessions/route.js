import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getTeacherFromRequest } from '@/lib/auth';
import crypto from 'crypto';
import QRCode from 'qrcode';

export async function GET(request) {
  const teacher = getTeacherFromRequest(request);
  if (!teacher) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const limit = parseInt(searchParams.get('limit') || '50');

  const sessions = await prisma.session.findMany({
    where: { teacherId: teacher.id },
    include: { subject: true, _count: { select: { attendance: true } } },
    orderBy: { createdAt: 'desc' },
    take: limit,
  });

  return NextResponse.json({ sessions });
}

export async function POST(request) {
  const teacher = getTeacherFromRequest(request);
  if (!teacher) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const { subjectId, expiryMinutes = 5 } = await request.json();
    if (!subjectId) return NextResponse.json({ error: 'Subject is required' }, { status: 400 });

    const token = crypto.randomUUID();
    const expiresAt = new Date(Date.now() + expiryMinutes * 60 * 1000);

    const session = await prisma.session.create({
      data: { teacherId: teacher.id, subjectId, token, expiresAt },
      include: { subject: true, teacher: { select: { name: true } } },
    });

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || request.headers.get('origin') || 'http://localhost:3000';
    const attendUrl = `${baseUrl}/attend/${token}`;
    const qrImage = await QRCode.toDataURL(attendUrl, { width: 400, margin: 2, color: { dark: '#0a0e27', light: '#ffffff' } });

    return NextResponse.json({ session, qrImage, attendUrl });
  } catch (error) {
    console.error('Session create error:', error);
    return NextResponse.json({ error: 'Failed to create session' }, { status: 500 });
  }
}
