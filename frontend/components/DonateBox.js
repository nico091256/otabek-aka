'use client';
import { useState } from 'react';
import { t } from '../lib/i18n';

function Row({ label, value, copyLabel, copiedLabel }) {
  const [ok, setOk] = useState(false);
  if (!value) return null;
  return (
    <div className="flex items-center justify-between gap-3 border-b border-line-subtle py-3 last:border-0">
      <div>
        <div className="text-xs font-semibold uppercase tracking-wide text-ink-muted">{label}</div>
        <div className="tabular-nums text-base font-bold text-ink-primary">{value}</div>
      </div>
      <button
        type="button"
        onClick={() => { navigator.clipboard?.writeText(value); setOk(true); setTimeout(() => setOk(false), 1800); }}
        className="shrink-0 rounded-full border border-line-subtle bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink-primary transition hover:border-emeraldBrand"
      >
        {ok ? copiedLabel : copyLabel}
      </button>
    </div>
  );
}

export default function DonateBox({ lang, settings, childName }) {
  const d = t[lang];
  return (
    <div id="donate" className="scroll-mt-24 rounded-card border border-line-subtle bg-surface p-7 shadow-editorial">
      <h2 className="text-2xl font-bold text-ink-primary">💛 {childName ? d.donateFor : d.donateTitle}</h2>
      {childName ? (
        <p className="mt-1 text-sm text-ink-secondary">{d.donateHint} <b className="text-ink-primary">{childName}</b></p>
      ) : (
        <p className="mt-1 text-sm text-ink-secondary">{d.donateText}</p>
      )}

      {(settings.paymeUrl || settings.clickUrl || settings.uzumUrl) && (
        <div className="mt-4 flex flex-wrap gap-3">
          {settings.paymeUrl && <a href={settings.paymeUrl.replace('{amount}', '50000')} target="_blank" rel="noreferrer" className="donate-btn">Payme · {d.payOnline}</a>}
          {settings.clickUrl && <a href={settings.clickUrl.replace('{amount}', '50000')} target="_blank" rel="noreferrer" className="donate-btn">Click · {d.payOnline}</a>}
          {settings.uzumUrl && <a href={settings.uzumUrl.replace('{amount}', '50000')} target="_blank" rel="noreferrer" className="donate-btn">Uzum · {d.payOnline}</a>}
        </div>
      )}

      <div className="mt-5 rounded-control bg-cream-sand px-4">
        <Row label={d.cardL} value={settings.card} copyLabel={d.copy} copiedLabel={d.copied} />
        <Row label={d.ownerL} value={settings.cardOwner} copyLabel={d.copy} copiedLabel={d.copied} />
        <Row label="Bank" value={settings.bank} copyLabel={d.copy} copiedLabel={d.copied} />
        <Row label={d.phoneL} value={settings.phone} copyLabel={d.copy} copiedLabel={d.copied} />
      </div>
    </div>
  );
}
