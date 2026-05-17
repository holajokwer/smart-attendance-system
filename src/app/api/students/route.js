import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getTeacherFromRequest } from '@/lib/auth';

export async function GET(request) {
  const teacher = getTeacherFromRequest(request);
  if (!teacher) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const students = await prisma.student.findMany({ orderBy: { rollNumber: 'asc' } });
  return NextResponse.json({ students });
}

export async function POST(request) {
  const teacher = getTeacherFromRequest(request);
  if (!teacher) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const { rollNumber, name, department } = await request.json();
    if (!rollNumber?.trim() || !name?.trim() || !department?.trim()) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    const existing = await prisma.student.findUnique({ where: { rollNumber: rollNumber.trim() } });
    if (existing) return NextResponse.json({ error: 'Roll number already exists' }, { status: 409 });

    const student = await prisma.student.create({
      data: { rollNumber: rollNumber.trim(), name: name.trim(), department: department.trim() },
    });
    return NextResponse.json({ student }, { status: 201 });
  } catch (error) {
    console.error('Student create error:', error);
    return NextResponse.json({ error: 'Failed to add student' }, { status: 500 });
  }
}

export async function DELETE(request) {
  const teacher = getTeacherFromRequest(request);
  if (!teacher) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });

  await prisma.student.delete({ where: { id } });
  return NextResponse.json({ message: 'Deleted' });
}
