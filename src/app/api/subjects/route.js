import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getTeacherFromRequest } from '@/lib/auth';

export async function GET(request) {
  const teacher = getTeacherFromRequest(request);
  if (!teacher) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const subjects = await prisma.subject.findMany({
    where: { teacherId: teacher.id },
    include: { _count: { select: { sessions: true } } },
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json({ subjects });
}

export async function POST(request) {
  const teacher = getTeacherFromRequest(request);
  if (!teacher) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const { name } = await request.json();
    if (!name?.trim()) return NextResponse.json({ error: 'Subject name is required' }, { status: 400 });

    const subject = await prisma.subject.create({
      data: { name: name.trim(), teacherId: teacher.id },
    });

    return NextResponse.json({ subject }, { status: 201 });
  } catch (error) {
    console.error('Subject create error:', error);
    return NextResponse.json({ error: 'Failed to create subject' }, { status: 500 });
  }
}

export async function DELETE(request) {
  const teacher = getTeacherFromRequest(request);
  if (!teacher) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });

  await prisma.subject.delete({ where: { id, teacherId: teacher.id } });
  return NextResponse.json({ message: 'Deleted' });
}
