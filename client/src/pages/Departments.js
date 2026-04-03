import React from 'react';

const DEPTS = [
  { _id: '1', name: 'Engineering', code: 'ENG', head: 'Vikram Nair', employees: 42, budget: 2500000, location: 'Bangalore' },
  { _id: '2', name: 'Product', code: 'PRD', head: 'Rahul Mehta', employees: 18, budget: 1200000, location: 'Bangalore' },
  { _id: '3', name: 'Design', code: 'DES', head: 'Sneha Iyer', employees: 12, budget: 800000, location: 'Mumbai' },
  { _id: '4', name: 'Human Resources', code: 'HR', head: 'Anjali Singh', employees: 10, budget: 600000, location: 'Bangalore' },
  { _id: '5', name: 'Finance', code: 'FIN', head: 'Kiran Patel', employees: 14, budget: 900000, location: 'Delhi' },
  { _id: '6', name: 'Marketing', code: 'MKT', head: 'Neha Desai', employees: 16, budget: 1100000, location: 'Mumbai' },
  { _id: '7', name: 'Sales', code: 'SLS', head: 'Rohan Verma', employees: 10, budget: 700000, location: 'Hyderabad' },
  { _id: '8', name: 'Operations', code: 'OPS', head: 'Arjun Kumar', employees: 6, budget: 400000, location: 'Bangalore' },
];

const COLORS = ['#6366F1', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4', '#EC4899', '#84CC16'];

export default function Departments() {
  return (
    <div className="container page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 600 }}>Departments</h2>
          <p style={{ color: '#6B7280', fontSize: 13, marginTop: 2 }}>{DEPTS.length} departments</p>
        </div>
        <button className="btn btn-primary">+ New Department</button>
      </div>

      <div className="grid-2">
        {DEPTS.map((d, i) => (
          <div key={d._id} className="card" style={{ borderLeft: `4px solid ${COLORS[i % COLORS.length]}`, cursor: 'pointer' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600 }}>{d.name}</div>
                <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 2 }}>{d.code} · {d.location}</div>
              </div>
              <span style={{ fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 10, background: COLORS[i % COLORS.length] + '20', color: COLORS[i % COLORS.length] }}>{d.employees} staff</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.75rem', borderTop: '1px solid #F3F4F6', fontSize: 12, color: '#6B7280' }}>
              <span>Head: <strong style={{ color: '#111827' }}>{d.head}</strong></span>
              <span>Budget: <strong style={{ color: '#111827' }}>${(d.budget / 1000000).toFixed(1)}M</strong></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
