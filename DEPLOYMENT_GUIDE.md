# 🚀 Deployment Guide — Smart Attendance System

This guide will help you deploy the Smart Attendance System **completely FREE** online. No coding knowledge needed — just follow each step carefully.

**What you'll set up:**
- **Supabase** → Free PostgreSQL database (stores all your data)
- **GitHub** → Stores your code online
- **Vercel** → Hosts your website for free

**Total time:** ~20-30 minutes

---

## Step 1: Create a GitHub Account & Repository

### 1.1 — Create GitHub Account (skip if you have one)
1. Go to [github.com](https://github.com)
2. Click **"Sign Up"**
3. Enter your email, create a password, choose a username
4. Verify your email

### 1.2 — Create a New Repository
1. Click the **"+"** button (top right) → **"New repository"**
2. Repository name: `smart-attendance-system`
3. Description: `Smart Attendance Management System using QR Code`
4. Keep it **Public**
5. Do NOT check "Add a README" (we already have one)
6. Click **"Create repository"**
7. **Keep this page open** — you'll need the commands shown

### 1.3 — Push Your Code to GitHub
Open **Command Prompt** or **PowerShell** in your project folder and run:

```bash
git add .
git commit -m "Initial commit - Smart Attendance System"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/smart-attendance-system.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

---

## Step 2: Set Up Supabase (Free Database)

### 2.1 — Create Supabase Account
1. Go to [supabase.com](https://supabase.com)
2. Click **"Start your project"**
3. Sign in with your **GitHub account** (easiest option)

### 2.2 — Create a New Project
1. Click **"New Project"**
2. Choose your organization (or create one)
3. Fill in:
   - **Project name:** `smart-attendance`
   - **Database password:** Choose a strong password (SAVE THIS — you'll need it!)
   - **Region:** Choose the one closest to India (e.g., "South Asia (Mumbai)")
4. Click **"Create new project"**
5. **Wait 2-3 minutes** for the project to be created

### 2.3 — Get Your Database Connection String
1. In your Supabase dashboard, click **"Project Settings"** (gear icon, bottom left)
2. Click **"Database"** in the left sidebar
3. Scroll down to **"Connection string"**
4. Select the **"URI"** tab
5. Copy the connection string — it looks like:
   ```
   postgresql://postgres.xxxxxxxxxxxx:[YOUR-PASSWORD]@aws-0-ap-south-1.pooler.supabase.com:6543/postgres
   ```
6. Replace `[YOUR-PASSWORD]` with the database password you chose in step 2.2
7. **IMPORTANT:** Add `?pgbouncer=true` at the end of the URL. Your final URL should look like:
   ```
   postgresql://postgres.xxxxxxxxxxxx:YourPassword@aws-0-ap-south-1.pooler.supabase.com:6543/postgres?pgbouncer=true
   ```

**Save this URL somewhere safe — you'll need it in Step 3.**

---

## Step 3: Deploy on Vercel (Free Hosting)

### 3.1 — Create Vercel Account
1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"**
3. Choose **"Continue with GitHub"** (sign in with your GitHub account)

### 3.2 — Import Your Project
1. Click **"Add New..."** → **"Project"**
2. Find your `smart-attendance-system` repository and click **"Import"**
3. **Framework Preset** should automatically detect **Next.js** ✅

### 3.3 — Add Environment Variables
This is the most important step! Click **"Environment Variables"** and add these one by one:

| Name | Value |
|------|-------|
| `DATABASE_URL` | Your Supabase connection string from Step 2.3 |
| `JWT_SECRET` | Any random string, e.g. `my-super-secret-key-123` |
| `NEXT_PUBLIC_BASE_URL` | Leave empty for now (we'll set it after deploy) |

### 3.4 — Deploy!
1. Click **"Deploy"**
2. Wait 2-3 minutes for the build to complete
3. You'll see a success screen with your live URL! 🎉
4. Your URL will be something like: `https://smart-attendance-system.vercel.app`

### 3.5 — Update the Base URL
1. In Vercel, go to your project → **"Settings"** → **"Environment Variables"**
2. Add/update `NEXT_PUBLIC_BASE_URL` with your actual Vercel URL (e.g., `https://smart-attendance-system.vercel.app`)
3. Go to **"Deployments"** tab → click the **"..."** on the latest deployment → **"Redeploy"**

---

## Step 4: Set Up the Database Tables

### 4.1 — Run Database Migration
After deployment, you need to create the database tables. Run this command in your project folder:

```bash
npx prisma db push
```

Make sure your `.env` file has the correct `DATABASE_URL` from Step 2.3.

### 4.2 — Create Demo Data (Optional)
To add a demo teacher account and sample students, run:

```bash
npm run seed
```

This creates:
- **Teacher login:** `admin@college.com` / `password123`
- 5 demo subjects
- 5 demo students

---

## Step 5: Test Your Deployment! 🎉

1. Open your Vercel URL in a browser
2. Click **"Teacher Login"**
3. Login with `admin@college.com` / `password123`
4. Go to **"Subjects"** → Add some subjects
5. Go to **"Students"** → Add some students
6. Go to **"Generate QR"** → Select a subject → Generate QR Code
7. **Scan the QR code with your phone** → Enter a roll number → Mark attendance!
8. Go back to **"Attendance"** → See the attendance record!

---

## Troubleshooting

### "Build failed" on Vercel
- Check that all environment variables are set correctly
- Make sure `DATABASE_URL` doesn't have `[YOUR-PASSWORD]` — replace it with your actual password

### "Database connection error"
- Make sure you added `?pgbouncer=true` at the end of your DATABASE_URL
- Check that your Supabase project is running (not paused)

### "QR code shows localhost"
- Make sure you set `NEXT_PUBLIC_BASE_URL` to your actual Vercel URL
- Redeploy after changing this variable

### Supabase project paused
- Free Supabase projects pause after 1 week of inactivity
- Go to Supabase dashboard and click "Restore" to unpause

---

## 📱 How to Use (for Demo/Viva)

1. **Teacher opens** the website on laptop → Logs in
2. **Teacher creates** a class session → QR code appears on screen
3. **Students scan** the QR code with their phone camera
4. **Students enter** their roll number and mark attendance
5. **Teacher views** attendance records and exports CSV

That's it! Your Smart Attendance System is live on the internet! 🎉
