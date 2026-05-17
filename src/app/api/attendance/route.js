import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getTeacherFromRequest } from '@/lib/auth';

export async function GET(request) {
  const teacher = getTeacherFromRequest(request);
  if (!teacher) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const subjectId = searchParams.get('subjectId');
  const date = searchParams.get('date');

  const where = { session: { teacherId: teacher.id } };
  if (subjectId) where.session.subjectId = subjectId;
  if (date) {
    const start = new Date(date);
    const end = new Date(date);
    end.setDate(end.getDate() + 1);
    where.markedAt = { gte: start, lt: end };
  }

  const records = await prisma.attendance.findMany({
    where,
    include: {
      student: true,
      session: { include: { subject: true } },
    },
    orderBy: { markedAt: 'desc' },
  });

  return NextResponse.json({ records });
}
