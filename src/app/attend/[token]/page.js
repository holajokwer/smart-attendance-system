'use client';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';

export default function AttendPage() {
  const { token } = useParams();
  const [session, setSession] = useState(null);
  const [rollNumber, setRollNumber] = useState('');
  const [student, setStudent] = useState(null);
  const [status, setStatus] = useState('loading'); // loading, ready, expired, success, error, already
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch(`/api/sessions/${token}`)
      .then(r => r.json())
      .then(data => {
        if (data.error) {
          setStatus(data.error === 'Session expired' ? 'expired' : 'error');
          setError(data.error);
          return;
        }
        setSession(data.session);
        setStatus('ready');
      })
      .catch(() => { setStatus('error'); setError('Failed to load session'); });
  }, [token]);

  const lookupStudent = async () => {
    if (!rollNumber.trim()) return;
    try {
      const res = await fetch(`/api/students/lookup?rollNumber=${encodeURIComponent(rollNumber.trim())}`);
      const data = await res.json();
      if (res.ok && data.student) {
        setStudent(data.student);
        setError('');
      } else {
        setStudent(null);
        setError('Student not found. Check your roll number.');
      }
    } catch {
      setError('Failed to look up student');
    }
  };

  const markAttendance = async () => {
    if (!student) return;
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/attendance/mark', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token,
          studentId: student.id,
          deviceInfo: navigator.userAgent,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.error === 'Attendance already marked') { setStatus('already'); return; }
        throw new Error(data.error || 'Failed');
      }
      setStatus('success');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (status === 'loading') {
    return (
      <div className="attend-page">
        <div className="attend-card" style={{ textAlign: 'center' }}>
          <div className="loading-center"><div className="spinner"></div></div>
          <p style={{ color: 'var(--text-muted)', marginTop: '16px' }}>Loading session...</p>
        </div>
      </div>
    );
  }

  if (status === 'expired') {
    return (
      <div className="attend-page">
        <div className="attend-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', marginBottom: '16px' }}>⏰</div>
          <h2 style={{ color: 'var(--accent-red)', marginBottom: '8px' }}>Session Expired</h2>
          <p style={{ color: 'var(--text-secondary)' }}>This QR code has expired. Ask your teacher to generate a new one.</p>
        </div>
      </div>
    );
  }

  if (status === 'error' && !session) {
    return (
      <div className="attend-page">
        <div className="attend-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', marginBottom: '16px' }}>❌</div>
          <h2 style={{ color: 'var(--accent-red)', marginBottom: '8px' }}>Invalid Session</h2>
          <p style={{ color: 'var(--text-secondary)' }}>{error || 'This QR code is not valid.'}</p>
        </div>
      </div>
    );
  }

  if (status === 'success') {
    return (
      <div className="attend-page">
        <div className="attend-card attend-success">
          <div className="checkmark">✅</div>
          <h2>Attendance Marked!</h2>
          <p>Your attendance for <strong>{session?.subject?.name}</strong> has been recorded.</p>
          <p style={{ marginTop: '12px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            {student?.name} • {student?.rollNumber}
          </p>
        </div>
      </div>
    );
  }

  if (status === 'already') {
    return (
      <div className="attend-page">
        <div className="attend-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', marginBottom: '16px' }}>ℹ️</div>
          <h2 style={{ color: 'var(--accent-cyan)', marginBottom: '8px' }}>Already Marked</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Your attendance for this session was already recorded.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="attend-page">
      <div className="orb orb-1" style={{ width: '300px', height: '300px', background: '#667eea', top: '-80px', right: '-80px', position: 'absolute', borderRadius: '50%', filter: 'blur(80px)', opacity: 0.3 }}></div>
      <div className="attend-card">
        <div className="attend-header">
          <h1>📱 Mark Attendance</h1>
          <div className="attend-subject">{session?.subject?.name}</div>
          <div className="attend-meta">
            Teacher: {session?.teacher?.name} • {new Date(session?.createdAt).toLocaleDateString('en-IN')}
          </div>
        </div>

        {error && <div className="alert alert-error" style={{ fontSize: '0.85rem' }}>⚠️ {error}</div>}

        <div className="form-group">
          <label className="form-label">Enter Your Roll Number</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input type="text" className="form-input" placeholder="e.g. BCA2023001"
              value={rollNumber} onChange={e => setRollNumber(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && lookupStudent()} />
            <button onClick={lookupStudent} className="btn btn-accent btn-sm">Find</button>
          </div>
        </div>

        {student && (
          <div className="glass-card" style={{ padding: '16px', marginBottom: '20px', background: 'rgba(0,230,118,0.05)', border: '1px solid rgba(0,230,118,0.2)' }}>
            <div style={{ fontWeight: 600, marginBottom: '4px' }}>{student.name}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              {student.rollNumber} • {student.department}
            </div>
          </div>
        )}

        {student && (
          <button onClick={markAttendance} className="btn btn-success btn-block btn-lg" disabled={submitting}>
            {submitting ? '⏳ Marking...' : '✅ Confirm & Mark Attendance'}
          </button>
        )}
      </div>
    </div>
  );
}
