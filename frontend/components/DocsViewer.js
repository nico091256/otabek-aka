'use client';
import { useState } from 'react';
import { t } from '../lib/i18n';

export default function DocsViewer({ docs, lang }) {
  const d = t[lang];
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);
  if (!docs || !docs.length) return null;
  return (
    <>
      <button type="button" onClick={() => { setIdx(0); setOpen(true); }} className="mt-6 inline-flex items-center gap-2 rounded-control border border-line-subtle bg-surface px-5 py-2.5 text-sm font-semibold text-emeraldBrand shadow-editorial transition hover:bg-emeraldBrand-soft">
        📄 {d.viewDocs} ({docs.length})
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-primary/60 p-4 backdrop-blur-sm" onClick={() => setOpen(false)}>
          <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-card border border-line-subtle bg-surface p-5 shadow-floating" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-ink-primary">{d.docsTitle}</h3>
              <button type="button" onClick={() => setOpen(false)} className="rounded-full border border-line-subtle px-3 py-1 text-xs font-semibold text-ink-primary hover:bg-cream-sand">{d.close}</button>
            </div>
            <img src={docs[idx]} alt={`${d.docsTitle} ${idx + 1}`} className="mt-4 w-full rounded-control border border-line-subtle" />
            {docs.length > 1 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {docs.map((u, i) => (
                  <button key={u} type="button" onClick={() => setIdx(i)} className={`overflow-hidden rounded-control border-2 ${i === idx ? 'border-coral' : 'border-transparent'}`}>
                    <img src={u} alt="" className="h-16 w-16 object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
