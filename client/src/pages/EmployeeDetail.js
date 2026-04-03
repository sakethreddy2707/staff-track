import React from 'react';
import { useNavigate } from 'react-router-dom';

const MOCK = { _id: '1', firstName: 'Priya', lastName: 'Sharma', employeeId: 'EMP-001', designation: 'Frontend Developer', department: { name: 'Engineering', code: 'ENG' }, salary: 85000, status: 'active', employmentType: 'full-time', joinDate: '2023-06-01', email: 'priya.sharma@company.com', phone: '+91 98765 43210', address: 'Bangalore, Karnataka', skills: ['React', 'TypeScript', 'Node.js', 'AWS'], performance: 4 };

const STATUS_COLOR = { active: { bg: '#D1FAE5', color: '#065F46' }, 'on-leave': { bg: '#FEF3C7', color: '#92400E' }, inactive: { bg: '#F3F4F6', color: '#374151' }, terminated: { bg: '#FEE2E2', color: '#991B1B' } };

export default function EmployeeDetail() {
  const navigate = useNavigate();
  const e = MOCK;
  const s = STATUS_COLOR[e.status];
  const initials = `${e.firstName[0]}${e.lastName[0]}`;

  return (
    <div className="container page" style={{ maxWidth: 800 }}>
      <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: '#6B7280', fontSize: 13, cursor: 'pointer', marginBottom: '1rem', padding: 0 }}>← Back to Employees</button>

      <div className="card" style={{ marginBottom: '1rem' }}>
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
          <div style={{ width: 72, height: 72, borderRadius: 16, background: '#EEF2FF', color: '#6366F1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 600, flexShrink: 0 }}>{initials}</div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <h2 style={{ fontSize: 22, fontWeight: 600 }}>{e.firstName} {e.lastName}</h2>
                <p style={{ color: '#6B7280', fontSize: 14 }}>{e.designation} · {e.department?.name}</p>
                <p style={{ color: '#9CA3AF', fontSize: 12, marginTop: 2 }}>{e.employeeId}</p>
              </div>
              <span style={{ fontSize: 11, fontWeight: 600, padding: '4px 12px', borderRadius: 20, background: s.bg, color: s.color, textTransform: 'capitalize' }}>{e.status}</span>
            </div>
            <div style={{ display: 'flex', gap: 20, marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #F3F4F6' }}>
              {[['Salary', `$${e.salary?.toLocaleString()}/yr`], ['Type', e.employmentType], ['Joined', e.joinDate?.slice(0, 10)], ['Performance', '⭐'.repeat(e.performance)]].map(([label, val]) => (
                <div key={label}>
                  <div style={{ fontSize: 11, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: .5 }}>{label}</div>
                  <div style={{ fontSize: 13, fontWeight: 500, marginTop: 2, textTransform: 'capitalize' }}>{val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: '0.75rem' }}>Contact Info</h3>
          {[['Email', e.email], ['Phone', e.phone], ['Address', e.address]].map(([label, val]) => (
            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid #F9FAFB', fontSize: 13 }}>
              <span style={{ color: '#6B7280' }}>{label}</span>
              <span style={{ fontWeight: 500 }}>{val}</span>
            </div>
          ))}
        </div>
        <div className="card">
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: '0.75rem' }}>Skills</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {e.skills?.map(s => (
              <span key={s} style={{ fontSize: 12, padding: '4px 12px', borderRadius: 20, background: '#EEF2FF', color: '#6366F1', fontWeight: 500 }}>{s}</span>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginTop: '1rem' }}>
        <button className="btn btn-primary">Edit Employee</button>
        <button className="btn btn-outline">Request Leave</button>
        <button className="btn btn-outline">View Payroll</button>
      </div>
    </div>
  );
}
