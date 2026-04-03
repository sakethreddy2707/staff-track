import React from 'react';
import { useLocation } from 'react-router-dom';

const titles = { '/': 'Dashboard', '/employees': 'Employees', '/departments': 'Departments', '/leaves': 'Leave Management', '/payroll': 'Payroll' };

export default function Navbar() {
  const { pathname } = useLocation();
  const title = titles[pathname] || 'Staff-Track';
  return (
    <div style={{ height: 60, background: '#fff', borderBottom: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 1.5rem' }}>
      <h1 style={{ fontSize: 18, fontWeight: 600, color: '#111827' }}>{title}</h1>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ fontSize: 12, color: '#6B7280' }}>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
        <button className="btn btn-primary btn-sm">+ Add Employee</button>
      </div>
    </div>
  );
}
