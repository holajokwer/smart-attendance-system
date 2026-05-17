'use client';
import { useState, useEffect, useRef } from 'react';

export default function GenerateQRPage() {
  const [subjects, setSubjects] = useState([]);
  const [subjectId, setSubjectId] = useState('');
  const [expiryMinutes, setExpiryMinutes] = useState(5);
  const [qrData, setQrData] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const timerRef = useRef(null);

  useEffect(() => {
    fetch('/api/subjects').then(r => r.json()).then(data => setSubjects(data.subjects || []));
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const generateQR = async () => {
    if (!subjectId) { setError('Please select a subject'); return; }
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subjectId, expiryMinutes }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to generate QR');
      setQrData(data);
      startTimer(new Date(data.session.expiresAt));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const startTimer = (expiresAt) => {
    if (timerRef.current) clearInterval(timerRef.current);
    const update = () => {
      const diff = Math.max(0, Math.floor((new Date(expiresAt) - new Date()) / 1000));
      setTimeLeft(diff);
      if (diff <= 0) clearInterval(timerRef.current);
    };
    update();
    timerRef.current = setInterval(update, 1000);
  };

  const formatTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div>
      <div className="page-header">
        <h1>Generate QR Code</h1>
        <p>Create a QR code for students to scan and mark attendance.</p>
      </div>

      {!qrData ? (
        <div className="glass-card" style={{ maxWidth: '500px' }}>
          {error && <div className="alert alert-error">⚠️ {error}</div>}

          {subjects.length === 0 ? (
            <div className="alert alert-warning">
              ⚠️ No subjects found. <a href="/dashboard/subjects">Add subjects first</a>.
            </div>
          ) : (
            <>
              <div className="form-group">
                <label className="form-label">Select Subject</label>
                <select className="form-select" value={subjectId} onChange={e => setSubjectId(e.target.value)}>
                  <option value="">-- Choose subject --</option>
                  {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">QR Code Expiry Time</label>
                <select className="form-select" value={expiryMinutes} onChange={e => setExpiryMinutes(Number(e.target.value))}>
                  <option value={1}>1 Minute</option>
                  <option value={2}>2 Minutes</option>
                  <option value={5}>5 Minutes</option>
                  <option value={10}>10 Minutes</option>
                  <option value={15}>15 Minutes</option>
                  <option value={30}>30 Minutes</option>
                </select>
              </div>
              <button onClick={generateQR} className="btn btn-primary btn-block btn-lg" disabled={loading}>
                {loading ? '⏳ Generating...' : '📱 Generate QR Code'}
              </button>
            </>
          )}
        </div>
      ) : (
        <div className="glass-card qr-container">
          <div style={{ marginBottom: '16px' }}>
            <span className="badge badge-info" style={{ fontSize: '0.9rem', padding: '6px 16px' }}>
              {qrData.session.subject?.name || 'Subject'}
            </span>
          </div>

          <div className="qr-wrapper" style={timeLeft <= 0 ? { opacity: 0.3, animation: 'none' } : {}}>
            <img src={qrData.qrImage} alt="QR Code for attendance" />
          </div>

          <div className={`qr-timer ${timeLeft <= 0 ? 'expired' : 'active'}`}>
            {timeLeft <= 0 ? '⏰ QR Code Expired' : `⏱️ ${formatTime(timeLeft)} remaining`}
          </div>

          <p className="qr-info">
            {timeLeft > 0
              ? 'Project this QR code on screen. Students scan with their phone camera.'
              : 'Generate a new QR code to continue taking attendance.'}
          </p>

          <button onClick={() => { setQrData(null); setTimeLeft(0); }} className="btn btn-ghost" style={{ marginTop: '20px' }}>
            🔄 Generate New QR Code
          </button>
        </div>
      )}
    </div>
  );
}
