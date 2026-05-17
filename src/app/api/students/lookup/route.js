import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const rollNumber = searchParams.get('rollNumber');
  if (!rollNumber) return NextResponse.json({ error: 'Roll number required' }, { status: 400 });

  const student = await prisma.student.findUnique({ where: { rollNumber } });
  if (!student) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  return NextResponse.json({ student });
}
