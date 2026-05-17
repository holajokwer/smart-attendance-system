// Seed script — creates a demo teacher account
// Run with: node prisma/seed.js

require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');
const pg = require('pg');
const bcrypt = require('bcryptjs');

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Seeding database...');

  // Create demo teacher account
  const hashedPassword = await bcrypt.hash('password123', 10);
  const teacher = await prisma.teacher.upsert({
    where: { email: 'admin@college.com' },
    update: {},
    create: {
      name: 'Prof. Demo Teacher',
      email: 'admin@college.com',
      password: hashedPassword,
      department: 'Computer Science',
    },
  });
  console.log(`✅ Demo teacher created: ${teacher.email} / password123`);

  // Create some demo subjects
  const subjectNames = ['Data Structures', 'DBMS', 'Web Technology', 'Python Programming', 'Computer Networks'];
  for (const name of subjectNames) {
    const subjectId = `demo-${name.toLowerCase().replace(/\s/g, '-')}`;
    await prisma.subject.upsert({
      where: { id: subjectId },
      update: {},
      create: { id: subjectId, name, teacherId: teacher.id },
    });
  }
  console.log(`✅ Demo subjects created: ${subjectNames.join(', ')}`);

  // Create some demo students
  const students = [
    { rollNumber: 'BCA2023001', name: 'Rahul Sharma', department: 'BCA' },
    { rollNumber: 'BCA2023002', name: 'Priya Gupta', department: 'BCA' },
    { rollNumber: 'BCA2023003', name: 'Amit Kumar', department: 'BCA' },
    { rollNumber: 'BCA2023004', name: 'Sneha Patel', department: 'BCA' },
    { rollNumber: 'BCA2023005', name: 'Vikash Singh', department: 'BCA' },
  ];
  for (const s of students) {
    await prisma.student.upsert({
      where: { rollNumber: s.rollNumber },
      update: {},
      create: s,
    });
  }
  console.log(`✅ Demo students created: ${students.length} students`);

  console.log('\n🎉 Seeding complete!');
  console.log('📧 Login with: admin@college.com / password123');
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(() => { pool.end(); prisma.$disconnect(); });
