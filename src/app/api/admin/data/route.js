import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import prisma from '@/lib/prisma';

export async function GET(request) {
  const token = request.cookies.get('admin-token')?.value;
  if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== 'admin') throw new Error('Not admin');
  } catch {
    return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
  }

  const [teachers, students, totalSessions, totalAttendance] = await Promise.all([
    prisma.teacher.findMany({
      select: { id: true, name: true, email: true, department: true, createdAt: true,
        _count: { select: { sessions: true, subjects: true } } },
      orderBy: { createdAt: 'desc' },
    }),
    prisma.student.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.session.count(),
    prisma.attendance.count(),
  ]);

  return NextResponse.json({ teachers, students, totalSessions, totalAttendance });
}
