import React, { useState } from 'react';
import EmployeeCard from '../components/EmployeeCard';

const MOCK = [
  { _id: '1', firstName: 'Priya', lastName: 'Sharma', designation: 'Frontend Developer', department: { name: 'Engineering' }, salary: 85000, status: 'active', employeeId: 'EMP-001' },
  { _id: '2', firstName: 'Rahul', lastName: 'Mehta', designation: 'Product Manager', department: { name: 'Product' }, salary: 110000, status: 'active', employeeId: 'EMP-002' },
  { _id: '3', firstName: 'Anjali', lastName: 'Singh', designation: 'HR Specialist', department: { name: 'Human Resources' }, salary: 65000, status: 'active', employeeId: 'EMP-003' },
  { _id: '4', firstName: 'Vikram', lastName: 'Nair', designation: 'Backend Engineer', department: { name: 'Engineering' }, salary: 92000, status: 'on-leave', employeeId: 'EMP-004' },
  { _id: '5', firstName: 'Sneha', lastName: 'Iyer', designation: 'UI/UX Designer', department: { name: 'Design' }, salary: 78000, status: 'active', employeeId: 'EMP-005' },
  { _id: '6', firstName: 'Arjun', lastName: 'Kumar', designation: 'DevOps Engineer', department: { name: 'Engineering' }, salary: 98000, status: 'active', employeeId: 'EMP-006' },
  { _id: '7', firstName: 'Neha', lastName: 'Desai', designation: 'Marketing Manager', department: { name: 'Marketing' }, salary: 88000, status: 'active', employeeId: 'EMP-007' },
  { _id: '8', firstName: 'Kiran', lastName: 'Patel', designation: 'Finance Analyst', department: { name: 'Finance' }, salary: 72000, status: 'inactive', employeeId: 'EMP-008' },
  { _id: '9', firstName: 'Rohan', lastName: 'Verma', designation: 'Sales Executive', department: { name: 'Sales' }, salary: 55000, status: 'active', employeeId: 'EMP-009' },
];

const FILTERS = ['all', 'active', 'on-leave', 'inactive', 'terminated'];

export default function Employees() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const displayed = MOCK.filter(e =>
    (filter === 'all' || e.status === filter) &&
    (!search || `${e.firstName} ${e.lastName} ${e.designation} ${e.department?.name}`.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="container page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 600 }}>All Employees</h2>
          <p style={{ color: '#6B7280', fontSize: 13, marginTop: 2 }}>{displayed.length} employees</p>
        </div>
        <button className="btn btn-primary">+ Add Employee</button>
      </div>

      <input placeholder="Search by name, role, department..." value={search} onChange={e => setSearch(e.target.value)} style={{ maxWidth: 360, marginBottom: '1rem' }} />

      <div style={{ display: 'flex', gap: 6, marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        {FILTERS.map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{ padding: '5px 14px', borderRadius: 20, border: '1px solid', fontSize: 12, cursor: 'pointer', background: filter === f ? '#6366F1' : '#fff', color: filter === f ? '#fff' : '#6B7280', borderColor: filter === f ? '#6366F1' : '#E5E7EB', textTransform: 'capitalize' }}>{f.replace('-', ' ')}</button>
        ))}
      </div>

      <div className="grid-3">
        {displayed.map(e => <EmployeeCard key={e._id} employee={e} />)}
        {displayed.length === 0 && <p style={{ color: '#6B7280', gridColumn: '1/-1', textAlign: 'center', padding: '3rem 0' }}>No employees found.</p>}
      </div>
    </div>
  );
}
