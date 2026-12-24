import Link from 'next/link';
import { t } from '../lib/i18n';

export default function TrustBento({ lang, reportSlug }) {
  const d = t[lang];
  const b = d.bento;
  return (
    <section>
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <div className="eyebrow">{d.trustTitle}</div>
        <h2 className="section-title mt-2">{b.title}</h2>
      </div>

      <div className="grid gap-5 lg:grid-cols-6 lg:grid-rows-2">
        {/* Hujjat preview */}
        <div className="relative overflow-hidden rounded-card border border-line-subtle bg-cream-sand p-7 shadow-editorial lg:col-span-3 lg:row-span-2">
          <div className="text-xs font-bold uppercase tracking-widest text-coral">{b.docSample}</div>
          <h3 className="mt-1 text-2xl font-bold text-ink-primary">{b.docTitle}</h3>
          <p className="mt-2 max-w-prose text-sm text-ink-secondary">{b.docSub}</p>
          <div className="relative mx-auto mt-6 max-w-sm rotate-[-2deg] rounded-card border border-line-subtle bg-surface p-5 shadow-floating">
            <div className="flex items-center justify-between border-b border-dashed border-line-subtle pb-3">
              <div className="h-3 w-24 rounded-full bg-emeraldBrand-soft" />
              <span className="rounded-full bg-emeraldBrand-soft px-3 py-1 text-xs font-bold text-emeraldBrand">✓ {b.verified}</span>
            </div>
            <div className="mt-4 space-y-3">
              {b.docLines.map((l) => (
                <div key={l} className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-coral" />
                  <div className="text-sm font-medium text-ink-secondary">{l}</div>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-end justify-between">
              <div className="space-y-1.5"><div className="h-2 w-28 rounded-full bg-cream-sand" /><div className="h-2 w-20 rounded-full bg-surface-subtle" /></div>
              <div className="flex h-14 w-14 rotate-12 items-center justify-center rounded-full border-2 border-emeraldBrand/60 text-[10px] font-bold uppercase leading-tight text-emeraldBrand/80">OK<br />✓</div>
            </div>
          </div>
        </div>

        {/* Pul oqimi */}
        <div className="rounded-card border border-line-subtle bg-surface p-7 shadow-editorial lg:col-span-3">
          <h3 className="text-xl font-bold text-ink-primary">{b.flowTitle}</h3>
          <div className="mt-5 flex items-center justify-between gap-2 text-center text-sm font-semibold">
            {[b.flowYou, b.flowFund, b.flowClinic].map((x, i) => (
              <div key={x} className="contents">
                <div className={`flex-1 rounded-control px-3 py-4 ${i === 2 ? 'bg-emeraldBrand text-white' : i === 1 ? 'bg-coral-soft text-coral' : 'bg-emeraldBrand-soft text-emeraldBrand'}`}>{x}</div>
                {i < 2 && <span className="text-xl text-coral">→</span>}
              </div>
            ))}
          </div>
          <p className="mt-4 max-w-prose text-sm text-ink-secondary">{b.flowD}</p>
        </div>

        {/* 100% */}
        <div className="relative overflow-hidden rounded-card bg-emeraldBrand p-7 text-white shadow-editorial lg:col-span-1">
          <div className="tabular-nums text-5xl font-bold">{b.big}</div>
          <p className="mt-2 text-sm text-emeraldBrand-soft">{b.bigD}</p>
        </div>

        {/* Hisobot */}
        <div className="flex flex-col rounded-card border border-line-subtle bg-surface p-7 shadow-editorial lg:col-span-2">
          <h3 className="text-lg font-bold text-ink-primary">{b.repTitle}</h3>
          <p className="mt-2 max-w-prose text-sm text-ink-secondary">{b.repD}</p>
          <Link
            href={reportSlug ? `/${lang}/articles/${reportSlug}` : `/${lang}#articles`}
            className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-emeraldBrand hover:underline"
          >
            📄 {b.repBtn} →
          </Link>
        </div>
      </div>
    </section>
  );
}
