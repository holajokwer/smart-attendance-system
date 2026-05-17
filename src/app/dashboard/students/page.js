'use client';
import { useState, useEffect } from 'react';

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ rollNumber: '', name: '', department: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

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
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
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

  return (
    <div>
      <div className="page-header">
        <h1>Manage Students</h1>
        <p>Add and manage students who can mark attendance.</p>
      </div>

      <div className="glass-card" style={{ maxWidth: '500px', marginBottom: '32px' }}>
        <h3 style={{ marginBottom: '20px', fontSize: '1.1rem' }}>➕ Add New Student</h3>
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

      <h3 style={{ marginBottom: '16px', fontSize: '1.1rem' }}>All Students ({students.length})</h3>
      {loading ? (
        <div className="loading-center"><div className="spinner"></div></div>
      ) : students.length === 0 ? (
        <div className="empty-state glass-card">
          <div className="empty-icon">👥</div>
          <h3>No Students Yet</h3>
          <p>Add students using the form above.</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead><tr><th>Roll No</th><th>Name</th><th>Department</th><th>Action</th></tr></thead>
            <tbody>
              {students.map(s => (
                <tr key={s.id}>
                  <td style={{ fontWeight: 600, color: 'var(--accent-cyan)' }}>{s.rollNumber}</td>
                  <td style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{s.name}</td>
                  <td>{s.department}</td>
                  <td>
                    <button onClick={() => handleDelete(s.id, s.name)} className="btn btn-danger btn-sm">🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
