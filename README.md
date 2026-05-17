# 📱 Smart Attendance Management System

A web-based attendance management system using QR codes. Teachers generate QR codes for class sessions, students scan them to mark attendance.

**BCA Final Year Project**

## ✨ Features

- **Teacher Dashboard** — Overview stats, recent sessions, quick actions
- **QR Code Generation** — Dynamic QR codes with configurable expiry time
- **Student Attendance** — Mobile-friendly scan page for marking attendance
- **Attendance Records** — View, filter, and export attendance as CSV
- **Student Management** — Add and manage enrolled students
- **Subject Management** — Create custom subjects
- **Anti-Proxy Protection** — QR codes expire after set time, preventing sharing
- **Beautiful UI** — Modern dark theme with glassmorphism design

## 🛠️ Tech Stack

- **Frontend & Backend:** Next.js 14 (App Router)
- **Database:** PostgreSQL (Supabase)
- **ORM:** Prisma
- **Authentication:** JWT (JSON Web Tokens)
- **QR Generation:** qrcode npm package
- **Styling:** Vanilla CSS with glassmorphism design
- **Hosting:** Vercel (free)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- A Supabase account (free) for the database

### Installation
```bash
npm install
```

### Set up environment variables
Copy `.env.example` to `.env` and fill in your values:
```bash
cp .env.example .env
```

### Set up database
```bash
npx prisma db push
npm run seed
```

### Run development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Demo Login
- **Email:** admin@college.com
- **Password:** password123

## 📖 Deployment

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed step-by-step deployment instructions.

## 📁 Project Structure

```
src/
├── app/
│   ├── page.js              # Landing page
│   ├── login/               # Teacher login
│   ├── register/            # Teacher registration
│   ├── dashboard/           # Teacher dashboard (protected)
│   │   ├── generate/        # QR code generation
│   │   ├── attendance/      # View attendance
│   │   ├── students/        # Manage students
│   │   └── subjects/        # Manage subjects
│   ├── attend/[token]/      # Student scan page
│   └── api/                 # API routes
├── lib/
│   ├── prisma.js            # Database client
│   └── auth.js              # JWT authentication
└── middleware.js             # Route protection
```

## 👤 Authors

BCA Final Year Project
"# smart-attendance-system" 
