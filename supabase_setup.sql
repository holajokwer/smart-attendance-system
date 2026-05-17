-- =============================================
-- Smart Attendance System — Database Setup
-- Paste this entire SQL into Supabase SQL Editor and click "Run"
-- =============================================

-- 1. Create Tables
CREATE TABLE IF NOT EXISTS "Teacher" (
    "id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "department" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Teacher_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "Teacher_email_key" ON "Teacher"("email");

CREATE TABLE IF NOT EXISTS "Student" (
    "id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,
    "rollNumber" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "department" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Student_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "Student_rollNumber_key" ON "Student"("rollNumber");

CREATE TABLE IF NOT EXISTS "Subject" (
    "id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,
    "name" TEXT NOT NULL,
    "teacherId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Subject_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "Subject_teacherId_fkey" FOREIGN KEY ("teacherId") REFERENCES "Teacher"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS "Session" (
    "id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,
    "teacherId" TEXT NOT NULL,
    "subjectId" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Session_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "Session_teacherId_fkey" FOREIGN KEY ("teacherId") REFERENCES "Teacher"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Session_subjectId_fkey" FOREIGN KEY ("subjectId") REFERENCES "Subject"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE UNIQUE INDEX IF NOT EXISTS "Session_token_key" ON "Session"("token");

CREATE TABLE IF NOT EXISTS "Attendance" (
    "id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,
    "sessionId" TEXT NOT NULL,
    "studentId" TEXT NOT NULL,
    "markedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deviceInfo" TEXT,
    CONSTRAINT "Attendance_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "Attendance_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "Session"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Attendance_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "Student"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE UNIQUE INDEX IF NOT EXISTS "Attendance_sessionId_studentId_key" ON "Attendance"("sessionId", "studentId");

-- 2. Insert Demo Teacher (password: password123)
-- Password hash is bcrypt of "password123"
INSERT INTO "Teacher" ("id", "name", "email", "password", "department")
VALUES ('demo-teacher-001', 'Prof. Demo Teacher', 'admin@college.com', '$2a$10$8KzaNdKIMyOkASCBFOhJcuDy0pJiDfExMC/GEZxEMJvJFNPCqxVSe', 'Computer Science')
ON CONFLICT ("email") DO NOTHING;

-- 3. Insert Demo Subjects
INSERT INTO "Subject" ("id", "name", "teacherId") VALUES
('demo-data-structures', 'Data Structures', 'demo-teacher-001'),
('demo-dbms', 'DBMS', 'demo-teacher-001'),
('demo-web-technology', 'Web Technology', 'demo-teacher-001'),
('demo-python-programming', 'Python Programming', 'demo-teacher-001'),
('demo-computer-networks', 'Computer Networks', 'demo-teacher-001')
ON CONFLICT ("id") DO NOTHING;

-- 4. Insert Demo Students
INSERT INTO "Student" ("rollNumber", "name", "department") VALUES
('BCA2023001', 'Rahul Sharma', 'BCA'),
('BCA2023002', 'Priya Gupta', 'BCA'),
('BCA2023003', 'Amit Kumar', 'BCA'),
('BCA2023004', 'Sneha Patel', 'BCA'),
('BCA2023005', 'Vikash Singh', 'BCA')
ON CONFLICT ("rollNumber") DO NOTHING;
