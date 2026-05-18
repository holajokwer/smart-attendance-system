'use client';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';

export default function JoinPage() {
  const { token } = useParams();
  const [invite, setInvite] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ rollNumber: '', name: '', department: '' });

  useEffect(() => {
    fetch(`/api/invites/${token}`)
      .then(r => r.json().then(d => ({ ok: r.ok, data: d })))
      .then(({ ok, data }) => {
        if (!ok) setError(data.error || 'Invalid link');
        else setInvite(data.invite);
      })
      .catch(() => setError('Failed to verify link'))
      .finally(() => setLoading(false));
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.rollNumber || !form.name || !form.department) return;
    setSubmitting(true); setError('');
    try {
      const res = await fetch('/api/students/self-register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, ...form }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error); setSubmitting(false); return; }
      setSuccess(true);
    } catch { setError('Something went wrong'); setSubmitting(false); }
  };

  if (loading) return (
    <div className="attend-page">
      <div className="attend-card"><div className="loading-center"><div className="spinner"></div></div></div>
    </div>
  );

  return (
    <div className="attend-page">
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
      <div className="attend-card" style={{ maxWidth: '460px' }}>
        {success ? (
          <div className="attend-success">
            <div className="checkmark">✅</div>
            <h2>Registration Successful!</h2>
            <p>You&apos;ve been registered. Your teacher can now take your attendance.</p>
            <p style={{ marginTop: '16px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Roll Number: <strong>{form.rollNumber.toUpperCase()}</strong>
            </p>
          </div>
        ) : error && !invite ? (
          <div className="attend-success">
            <div className="checkmark">❌</div>
            <h2 style={{ color: 'var(--accent-red)' }}>Link Invalid</h2>
            <p>{error}</p>
          </div>
        ) : (
          <>
            <div className="attend-header">
              <h1>📝 Student Registration</h1>
              <p className="attend-subject">Register for {invite?.teacher?.name}&apos;s class</p>
              <p className="attend-meta">{invite?.teacher?.department}</p>
            </div>
            {error && <div className="alert alert-error">⚠️ {error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Roll Number</label>
                <input className="form-input" placeholder="e.g. BCA2023001" required
                  value={form.rollNumber} onChange={e => setForm({...form, rollNumber: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input className="form-input" placeholder="e.g. Rahul Sharma" required
                  value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Department</label>
                <input className="form-input" placeholder="e.g. BCA" required
                  value={form.department} onChange={e => setForm({...form, department: e.target.value})} />
              </div>
              <button className="btn btn-primary btn-block btn-lg" disabled={submitting}>
                {submitting ? '⏳ Registering...' : '✨ Register Now'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
