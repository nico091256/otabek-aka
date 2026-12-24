'use client';
import { useState } from 'react';
import { t } from '../../../lib/i18n';

export default function AskPage({ params }) {
  const d = t[params.lang];
  const [f, setF] = useState({ name: '', contact: '', message: '' });
  const [status, setStatus] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    const r = await fetch('/api/questions', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) });
    if (r.ok) { setStatus('ok'); setF({ name: '', contact: '', message: '' }); } else setStatus('err');
  };

  return (
    <div className="container" style={{ padding: '32px 20px', maxWidth: 600 }}>
      <h1>{d.askTitle}</h1>
      <p className="muted">{d.askNote}</p>
      <form onSubmit={submit}>
        <label>{d.name}</label>
        <input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        <label>{d.contact}</label>
        <input value={f.contact} onChange={(e) => setF({ ...f, contact: e.target.value })} />
        <label>{d.message}</label>
        <textarea rows={5} required minLength={5} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
        <button className="btn primary" type="submit">{d.send}</button>
      </form>
      {status === 'ok' && <p style={{ color: 'green' }}>{d.sent}</p>}
      {status === 'err' && <p style={{ color: 'red' }}>{d.error}</p>}
    </div>
  );
}


