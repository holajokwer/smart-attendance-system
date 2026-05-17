'use client';
import { useState, useEffect } from 'react';

export default function SubjectsPage() {
  const [subjects, setSubjects] = useState([]);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchSubjects = () => {
    setLoading(true);
    fetch('/api/subjects').then(r => r.json())
      .then(data => setSubjects(data.subjects || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchSubjects(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setError(''); setSuccess(''); setSaving(true);
    try {
      const res = await fetch('/api/subjects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed');
      setSuccess(`Subject "${name}" added!`);
      setName('');
      fetchSubjects();
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id, subjectName) => {
    if (!confirm(`Delete subject "${subjectName}"? This will also delete all related sessions.`)) return;
    await fetch(`/api/subjects?id=${id}`, { method: 'DELETE' });
    fetchSubjects();
  };

  return (
    <div>
      <div className="page-header">
        <h1>Manage Subjects</h1>
        <p>Add custom subjects for your classes.</p>
      </div>

      <div className="glass-card" style={{ maxWidth: '500px', marginBottom: '32px' }}>
        <h3 style={{ marginBottom: '20px', fontSize: '1.1rem' }}>➕ Add New Subject</h3>
        {error && <div className="alert alert-error">⚠️ {error}</div>}
        {success && <div className="alert alert-success">✅ {success}</div>}
        <form onSubmit={handleAdd} style={{ display: 'flex', gap: '12px' }}>
          <input type="text" className="form-input" placeholder="e.g. Data Structures"
            value={name} onChange={e => setName(e.target.value)} required style={{ flex: 1 }} />
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? '⏳' : '➕ Add'}
          </button>
        </form>
      </div>

      <h3 style={{ marginBottom: '16px', fontSize: '1.1rem' }}>Your Subjects ({subjects.length})</h3>
      {loading ? (
        <div className="loading-center"><div className="spinner"></div></div>
      ) : subjects.length === 0 ? (
        <div className="empty-state glass-card">
          <div className="empty-icon">📚</div>
          <h3>No Subjects Yet</h3>
          <p>Add your first subject above to start generating QR codes.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '16px' }}>
          {subjects.map(s => (
            <div key={s.id} className="glass-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px' }}>
              <div>
                <div style={{ fontWeight: 600, marginBottom: '4px' }}>{s.name}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {s._count?.sessions || 0} sessions
                </div>
              </div>
              <button onClick={() => handleDelete(s.id, s.name)} className="btn btn-danger btn-sm">🗑️</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
