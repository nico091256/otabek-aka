import Link from 'next/link';
import { t } from '../lib/i18n';
import { money, pct } from '../lib/format';

export default function ChildCard({ c, lang }) {
  const d = t[lang];
  const p = pct(c.raised, c.goal);
  const done = c.status === 'funded';
  return (
    <article className="group flex flex-col overflow-hidden rounded-card border border-line-subtle bg-surface shadow-editorial transition duration-300 hover:-translate-y-1 hover:shadow-editorial-hover">
      <Link href={`/${lang}/children/${c.slug}`} className="relative block">
        {c.image ? (
          <img src={c.image} alt={c.name} loading="lazy" className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" />
        ) : (
          <div className="flex h-56 w-full items-center justify-center bg-gradient-to-br from-emeraldBrand-soft to-coral-soft font-editorial text-6xl font-bold text-emeraldBrand/60">
            {c.name.trim().charAt(0).toUpperCase()}
          </div>
        )}
        <div className="absolute left-3 top-3 flex gap-2">
          {c.urgent && !done && <span className="rounded-full bg-coral px-3 py-1 text-xs font-semibold text-white shadow-sm">⚡ {d.urgent}</span>}
          {done && <span className="rounded-full bg-emeraldBrand px-3 py-1 text-xs font-semibold text-white shadow-sm">✓ {d.funded}</span>}
          {c.demo && <span className="rounded-full bg-ink-primary/80 px-3 py-1 text-xs font-semibold text-white">{d.demo}</span>}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-bold leading-tight text-ink-primary">
          <Link href={`/${lang}/children/${c.slug}`} style={{ color: 'inherit' }}>{c.name}</Link>
          <span className="tabular-nums ml-2 text-sm font-medium text-ink-secondary">{c.age} {d.yearsOld}{c.city ? ` · ${c.city}` : ''}</span>
        </h3>
        <p className="mt-2 text-sm font-semibold text-coral">{c.diagnosis}</p>

        <div className="mt-5">
          <div className={`progress ${done ? 'done' : ''}`}><i style={{ width: `${p}%` }} /></div>
          <div className="tabular-nums mt-2 flex items-baseline justify-between text-sm">
            <span><b className="text-base font-bold text-ink-primary">{money(c.raised, lang)}</b> <span className="text-ink-secondary">{d.cur} {d.raised}</span></span>
            <b className="text-emeraldBrand">{p}%</b>
          </div>
          <div className="tabular-nums text-xs text-ink-muted">{d.ofGoal}: {money(c.goal, lang)} {d.cur}</div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-2">
          <Link href={`/${lang}/children/${c.slug}`} className="text-sm font-semibold text-ink-secondary hover:text-emeraldBrand hover:underline">{d.readStory}</Link>
          {!done && <Link href={`/${lang}/children/${c.slug}#donate`} className="donate-btn sm">💛 {d.help}</Link>}
        </div>
      </div>
    </article>
  );
}
