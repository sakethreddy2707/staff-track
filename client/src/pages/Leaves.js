import React, { useState } from 'react';

const LEAVES = [
  { _id: '1', employee: { name: 'Arjun Kumar', role: 'DevOps Engineer' }, type: 'sick', days: 2, startDate: '2025-04-05', endDate: '2025-04-06', reason: 'Fever and cold', status: 'pending' },
  { _id: '2', employee: { name: 'Neha Desai', role: 'Marketing Manager' }, type: 'casual', days: 3, startDate: '2025-04-08', endDate: '2025-04-10', reason: 'Personal work', status: 'pending' },
  { _id: '3', employee: { name: 'Kiran Patel', role: 'Finance Analyst' }, type: 'earned', days: 5, startDate: '2025-04-14', endDate: '2025-04-18', reason: 'Family vacation', status: 'approved' },
  { _id: '4', employee: { name: 'Vikram Nair', role: 'Backend Engineer' }, type: 'sick', days: 3, startDate: '2025-03-28', endDate: '2025-03-30', reason: 'Medical procedure', status: 'approved' },
  { _id: '5', employee: { name: 'Rohan Verma', role: 'Sales Executive' }, type: 'casual', days: 1, startDate: '2025-03-25', endDate: '2025-03-25', reason: 'Personal errand', status: 'rejected' },
];

const TYPE_COLOR = { sick: { bg: '#FEE2E2', color: '#991B1B' }, casual: { bg: '#DBEAFE', color: '#1E40AF' }, earned: { bg: '#D1FAE5', color: '#065F46' }, maternity: { bg: '#FDF4FF', color: '#7E22CE' }, paternity: { bg: '#EDE9FE', color: '#5B21B6' }, unpaid: { bg: '#F3F4F6', color: '#374151' } };
const STATUS_COLOR = { pending: { bg: '#FEF3C7', color: '#92400E' }, approved: { bg: '#D1FAE5', color: '#065F46' }, rejected: { bg: '#FEE2E2', color: '#991B1B' }, cancelled: { bg: '#F3F4F6', color: '#374151' } };

export default function Leaves() {
  const [filter, setFilter] = useState('all');
  const [leaves, setLeaves] = useState(LEAVES);

  const displayed = filter === 'all' ? leaves : leaves.filter(l => l.status === filter);

  const handleAction = (id, action) => {
    setLeaves(prev => prev.map(l => l._id === id ? { ...l, status: action } : l));
  };

  return (
    <div className="container page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 600 }}>Leave Management</h2>
          <p style={{ color: '#6B7280', fontSize: 13, marginTop: 2 }}>{displayed.length} requests</p>
        </div>
        <button className="btn btn-primary">+ Apply Leave</button>
      </div>

      <div style={{ display: 'flex', gap: 6, marginBottom: '1rem' }}>
        {['all', 'pending', 'approved', 'rejected'].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{ padding: '5px 14px', borderRadius: 20, border: '1px solid', fontSize: 12, cursor: 'pointer', background: filter === f ? '#6366F1' : '#fff', color: filter === f ? '#fff' : '#6B7280', borderColor: filter === f ? '#6366F1' : '#E5E7EB', textTransform: 'capitalize' }}>{f}</button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {displayed.map(l => {
          const tc = TYPE_COLOR[l.type] || TYPE_COLOR.casual;
          const sc = STATUS_COLOR[l.status] || STATUS_COLOR.pending;
          return (
            <div key={l._id} className="card" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: '#EEF2FF', color: '#6366F1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600, flexShrink: 0 }}>
                {l.employee.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                  <span style={{ fontSize: 14, fontWeight: 500 }}>{l.employee.name}</span>
                  <span style={{ fontSize: 10, fontWeight: 600, padding: '1px 8px', borderRadius: 10, background: tc.bg, color: tc.color, textTransform: 'capitalize' }}>{l.type}</span>
                </div>
                <div style={{ fontSize: 12, color: '#9CA3AF' }}>{l.employee.role} · {l.startDate} to {l.endDate} ({l.days} days)</div>
                <div style={{ fontSize: 12, color: '#6B7280', marginTop: 2 }}>"{l.reason}"</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 10, background: sc.bg, color: sc.color, textTransform: 'capitalize' }}>{l.status}</span>
                {l.status === 'pending' && (
                  <div style={{ display: 'flex', gap: 4 }}>
                    <button onClick={() => handleAction(l._id, 'approved')} style={{ padding: '4px 12px', borderRadius: 6, border: 'none', background: '#D1FAE5', color: '#065F46', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>Approve</button>
                    <button onClick={() => handleAction(l._id, 'rejected')} style={{ padding: '4px 12px', borderRadius: 6, border: 'none', background: '#FEE2E2', color: '#991B1B', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>Reject</button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
