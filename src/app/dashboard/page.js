'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [recentSessions, setRecentSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/stats').then(r => r.json()),
      fetch('/api/sessions?limit=5').then(r => r.json()),
    ]).then(([statsData, sessionsData]) => {
      setStats(statsData);
      setRecentSessions(sessionsData.sessions || []);
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-center"><div className="spinner"></div></div>;

  return (
    <div>
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Welcome back! Here&apos;s your attendance overview.</p>
      </div>

      <div className="stats-grid" style={{ marginBottom: '32px' }}>
        <div className="stat-card">
          <div className="stat-icon">📱</div>
          <div className="stat-value">{stats?.totalSessions || 0}</div>
          <div className="stat-label">Total Sessions</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-value">{stats?.totalStudents || 0}</div>
          <div className="stat-label">Total Students</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-value">{stats?.todayAttendance || 0}</div>
          <div className="stat-label">Today&apos;s Attendance</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📚</div>
          <div className="stat-value">{stats?.totalSubjects || 0}</div>
          <div className="stat-label">Active Subjects</div>
        </div>
      </div>

      <div className="toolbar">
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Recent Sessions</h2>
        <div className="toolbar-spacer"></div>
        <Link href="/dashboard/generate" className="btn btn-primary btn-sm">+ New Session</Link>
      </div>

      {recentSessions.length === 0 ? (
        <div className="empty-state glass-card">
          <div className="empty-icon">📱</div>
          <h3>No Sessions Yet</h3>
          <p>Generate your first QR code to start taking attendance.</p>
          <Link href="/dashboard/generate" className="btn btn-primary" style={{ marginTop: '16px' }}>
            Generate QR Code
          </Link>
        </div>
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Date</th>
                <th>Attendance</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentSessions.map(session => {
                const isExpired = new Date(session.expiresAt) < new Date();
                return (
                  <tr key={session.id}>
                    <td style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{session.subject?.name}</td>
                    <td>{new Date(session.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</td>
                    <td>
                      <span className="badge badge-info">{session._count?.attendance || 0} students</span>
                    </td>
                    <td>
                      <span className={`badge ${isExpired ? 'badge-danger' : 'badge-success'}`}>
                        {isExpired ? 'Expired' : 'Active'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
