import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request) {
  try {
    const { token, studentId, deviceInfo } = await request.json();
    if (!token || !studentId) {
      return NextResponse.json({ error: 'Token and student ID are required' }, { status: 400 });
    }

    const session = await prisma.session.findUnique({ where: { token } });
    if (!session) return NextResponse.json({ error: 'Session not found' }, { status: 404 });
    if (new Date(session.expiresAt) < new Date()) {
      return NextResponse.json({ error: 'Session expired' }, { status: 410 });
    }

    const existing = await prisma.attendance.findUnique({
      where: { sessionId_studentId: { sessionId: session.id, studentId } },
    });
    if (existing) return NextResponse.json({ error: 'Attendance already marked' }, { status: 409 });

    const attendance = await prisma.attendance.create({
      data: { sessionId: session.id, studentId, deviceInfo: deviceInfo || null },
    });

    return NextResponse.json({ message: 'Attendance marked', attendance }, { status: 201 });
  } catch (error) {
    console.error('Mark attendance error:', error);
    return NextResponse.json({ error: 'Failed to mark attendance' }, { status: 500 });
  }
}
