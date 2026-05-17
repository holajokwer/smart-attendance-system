'use client';
import { useState, useEffect } from 'react';

export default function AttendancePage() {
  const [records, setRecords] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [filterSubject, setFilterSubject] = useState('');
  const [filterDate, setFilterDate] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchRecords = () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (filterSubject) params.set('subjectId', filterSubject);
    if (filterDate) params.set('date', filterDate);
    fetch(`/api/attendance?${params}`).then(r => r.json())
      .then(data => setRecords(data.records || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetch('/api/subjects').then(r => r.json()).then(data => setSubjects(data.subjects || []));
    fetchRecords();
  }, []);

  useEffect(() => { fetchRecords(); }, [filterSubject, filterDate]);

  const exportCSV = () => {
    const params = new URLSearchParams();
    if (filterSubject) params.set('subjectId', filterSubject);
    if (filterDate) params.set('date', filterDate);
    window.open(`/api/attendance/export?${params}`, '_blank');
  };

  return (
    <div>
      <div className="page-header">
        <h1>Attendance Records</h1>
        <p>View and export attendance data for all sessions.</p>
      </div>

      <div className="toolbar">
        <select className="form-select" value={filterSubject} onChange={e => setFilterSubject(e.target.value)}
          style={{ width: 'auto', minWidth: '180px' }}>
          <option value="">All Subjects</option>
          {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        <input type="date" className="form-input" value={filterDate} onChange={e => setFilterDate(e.target.value)}
          style={{ width: 'auto' }} />
        <div className="toolbar-spacer"></div>
        <button onClick={exportCSV} className="btn btn-accent btn-sm">📥 Export CSV</button>
      </div>

      {loading ? (
        <div className="loading-center"><div className="spinner"></div></div>
      ) : records.length === 0 ? (
        <div className="empty-state glass-card">
          <div className="empty-icon">📋</div>
          <h3>No Records Found</h3>
          <p>No attendance records match your filters.</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Student Name</th>
                <th>Subject</th>
                <th>Date</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {records.map(record => (
                <tr key={record.id}>
                  <td style={{ fontWeight: 600, color: 'var(--accent-cyan)' }}>{record.student?.rollNumber}</td>
                  <td style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{record.student?.name}</td>
                  <td>{record.session?.subject?.name}</td>
                  <td>{new Date(record.markedAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</td>
                  <td>{new Date(record.markedAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
