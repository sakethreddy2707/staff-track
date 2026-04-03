import React, { useState } from 'react';

const PAYROLL = [
  { _id: '1', employee: { name: 'Priya Sharma', role: 'Frontend Developer', dept: 'Engineering' }, basic: 70833, hra: 8500, allowances: 5000, deductions: 2000, tax: 8500, net: 73833, status: 'paid', month: 'March 2025' },
  { _id: '2', employee: { name: 'Rahul Mehta', role: 'Product Manager', dept: 'Product' }, basic: 91667, hra: 10000, allowances: 6000, deductions: 2500, tax: 11000, net: 94167, status: 'paid', month: 'March 2025' },
  { _id: '3', employee: { name: 'Anjali Singh', role: 'HR Specialist', dept: 'Human Resources' }, basic: 54167, hra: 6500, allowances: 3500, deductions: 1500, tax: 6500, net: 56167, status: 'processed', month: 'March 2025' },
  { _id: '4', employee: { name: 'Vikram Nair', role: 'Backend Engineer', dept: 'Engineering' }, basic: 76667, hra: 9200, allowances: 5500, deductions: 2200, tax: 9200, net: 79967, status: 'pending', month: 'March 2025' },
  { _id: '5', employee: { name: 'Sneha Iyer', role: 'UI/UX Designer', dept: 'Design' }, basic: 65000, hra: 7800, allowances: 4500, deductions: 1800, tax: 7800, net: 67700, status: 'pending', month: 'March 2025' },
];

const STATUS_COLOR = { paid: { bg: '#D1FAE5', color: '#065F46' }, processed: { bg: '#DBEAFE', color: '#1E40AF' }, pending: { bg: '#FEF3C7', color: '#92400E' } };

export default function Payroll() {
  const [filter, setFilter] = useState('all');
  const total = PAYROLL.reduce((sum, p) => sum + p.net, 0);
  const displayed = filter === 'all' ? PAYROLL : PAYROLL.filter(p => p.status === filter);

  return (
    <div className="container page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 600 }}>Payroll</h2>
          <p style={{ color: '#6B7280', fontSize: 13, marginTop: 2 }}>March 2025 · Total payout: <strong style={{ color: '#6366F1' }}>${total.toLocaleString()}</strong></p>
        </div>
        <button className="btn btn-primary">Process Payroll</button>
      </div>

      <div className="grid-3" style={{ marginBottom: '1.25rem' }}>
        {[
          { label: 'Total Payroll', val: `$${total.toLocaleString()}`, color: '#6366F1' },
          { label: 'Paid', val: PAYROLL.filter(p => p.status === 'paid').length, color: '#10B981' },
          { label: 'Pending', val: PAYROLL.filter(p => p.status === 'pending').length, color: '#F59E0B' },
        ].map(({ label, val, color }) => (
          <div key={label} className="card" style={{ borderTop: `3px solid ${color}` }}>
            <div style={{ fontSize: 22, fontWeight: 600, color }}>{val}</div>
            <div style={{ fontSize: 12, color: '#6B7280', marginTop: 2 }}>{label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 6, marginBottom: '1rem' }}>
        {['all', 'paid', 'processed', 'pending'].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{ padding: '5px 14px', borderRadius: 20, border: '1px solid', fontSize: 12, cursor: 'pointer', background: filter === f ? '#6366F1' : '#fff', color: filter === f ? '#fff' : '#6B7280', borderColor: filter === f ? '#6366F1' : '#E5E7EB', textTransform: 'capitalize' }}>{f}</button>
        ))}
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ background: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
              {['Employee', 'Basic', 'HRA', 'Allowances', 'Deductions', 'Tax', 'Net Salary', 'Status'].map(h => (
                <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontSize: 11, color: '#6B7280', fontWeight: 600, textTransform: 'uppercase', letterSpacing: .5 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {displayed.map(p => {
              const sc = STATUS_COLOR[p.status] || STATUS_COLOR.pending;
              return (
                <tr key={p._id} style={{ borderBottom: '1px solid #F3F4F6' }} onMouseEnter={e => e.currentTarget.style.background = '#FAFAFA'} onMouseLeave={e => e.currentTarget.style.background = ''}>
                  <td style={{ padding: '10px 14px' }}>
                    <div style={{ fontWeight: 500 }}>{p.employee.name}</div>
                    <div style={{ fontSize: 11, color: '#9CA3AF' }}>{p.employee.role}</div>
                  </td>
                  <td style={{ padding: '10px 14px' }}>${p.basic.toLocaleString()}</td>
                  <td style={{ padding: '10px 14px' }}>${p.hra.toLocaleString()}</td>
                  <td style={{ padding: '10px 14px' }}>${p.allowances.toLocaleString()}</td>
                  <td style={{ padding: '10px 14px', color: '#EF4444' }}>-${p.deductions.toLocaleString()}</td>
                  <td style={{ padding: '10px 14px', color: '#EF4444' }}>-${p.tax.toLocaleString()}</td>
                  <td style={{ padding: '10px 14px', fontWeight: 700, color: '#6366F1', fontSize: 14 }}>${p.net.toLocaleString()}</td>
                  <td style={{ padding: '10px 14px' }}><span style={{ fontSize: 10, fontWeight: 600, padding: '2px 8px', borderRadius: 10, background: sc.bg, color: sc.color, textTransform: 'capitalize' }}>{p.status}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
