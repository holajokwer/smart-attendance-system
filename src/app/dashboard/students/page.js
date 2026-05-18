'use client';
import { useState, useEffect } from 'react';

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ rollNumber: '', name: '', department: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [inviteLink, setInviteLink] = useState('');
  const [inviteExpiry, setInviteExpiry] = useState('24');
  const [generatingLink, setGeneratingLink] = useState(false);
  const [copied, setCopied] = useState(false);

  const fetchStudents = () => {
    setLoading(true);
    fetch('/api/students').then(r => r.json())
      .then(data => setStudents(data.students || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchStudents(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setError(''); setSuccess(''); setSaving(true);
    try {
      const res = await fetch('/api/students', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed');
      setSuccess(`Student "${form.name}" added!`);
      setForm({ rollNumber: '', name: '', department: '' });
      fetchStudents();
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id, name) => {
    if (!confirm(`Delete student "${name}"?`)) return;
    await fetch(`/api/students?id=${id}`, { method: 'DELETE' });
    fetchStudents();
  };

  const generateInvite = async () => {
    setGeneratingLink(true); setCopied(false);
    try {
      const res = await fetch('/api/invites', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ expiryHours: parseInt(inviteExpiry) }),
      });
      const data = await res.json();
      if (res.ok) setInviteLink(data.link);
    } catch {} finally { setGeneratingLink(false); }
  };

  const copyLink = () => {
    navigator.clipboard.writeText(inviteLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
      <div className="page-header">
        <h1>Manage Students</h1>
        <p>Add students manually or share an invite link for self-registration.</p>
      </div>

      {/* Invite Link Section */}
      <div className="glass-card" style={{ marginBottom: '24px', borderColor: 'rgba(99,102,241,0.2)' }}>
        <h3 style={{ marginBottom: '16px', fontSize: '1.1rem' }}>🔗 Student Self-Registration Link</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '16px' }}>
          Generate a link and share it with students. They can register themselves — no need to add one by one!
        </p>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <div className="form-group" style={{ margin: 0, minWidth: '160px' }}>
            <label className="form-label">Link Expires In</label>
            <select className="form-select" value={inviteExpiry} onChange={e => setInviteExpiry(e.target.value)}>
              <option value="1">1 Hour</option>
              <option value="12">12 Hours</option>
              <option value="24">24 Hours</option>
              <option value="168">7 Days</option>
            </select>
          </div>
          <button className="btn btn-primary" onClick={generateInvite} disabled={generatingLink}>
            {generatingLink ? '⏳ Generating...' : '🔗 Generate Link'}
          </button>
        </div>
        {inviteLink && (
          <div style={{ marginTop: '16px', padding: '14px', background: 'rgba(99,102,241,0.08)',
            borderRadius: 'var(--radius-md)', border: '1px solid rgba(99,102,241,0.2)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <code style={{ flex: 1, fontSize: '0.8rem', color: 'var(--accent-cyan)', wordBreak: 'break-all',
                fontFamily: "'JetBrains Mono', monospace" }}>{inviteLink}</code>
              <button className="btn btn-accent btn-sm" onClick={copyLink}>
                {copied ? '✅ Copied!' : '📋 Copy'}
              </button>
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '8px' }}>
              Share this link on WhatsApp, email, or classroom group. Students can register themselves.
            </p>
          </div>
        )}
      </div>

      {/* Manual Add Section */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '32px' }}>
        <div className="glass-card">
          <h3 style={{ marginBottom: '20px', fontSize: '1.1rem' }}>➕ Add Manually</h3>
          {error && <div className="alert alert-error">⚠️ {error}</div>}
          {success && <div className="alert alert-success">✅ {success}</div>}
          <form onSubmit={handleAdd}>
            <div className="form-group">
              <label className="form-label">Roll Number</label>
              <input type="text" className="form-input" placeholder="e.g. BCA2023001"
                value={form.rollNumber} onChange={e => setForm({...form, rollNumber: e.target.value})} required />
            </div>
            <div className="form-group">
              <label className="form-label">Student Name</label>
              <input type="text" className="form-input" placeholder="e.g. Rahul Sharma"
                value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
            </div>
            <div className="form-group">
              <label className="form-label">Department</label>
              <input type="text" className="form-input" placeholder="e.g. BCA"
                value={form.department} onChange={e => setForm({...form, department: e.target.value})} required />
            </div>
            <button type="submit" className="btn btn-primary btn-block" disabled={saving}>
              {saving ? '⏳ Adding...' : '➕ Add Student'}
            </button>
          </form>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="glass-card" style={{ textAlign: 'center', padding: '32px' }}>
            <div style={{ fontSize: '3rem', marginBottom: '8px' }}>👨‍🎓</div>
            <div style={{ fontSize: '2.5rem', fontWeight: 800 }}>{students.length}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Students</div>
          </div>
        </div>
      </div>

      <h3 style={{ marginBottom: '16px', fontSize: '1.1rem' }}>All Students ({students.length})</h3>
      {loading ? (
        <div className="loading-center"><div className="spinner"></div></div>
      ) : students.length === 0 ? (
        <div className="empty-state glass-card">
          <div className="empty-icon">👥</div>
          <h3>No Students Yet</h3>
          <p>Generate an invite link above or add students manually.</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead><tr><th>Roll No</th><th>Name</th><th>Department</th><th>Action</th></tr></thead>
            <tbody>
              {students.map(s => (
                <tr key={s.id}>
                  <td style={{ fontWeight: 600, color: 'var(--accent-cyan)', fontFamily: "'JetBrains Mono', monospace" }}>{s.rollNumber}</td>
                  <td style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{s.name}</td>
                  <td>{s.department}</td>
                  <td><button onClick={() => handleDelete(s.id, s.name)} className="btn btn-danger btn-sm">🗑️</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
