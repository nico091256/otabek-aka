'use client';
import { useState } from 'react';
import { t } from '../lib/i18n';

const PRESETS = [10000, 50000, 100000];
const fmt = (n, lang) => new Intl.NumberFormat(lang === 'ru' ? 'ru-RU' : 'uz-UZ').format(n).replace(/\u00a0/g, ' ');

export default function QuickDonate({ lang, settings }) {
  const d = t[lang];
  const [amount, setAmount] = useState(50000);
  const [custom, setCustom] = useState('');
  const value = custom ? Number(custom.replace(/\D/g, '')) || 0 : amount;
  const link = (u) => (u ? u.replace('{amount}', String(value)) : '');
  const pays = [['Payme', settings.paymeUrl], ['Click', settings.clickUrl], ['Uzum', settings.uzumUrl]].filter(([, u]) => u);

  return (
    <div className="rounded-card border border-line-subtle bg-surface p-5 shadow-editorial sm:p-6">
      <div className="text-base font-bold text-ink-primary">{d.qdTitle}</div>
      <div className="mt-0.5 text-sm text-ink-secondary">{d.qdSub}</div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {PRESETS.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => { setAmount(p); setCustom(''); }}
            className={`tabular-nums rounded-control border px-2 py-3 text-sm font-semibold transition ${
              !custom && amount === p
                ? 'border-emeraldBrand bg-emeraldBrand text-white'
                : 'border-line-subtle bg-cream-sand text-ink-primary hover:border-emeraldBrand/50'
            }`}
          >
            {fmt(p, lang)}
          </button>
        ))}
      </div>
      <div className="mt-2 flex items-center gap-2 rounded-control border border-line-subtle bg-surface px-4 py-2.5 focus-within:border-emeraldBrand">
        <input
          inputMode="numeric"
          value={custom}
          onChange={(e) => setCustom(e.target.value.replace(/[^\d ]/g, ''))}
          placeholder={d.qdOther}
          aria-label={d.qdOther}
          className="tabular-nums m-0 w-full border-0 bg-transparent p-0 text-sm font-semibold text-ink-primary outline-none placeholder:text-ink-muted"
        />
        <span className="text-sm font-semibold text-ink-secondary">{d.cur}</span>
      </div>

      <div className="mt-4 space-y-2">
        {pays.map(([name, u], i) => (
          <a
            key={name}
            href={link(u)}
            target="_blank"
            rel="noreferrer"
            className={
              i === 0
                ? 'donate-btn tabular-nums w-full justify-center'
                : 'tabular-nums flex w-full items-center justify-center rounded-control border border-line-subtle bg-surface px-6 py-3 text-sm font-semibold text-emeraldBrand transition hover:bg-emeraldBrand-soft'
            }
          >
            {name} · {fmt(value, lang)} {d.cur}
          </a>
        ))}
        <a
          href="#donate"
          className={
            pays.length
              ? 'block pt-1 text-center text-xs font-semibold text-ink-secondary hover:underline'
              : 'donate-btn w-full justify-center'
          }
        >
          {d.qdCard}
        </a>
        {!pays.length && <p className="text-center text-xs text-ink-muted">{d.qdNoLink}</p>}
      </div>
    </div>
  );
}
