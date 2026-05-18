'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function DashboardLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [teacher, setTeacher] = useState(null);

  useEffect(() => {
    fetch('/api/auth/me').then(res => {
      if (!res.ok) { router.push('/login'); return; }
      return res.json();
    }).then(data => { if (data) setTeacher(data.teacher); });
  }, [router]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
  };

  const navLinks = [
    { href: '/dashboard', label: 'Dashboard', icon: '📊' },
    { href: '/dashboard/generate', label: 'Generate QR', icon: '📱' },
    { href: '/dashboard/attendance', label: 'Attendance', icon: '📋' },
    { href: '/dashboard/students', label: 'Students', icon: '👥' },
    { href: '/dashboard/subjects', label: 'Subjects', icon: '📚' },
  ];

  return (
    <div className="dashboard-layout">
      <button className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
        {sidebarOpen ? '✕' : '☰'}
      </button>
      {sidebarOpen && <div className="sidebar-overlay open" onClick={() => setSidebarOpen(false)}></div>}

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <h2>📱 Smart Attendance</h2>
          <p>QR Code System</p>
        </div>
        <nav className="sidebar-nav">
          {navLinks.map(link => (
            <Link key={link.href} href={link.href}
              className={`nav-link ${pathname === link.href ? 'active' : ''}`}
              onClick={() => setSidebarOpen(false)}>
              <span className="nav-icon">{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="sidebar-footer">
          {teacher && (
            <div className="teacher-name">👤 {teacher.name}</div>
          )}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '0' }}>
            <ThemeToggle />
            <button onClick={handleLogout} className="btn btn-ghost btn-sm" style={{ flex: 1 }}>
              🚪 Logout
            </button>
          </div>
        </div>
      </aside>

      <main className="dashboard-main">
        {children}
      </main>
    </div>
  );
}
