'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error); setLoading(false); return; }
      router.push('/admin/dashboard');
    } catch { setError('Login failed'); setLoading(false); }
  };

  return (
    <div className="auth-page">
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
      <div className="auth-card">
        <h1>🔐 Admin Panel</h1>
        <p className="auth-subtitle">System administrator access</p>
        {error && <div className="alert alert-error">⚠️ {error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Admin Email</label>
            <input className="form-input" type="email" required value={email}
              onChange={e => setEmail(e.target.value)} placeholder="admin@admin.com" />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="form-input" type="password" required value={password}
              onChange={e => setPassword(e.target.value)} placeholder="••••••" />
          </div>
          <button className="btn btn-primary btn-block btn-lg" disabled={loading}>
            {loading ? '⏳ Signing in...' : '🔓 Admin Login'}
          </button>
        </form>
        <div className="auth-footer">
          <a href="/">← Back to Home</a>
        </div>
      </div>
    </div>
  );
}
