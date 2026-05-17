import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getTeacherFromRequest } from '@/lib/auth';

export async function GET(request) {
  const teacher = getTeacherFromRequest(request);
  if (!teacher) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const [totalSessions, totalStudents, todayAttendance, totalSubjects] = await Promise.all([
    prisma.session.count({ where: { teacherId: teacher.id } }),
    prisma.student.count(),
    prisma.attendance.count({
      where: { session: { teacherId: teacher.id }, markedAt: { gte: today, lt: tomorrow } },
    }),
    prisma.subject.count({ where: { teacherId: teacher.id } }),
  ]);

  return NextResponse.json({ totalSessions, totalStudents, todayAttendance, totalSubjects });
}
