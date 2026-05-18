'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('teachers');
  const router = useRouter();

  useEffect(() => {
    fetch('/api/admin/data')
      .then(r => { if (!r.ok) { router.push('/admin'); return null; } return r.json(); })
      .then(d => { if (d) setData(d); })
      .finally(() => setLoading(false));
  }, [router]);

  const logout = () => {
    document.cookie = 'admin-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    router.push('/admin');
  };

  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="spinner"></div>
    </div>
  );
  if (!data) return null;

  return (
    <div style={{ minHeight: '100vh', padding: '32px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 700, letterSpacing: '-0.02em' }}>🛡️ Admin Panel</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>System overview — all teachers and students</p>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={logout}>🚪 Logout</button>
      </div>

      <div className="stats-grid" style={{ marginBottom: '32px' }}>
        <div className="stat-card">
          <div className="stat-icon">👨‍🏫</div>
          <div className="stat-value">{data.teachers.length}</div>
          <div className="stat-label">Teachers</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">👨‍🎓</div>
          <div className="stat-value">{data.students.length}</div>
          <div className="stat-label">Students</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-value">{data.totalSessions}</div>
          <div className="stat-label">Sessions</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-value">{data.totalAttendance}</div>
          <div className="stat-label">Attendance</div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
        <button className={`btn ${tab === 'teachers' ? 'btn-primary' : 'btn-ghost'} btn-sm`}
          onClick={() => setTab('teachers')}>👨‍🏫 Teachers ({data.teachers.length})</button>
        <button className={`btn ${tab === 'students' ? 'btn-primary' : 'btn-ghost'} btn-sm`}
          onClick={() => setTab('students')}>👨‍🎓 Students ({data.students.length})</button>
      </div>

      <div className="table-container">
        {tab === 'teachers' ? (
          <table className="data-table">
            <thead>
              <tr><th>Name</th><th>Email</th><th>Department</th><th>Subjects</th><th>Sessions</th><th>Joined</th></tr>
            </thead>
            <tbody>
              {data.teachers.map(t => (
                <tr key={t.id}>
                  <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{t.name}</td>
                  <td>{t.email}</td>
                  <td>{t.department}</td>
                  <td><span className="badge badge-info">{t._count.subjects}</span></td>
                  <td><span className="badge badge-success">{t._count.sessions}</span></td>
                  <td>{new Date(t.createdAt).toLocaleDateString('en-IN')}</td>
                </tr>
              ))}
              {data.teachers.length === 0 && (
                <tr><td colSpan={6} style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>No teachers registered yet</td></tr>
              )}
            </tbody>
          </table>
        ) : (
          <table className="data-table">
            <thead>
              <tr><th>Roll Number</th><th>Name</th><th>Department</th><th>Joined</th></tr>
            </thead>
            <tbody>
              {data.students.map(s => (
                <tr key={s.id}>
                  <td style={{ color: 'var(--accent-cyan)', fontFamily: "'JetBrains Mono', monospace", fontWeight: 500 }}>{s.rollNumber}</td>
                  <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{s.name}</td>
                  <td>{s.department}</td>
                  <td>{new Date(s.createdAt).toLocaleDateString('en-IN')}</td>
                </tr>
              ))}
              {data.students.length === 0 && (
                <tr><td colSpan={4} style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>No students registered yet</td></tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
