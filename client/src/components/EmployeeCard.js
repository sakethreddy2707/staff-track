import React from 'react';
import { useNavigate } from 'react-router-dom';

const STATUS = { active: { bg: '#D1FAE5', color: '#065F46' }, inactive: { bg: '#F3F4F6', color: '#374151' }, 'on-leave': { bg: '#FEF3C7', color: '#92400E' }, terminated: { bg: '#FEE2E2', color: '#991B1B' } };
const COLORS = ['#6366F1', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4'];

export default function EmployeeCard({ employee }) {
  const navigate = useNavigate();
  const s = STATUS[employee.status] || STATUS.active;
  const initials = `${employee.firstName?.[0] || ''}${employee.lastName?.[0] || ''}`;
  const color = COLORS[employee.firstName?.charCodeAt(0) % COLORS.length] || COLORS[0];

  return (
    <div onClick={() => navigate(`/employees/${employee._id}`)} className="card" style={{ cursor: 'pointer', transition: 'transform .15s, box-shadow .15s' }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.08)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 12 }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: color + '20', color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 600, flexShrink: 0 }}>{initials}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 1 }}>{employee.firstName} {employee.lastName}</div>
          <div style={{ fontSize: 12, color: '#6B7280', marginBottom: 4 }}>{employee.designation}</div>
          <span style={{ fontSize: 10, fontWeight: 600, padding: '2px 8px', borderRadius: 10, background: s.bg, color: s.color, textTransform: 'capitalize' }}>{employee.status}</span>
        </div>
      </div>
      <div style={{ borderTop: '1px solid #F3F4F6', paddingTop: 10, display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#6B7280' }}>
        <span>{employee.department?.name || 'No dept'}</span>
        <span style={{ fontWeight: 500, color: '#111827' }}>${employee.salary?.toLocaleString()}/yr</span>
      </div>
    </div>
  );
}
