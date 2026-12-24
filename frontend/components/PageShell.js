'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import SmaShell from './SmaShell';
import { findRouteMeta, normPath } from '../config/navigation';

const PRESETS = [25000, 50000, 100000, 250000];
const fmt = (n) => new Intl.NumberFormat('ru-RU').format(n).replace(/\u00a0/g, ' ');

function HelpDonateBlock() {
  const [amount, setAmount] = useState(100000);
  const [custom, setCustom] = useState('');
  const [provider, setProvider] = useState('payme');
  const [msg, setMsg] = useState('');
  const active = amount !== null ? amount : Number(custom.replace(/\D/g, '')) || 0;

  const submit = async (e) => {
    e.preventDefault();
    if (active < 5000) return setMsg('Минимальная сумма — 5 000 сум.');
    const r = await fetch('/api/donations/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: active, provider, frequency: 'once', recipientId: 'general' })
    });
    const d = await r.json();
    if (!r.ok || !d.checkoutUrl) return setMsg(d.error || 'Ошибка создания платежа.');
    window.location.href = d.checkoutUrl;
  };

  return (
    <form onSubmit={submit} className="max-w-lg space-y-4 rounded-card border border-gray-200 bg-white p-6 shadow-editorial">
      <h2 className="text-xl font-bold text-indigoBrand">Онлайн-пожертвование</h2>
      <div className="grid grid-cols-2 gap-2">
        {PRESETS.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => { setAmount(p); setCustom(''); }}
            className={`tabular-nums rounded-xl border py-2.5 text-sm font-bold ${
              amount === p ? 'border-indigoBrand bg-indigoBrand-soft text-indigoBrand' : 'border-gray-200 text-slateDark'
            }`}
          >
            {fmt(p)} сум
          </button>
        ))}
      </div>
      <input
        type="text"
        inputMode="numeric"
        value={custom}
        onChange={(e) => { setAmount(null); setCustom(e.target.value.replace(/\D/g, '')); }}
        placeholder="Другая сумма (сум)"
        className="tabular-nums m-0 w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold outline-none focus:border-indigoBrand"
      />
      <div className="flex w-full items-center gap-2" style={{ display: 'flex', flexDirection: 'row' }}>
        {[['click', 'Click'], ['payme', 'Payme']].map(([id, lbl]) => (
          <button
            key={id}
            type="button"
            onClick={() => setProvider(id)}
            className={`!w-1/2 flex-1 rounded-xl border py-2.5 text-sm font-bold ${
              provider === id ? 'border-amberCta bg-amberCta-soft text-slateDark' : 'border-gray-200 text-slateMuted'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>
      <button type="submit" className="tabular-nums w-full rounded-full bg-amberCta py-3 text-sm font-extrabold text-white hover:bg-amberCta-hover">
        Помочь {active > 0 ? `(${fmt(active)} сум)` : ''}
      </button>
      {msg && <p className="rounded-xl bg-softGray px-3 py-2 text-xs text-indigoBrand">{msg}</p>}
    </form>
  );
}

export default function PageShell({ customTitle, children }) {
  const pathname = usePathname() || '/';
  const meta = findRouteMeta(pathname);
  const title = customTitle || meta.title;
  const current = normPath(pathname);

  return (
    <SmaShell>
      <section className="border-b border-gray-200 bg-softGray py-10">
        <div className="mx-auto max-w-7xl space-y-3 px-4 sm:px-6 lg:px-8">
          <nav className="text-xs font-medium text-slateMuted" aria-label="Breadcrumb">
            {(meta.breadcrumb || [{ label: 'Главная', href: '/ru' }, { label: meta.groupLabel, href: meta.groupHref }]).map((crumb, idx, arr) => (
              <span key={`${crumb.label}-${idx}`}>
                {idx > 0 && <span className="mx-2">»</span>}
                {crumb.href && idx < arr.length - 1 ? (
                  <Link href={crumb.href} className="hover:text-indigoBrand">{crumb.label}</Link>
                ) : (
                  <span className="font-semibold text-indigoBrand">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
          <h1 className="text-3xl font-extrabold text-indigoBrand sm:text-4xl">{title}</h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8">
        <aside className="lg:col-span-3">
          <div className="rounded-card border border-gray-200 bg-softGray p-4">
            <div className="mb-3 text-xs font-bold uppercase tracking-wider text-indigoBrand">{meta.groupLabel}</div>
            <ul className="space-y-1">
              {meta.siblings.map((item) => {
                const active = normPath(item.href) === current;
                return (
                  <li key={`${item.href}-${item.label}`}>
                    <Link
                      href={item.href}
                      className={`block rounded-lg px-3 py-2 text-xs font-semibold transition ${
                        active ? 'bg-indigoBrand text-white' : 'text-slateMuted hover:bg-white hover:text-indigoBrand'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>

        <div className="space-y-6 lg:col-span-9">
          {children ? (
            children
          ) : current === '/fund/help' ? (
            <HelpDonateBlock />
          ) : (
            <div className="space-y-4 rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8">
              <p className="text-base leading-relaxed text-slateMuted">
                Раздел <strong>«{title}»</strong> — информационная страница благотворительного фонда. Здесь публикуются официальные материалы, инструкции и отчёты по направлению «{meta.groupLabel}».
              </p>
              <div className="grid gap-4 pt-2 sm:grid-cols-2">
                <div className="rounded-xl bg-softGray p-4">
                  <div className="text-xs font-bold uppercase text-amberCta">Консультация</div>
                  <p className="mt-1 text-sm text-slateDark">Если вам нужна срочная помощь или консультация, свяжитесь с координатором фонда.</p>
                </div>
                <div className="rounded-xl bg-softGray p-4">
                  <div className="text-xs font-bold uppercase text-indigoBrand">Поддержка</div>
                  <p className="mt-1 text-sm text-slateDark">Вы можете поддержать программы фонда в разделе «Помочь».</p>
                </div>
              </div>
              <div className="pt-2">
                <Link href="/fund/help/" className="inline-block rounded-full bg-amberCta px-6 py-2.5 text-xs font-extrabold text-white hover:bg-amberCta-hover">
                  ПОМОЧЬ ФОНДУ
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </SmaShell>
  );
}
