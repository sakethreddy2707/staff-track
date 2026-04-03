import React from 'react';
import { useNavigate } from 'react-router-dom';

const stats = { total: 128, active: 112, onLeave: 9, newThisMonth: 5, departments: 8, openPositions: 12 };

const recentEmployees = [
  { id: '1', name: 'Priya Sharma', role: 'Frontend Developer', dept: 'Engineering', joined: 'Apr 1, 2025', status: 'active', color: '#6366F1' },
  { id: '2', name: 'Rahul Mehta', role: 'Product Manager', dept: 'Product', joined: 'Mar 28, 2025', status: 'active', color: '#10B981' },
  { id: '3', name: 'Anjali Singh', role: 'HR Specialist', dept: 'Human Resources', joined: 'Mar 20, 2025', status: 'active', color: '#F59E0B' },
  { id: '4', name: 'Vikram Nair', role: 'Backend Engineer', dept: 'Engineering', joined: 'Mar 15, 2025', status: 'on-leave', color: '#8B5CF6' },
];

const pendingLeaves = [
  { id: '1', name: 'Arjun Kumar', type: 'Sick Leave', days: 2, from: 'Apr 5', to: 'Apr 6' },
  { id: '2', name: 'Neha Desai', type: 'Casual Leave', days: 3, from: 'Apr 8', to: 'Apr 10' },
  { id: '3', name: 'Kiran Patel', type: 'Earned Leave', days: 5, from: 'Apr 14', to: 'Apr 18' },
];

const deptData = [
  { name: 'Engineering', count: 42, color: '#6366F1' },
  { name: 'Product', count: 18, color: '#10B981' },
  { name: 'Design', count: 12, color: '#F59E0B' },
  { name: 'HR', count: 10, color: '#EF4444' },
  { name: 'Finance', count: 14, color: '#8B5CF6' },
  { name: 'Marketing', count: 16, color: '#06B6D4' },
  { name: 'Sales', count: 10, color: '#EC4899' },
  { name: 'Operations', count: 6, color: '#84CC16' },
];

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="container page">
      <div className="grid-4" style={{ marginBottom: '1.5rem' }}>
        {[
          { val: stats.total, label: 'Total Employees', color: '#6366F1', bg: '#EEF2FF' },
          { val: stats.active, label: 'Active', color: '#10B981', bg: '#D1FAE5' },
          { val: stats.onLeave, label: 'On Leave', color: '#F59E0B', bg: '#FEF3C7' },
          { val: stats.newThisMonth, label: 'New This Month', color: '#8B5CF6', bg: '#EDE9FE' },
        ].map(({ val, label, color, bg }) => (
          <div key={label} className="card" style={{ borderTop: `3px solid ${color}` }}>
            <div style={{ fontSize: 28, fontWeight: 600, color }}>{val}</div>
            <div style={{ fontSize: 12, color: '#6B7280', marginTop: 2 }}>{label}</div>
          </div>
        ))}
      </div>

      <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: 15, fontWeight: 600 }}>Recent Hires</h3>
            <button className="btn btn-outline btn-sm" onClick={() => navigate('/employees')}>View all</button>
          </div>
          {recentEmployees.map(e => (
            <div key={e.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: '1px solid #F3F4F6' }}>
              <div style={{ width: 34, height: 34, borderRadius: 10, background: e.color + '20', color: e.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600, flexShrink: 0 }}>
                {e.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{e.name}</div>
                <div style={{ fontSize: 11, color: '#9CA3AF' }}>{e.role} · {e.dept}</div>
              </div>
              <div style={{ fontSize: 11, color: '#9CA3AF' }}>{e.joined}</div>
            </div>
          ))}
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: 15, fontWeight: 600 }}>Pending Leave Requests</h3>
            <button className="btn btn-outline btn-sm" onClick={() => navigate('/leaves')}>View all</button>
          </div>
          {pendingLeaves.map(l => (
            <div key={l.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: '1px solid #F3F4F6' }}>
              <div style={{ width: 34, height: 34, borderRadius: 10, background: '#FEF3C7', color: '#92400E', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600, flexShrink: 0 }}>
                {l.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{l.name}</div>
                <div style={{ fontSize: 11, color: '#9CA3AF' }}>{l.type} · {l.from} – {l.to} ({l.days}d)</div>
              </div>
              <div style={{ display: 'flex', gap: 4 }}>
                <button style={{ padding: '3px 10px', borderRadius: 6, border: 'none', background: '#D1FAE5', color: '#065F46', fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>✓</button>
                <button style={{ padding: '3px 10px', borderRadius: 6, border: 'none', background: '#FEE2E2', color: '#991B1B', fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>✕</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: '1rem' }}>Headcount by Department</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {deptData.map(d => (
            <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 12, color: '#6B7280', width: 100, flexShrink: 0 }}>{d.name}</span>
              <div style={{ flex: 1, height: 8, background: '#F3F4F6', borderRadius: 4, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${Math.round((d.count / stats.total) * 100)}%`, background: d.color, borderRadius: 4 }} />
              </div>
              <span style={{ fontSize: 12, fontWeight: 500, width: 30, textAlign: 'right' }}>{d.count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
