'use client';
import { useState } from 'react';
import ChildCard from './ChildCard';
import { t } from '../lib/i18n';

export default function ChildrenGrid({ children, lang }) {
  const d = t[lang];
  const [f, setF] = useState('all');
  const list = children.filter((c) => {
    if (f === 'active') return c.status !== 'funded';
    if (f === 'urgent') return c.urgent && c.status !== 'funded';
    if (f === 'funded') return c.status === 'funded';
    return true;
  });
  const tabs = [['all', d.fAll], ['active', d.fActive], ['urgent', d.fUrgent], ['funded', d.fFunded]];
  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        {tabs.map(([k, label]) => (
          <button key={k} className={`chip ${f === k ? 'on' : ''}`} onClick={() => setF(k)}>{label}</button>
        ))}
      </div>
      {list.length === 0 && <p className="muted">{d.noChildren}</p>}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c) => <ChildCard key={c.id} c={c} lang={lang} />)}
      </div>
    </div>
  );
}
