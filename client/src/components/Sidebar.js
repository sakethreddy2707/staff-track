import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const links = [
  { to: '/', label: 'Dashboard', icon: '◈' },
  { to: '/employees', label: 'Employees', icon: '◉' },
  { to: '/departments', label: 'Departments', icon: '▦' },
  { to: '/leaves', label: 'Leave Management', icon: '◷' },
  { to: '/payroll', label: 'Payroll', icon: '◎' },
];

export default function Sidebar() {
  const { pathname } = useLocation();
  return (
    <div style={{ width: 220, background: '#fff', borderRight: '1px solid #E5E7EB', display: 'flex', flexDirection: 'column', position: 'sticky', top: 0, height: '100vh' }}>
      <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #E5E7EB' }}>
        <div style={{ fontSize: 18, fontWeight: 600, color: '#6366F1' }}>Staff<span style={{ color: '#111827' }}>Track</span></div>
        <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 2 }}>HR Management System</div>
      </div>
      <nav style={{ padding: '1rem 0.75rem', flex: 1 }}>
        {links.map(l => {
          const active = pathname === l.to;
          return (
            <Link key={l.to} to={l.to} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 12px', borderRadius: 8, marginBottom: 2, fontSize: 13, fontWeight: active ? 600 : 400, color: active ? '#6366F1' : '#6B7280', background: active ? '#EEF2FF' : 'transparent', transition: 'all .15s' }}>
              <span style={{ fontSize: 14 }}>{l.icon}</span>
              {l.label}
            </Link>
          );
        })}
      </nav>
      <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid #E5E7EB' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 30, height: 30, borderRadius: '50%', background: '#EEF2FF', color: '#6366F1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600 }}>A</div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 500 }}>Admin</div>
            <div style={{ fontSize: 11, color: '#9CA3AF' }}>HR Manager</div>
          </div>
        </div>
      </div>
    </div>
  );
}
