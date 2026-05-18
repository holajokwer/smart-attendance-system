'use client';
import Link from 'next/link';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function HomePage() {
  return (
    <div className="landing-page">
      <div className="landing-bg">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>

      <div style={{ position: 'fixed', top: '20px', right: '20px', zIndex: 10, display: 'flex', gap: '8px' }}>
        <ThemeToggle />
        <Link href="/admin" className="btn btn-ghost btn-sm">🛡️ Admin</Link>
      </div>

      <div className="landing-content">
        <div className="landing-badge">📱 QR Code Based Attendance</div>
        <h1 className="landing-title">Smart Attendance Management System</h1>
        <p className="landing-subtitle">
          Digitize your classroom attendance with QR codes. Teachers generate, students scan —
          attendance marked in seconds. No more manual registers.
        </p>
        <div className="landing-actions">
          <Link href="/login" className="btn btn-primary btn-lg">
            🔐 Teacher Login
          </Link>
          <Link href="/register" className="btn btn-ghost btn-lg">
            ✨ Create Account
          </Link>
        </div>
      </div>

      <div className="features-section">
        <div className="feature-card">
          <div className="feature-icon">⚡</div>
          <h3>Instant QR Generation</h3>
          <p>Generate unique QR codes for each class session with built-in expiry timer. Share on projector and students scan instantly.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🛡️</div>
          <h3>Anti-Proxy Protection</h3>
          <p>Dynamic QR codes expire after a set time, preventing students from sharing codes with absent classmates.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">📊</div>
          <h3>Easy Tracking & Export</h3>
          <p>View attendance records anytime, filter by date or subject, and export to CSV for college records.</p>
        </div>
      </div>

      <footer style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: '24px', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
        <p>Smart Attendance System — BCA Final Year Project</p>
      </footer>
    </div>
  );
}
