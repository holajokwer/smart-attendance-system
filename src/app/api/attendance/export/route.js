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
    include: { student: true, session: { include: { subject: true } } },
    orderBy: { markedAt: 'desc' },
  });

  const csvHeader = 'Roll Number,Student Name,Department,Subject,Date,Time\n';
  const csvRows = records.map(r => {
    const d = new Date(r.markedAt);
    return `${r.student.rollNumber},${r.student.name},${r.student.department},${r.session.subject.name},${d.toLocaleDateString('en-IN')},${d.toLocaleTimeString('en-IN')}`;
  }).join('\n');

  return new Response(csvHeader + csvRows, {
    headers: {
      'Content-Type': 'text/csv',
      'Content-Disposition': `attachment; filename="attendance_${new Date().toISOString().split('T')[0]}.csv"`,
    },
  });
}
