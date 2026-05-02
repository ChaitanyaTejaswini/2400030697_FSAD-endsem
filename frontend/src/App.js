import React, { useState, useEffect } from 'react';

const API = 'http://localhost:8080/api/payments';

export default function App() {
  const [payments, setPayments] = useState([]);
  const [form, setForm] = useState({ name: '', date: '', status: '', amount: '', method: '' });
  const [deleteId, setDeleteId] = useState('');
  const [msg, setMsg] = useState('');

  const fetchAll = () => fetch(API).then(r => r.json()).then(setPayments);

  useEffect(() => { fetchAll(); }, []);

  const handleInsert = async (e) => {
    e.preventDefault();
    const res = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, amount: parseFloat(form.amount) })
    });
    if (res.ok) { setMsg('Payment inserted!'); setForm({ name: '', date: '', status: '', amount: '', method: '' }); fetchAll(); }
  };

  const handleDelete = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API}/${deleteId}`, { method: 'DELETE' });
    const text = await res.text();
    setMsg(text);
    setDeleteId('');
    fetchAll();
  };

  return (
    <div style={{ maxWidth: 700, margin: '30px auto', fontFamily: 'Arial' }}>
      <h2>💳 Payment Manager</h2>

      {/* Insert Form */}
      <h3>Insert Payment</h3>
      <form onSubmit={handleInsert} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {['name', 'date', 'status', 'amount', 'method'].map(f => (
          <input key={f} type={f === 'date' ? 'date' : f === 'amount' ? 'number' : 'text'}
            placeholder={f.charAt(0).toUpperCase() + f.slice(1)}
            value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })}
            required style={{ padding: 8 }} />
        ))}
        <button type="submit" style={{ padding: 8, background: '#4CAF50', color: '#fff', border: 'none', cursor: 'pointer' }}>Insert</button>
      </form>

      {/* Delete Form */}
      <h3>Delete Payment by ID</h3>
      <form onSubmit={handleDelete} style={{ display: 'flex', gap: 8 }}>
        <input type="number" placeholder="Enter ID" value={deleteId}
          onChange={e => setDeleteId(e.target.value)} required style={{ padding: 8, flex: 1 }} />
        <button type="submit" style={{ padding: 8, background: '#f44336', color: '#fff', border: 'none', cursor: 'pointer' }}>Delete</button>
      </form>

      {msg && <p style={{ color: 'green', fontWeight: 'bold' }}>{msg}</p>}

      {/* Payments Table */}
      <h3>All Payments</h3>
      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead style={{ background: '#f0f0f0' }}>
          <tr>{['ID', 'Name', 'Date', 'Status', 'Amount', 'Method'].map(h => <th key={h}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {payments.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td><td>{p.name}</td><td>{p.date}</td>
              <td>{p.status}</td><td>₹{p.amount}</td><td>{p.method}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
