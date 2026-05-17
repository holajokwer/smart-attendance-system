import { NextResponse } from 'next/server';
import { getTeacherFromRequest } from '@/lib/auth';

export async function GET(request) {
  const teacher = getTeacherFromRequest(request);
  if (!teacher) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }
  return NextResponse.json({ teacher: { id: teacher.id, name: teacher.name, email: teacher.email } });
}
