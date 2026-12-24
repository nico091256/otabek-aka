'use client';
import { useState } from 'react';
import Link from 'next/link';
import { DATA } from './EzguAmalSmaData';

const PRESETS = [25000, 50000, 100000, 250000];
const fmt = (n, lang) => new Intl.NumberFormat(lang === 'ru' ? 'ru-RU' : 'uz-UZ').format(n).replace(/\u00a0/g, ' ');

export default function EzguAmalHomePage({ lang = 'uz' }) {
  const c = DATA[lang] || DATA.uz;
  const [slide, setSlide] = useState(0);
  const [query, setQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDrop, setOpenDrop] = useState(null);
  const [cookieOpen, setCookieOpen] = useState(true);
  const [docsChild, setDocsChild] = useState(null);

  // Donate Modal state
  const [donateOpen, setDonateOpen] = useState(false);
  const [recipientId, setRecipientId] = useState('general');
  const [frequency, setFrequency] = useState('once');
  const [amount, setAmount] = useState(100000);
  const [custom, setCustom] = useState('');
  const [provider, setProvider] = useState('payme');
  const [statusMsg, setStatusMsg] = useState(null);
  const [loading, setLoading] = useState(false);

  const activeAmount = amount !== null ? amount : Number(custom.replace(/\D/g, '')) || 0;
  const openDonate = (id = 'general') => {
    setRecipientId(id);
    setStatusMsg(null);
    setDonateOpen(true);
  };

  const handleDonate = async (e) => {
    e.preventDefault();
    if (activeAmount < 5000) {
      setStatusMsg(lang === 'ru' ? 'Минимум 5 000 сум.' : 'Eng kam summa 5 000 so‘m.');
      return;
    }
    try {
      setLoading(true);
      setStatusMsg(null);
      const r = await fetch('/api/donations/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: activeAmount, provider, frequency, recipientId })
      });
      const d = await r.json();
      if (!r.ok || !d.checkoutUrl) {
        setStatusMsg(d.error || 'Error');
        return;
      }
      window.location.href = d.checkoutUrl;
    } catch {
      setStatusMsg(lang === 'ru' ? 'Ошибка сети.' : 'Tarmoq xatoligi.');
    } finally {
      setLoading(false);
    }
  };

  const q = query.trim().toLowerCase();
  const filteredCampaigns = q
    ? c.campaigns.filter((x) => `${x.name} ${x.tag} ${x.desc}`.toLowerCase().includes(q))
    : c.campaigns;
  const filteredNews = q
    ? c.news.filter((x) => `${x.title} ${x.desc} ${x.cat}`.toLowerCase().includes(q))
    : c.news;

  const s = c.slides[slide];

  return (
    <div className="min-h-screen bg-white text-slateDark">
      {/* 1. STICKY HEADER */}
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <Link href={`/${lang}`} className="flex items-center gap-2.5 shrink-0">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-indigoBrand text-sm font-extrabold text-white">
              EA
            </span>
            <div className="leading-tight">
              <span className="block text-base font-bold text-indigoBrand">{c.brand}</span>
              <span className="block text-[11px] text-slateMuted">{c.brandSub}</span>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            {c.nav.map((item, idx) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenDrop(idx)}
                onMouseLeave={() => setOpenDrop(null)}
              >
                <a
                  href={item.href}
                  className="inline-flex items-center gap-1 py-2 text-sm font-semibold text-slateDark transition hover:text-indigoBrand"
                >
                  {item.label}
                  <span className="text-[10px] text-slateMuted">▾</span>
                </a>
                {openDrop === idx && (
                  <div className="absolute left-0 top-full w-56 rounded-xl border border-gray-100 bg-white p-2 shadow-floating">
                    {item.items.map((sub, sIdx) => (
                      sIdx === 1 && idx === 0 ? (
                        <Link
                          key={sub}
                          href={`/${lang}/team`}
                          className="block rounded-lg px-3 py-2 text-xs font-medium text-slateMuted transition hover:bg-indigoBrand-soft hover:text-indigoBrand"
                        >
                          {sub}
                        </Link>
                      ) : (
                        <a
                          key={sub}
                          href={item.href}
                          className="block rounded-lg px-3 py-2 text-xs font-medium text-slateMuted transition hover:bg-indigoBrand-soft hover:text-indigoBrand"
                        >
                          {sub}
                        </a>
                      )
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center rounded-full border border-gray-200 p-0.5 text-xs font-bold">
              {['uz', 'ru'].map((l) => (
                <Link
                  key={l}
                  href={`/${l}`}
                  className={`rounded-full px-2.5 py-1 transition ${
                    l === lang ? 'bg-indigoBrand text-white' : 'text-slateMuted hover:text-indigoBrand'
                  }`}
                >
                  {l.toUpperCase()}
                </Link>
              ))}
            </span>
            <button
              type="button"
              onClick={() => openDonate('general')}
              className="rounded-full bg-amberCta px-5 py-2.5 text-xs font-extrabold tracking-wide text-white shadow-sm transition hover:bg-amberCta-hover sm:text-sm"
            >
              {c.donateBtn}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Menu"
              className="rounded-lg border border-gray-200 px-2.5 py-2 text-sm font-bold lg:hidden"
            >
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-gray-100 bg-white px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-3">
              {c.nav.map((n) => (
                <a
                  key={n.label}
                  href={n.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-semibold text-slateDark hover:text-indigoBrand"
                >
                  {n.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <main>
        {/* 2. HERO CAROUSEL / SLIDER */}
        <section className="relative overflow-hidden bg-indigoBrand-dark text-white">
          <img
            src={s.img}
            alt={s.title}
            className="absolute inset-0 h-full w-full object-cover opacity-35 transition duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-indigoBrand-dark/95 via-indigoBrand/80 to-indigoBrand-dark/40" />

          <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="max-w-2xl space-y-5">
              <span className="inline-block rounded-full bg-amberCta/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amberCta">
                {s.tag}
              </span>
              <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl">{s.title}</h1>
              <p className="text-base leading-relaxed text-white/85 sm:text-lg">{s.sub}</p>
              <div className="pt-2">
                {s.action === 'donate' ? (
                  <button
                    type="button"
                    onClick={() => openDonate('general')}
                    className="rounded-full bg-amberCta px-7 py-3.5 text-sm font-extrabold text-white shadow-floating transition hover:bg-amberCta-hover"
                  >
                    {s.cta}
                  </button>
                ) : s.href?.startsWith('#') ? (
                  <a
                    href={s.href}
                    className="inline-block rounded-full bg-amberCta px-7 py-3.5 text-sm font-extrabold text-white shadow-floating transition hover:bg-amberCta-hover"
                  >
                    {s.cta}
                  </a>
                ) : (
                  <Link
                    href={s.href || `/${lang}/ask`}
                    className="inline-block rounded-full bg-amberCta px-7 py-3.5 text-sm font-extrabold text-white shadow-floating transition hover:bg-amberCta-hover"
                  >
                    {s.cta}
                  </Link>
                )}
              </div>
            </div>

            {/* Arrows & Dots */}
            <div className="mt-10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {c.slides.map((sl, i) => (
                  <button
                    key={sl.title}
                    type="button"
                    aria-label={`Slide ${i + 1}`}
                    onClick={() => setSlide(i)}
                    className={`h-2.5 rounded-full transition-all ${
                      i === slide ? 'w-8 bg-amberCta' : 'w-2.5 bg-white/40 hover:bg-white/70'
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSlide((slide - 1 + c.slides.length) % c.slides.length)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-sm font-bold hover:bg-white/20"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => setSlide((slide + 1) % c.slides.length)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-sm font-bold hover:bg-white/20"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 3. QUICK ACTION BAR & SEARCH */}
        <section className="border-b border-gray-200 bg-softGray py-8">
          <div className="mx-auto max-w-7xl space-y-5 px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {c.quick.map((qItem, i) => (
                <a
                  key={qItem.id}
                  href={qItem.href}
                  className="flex items-center gap-4 rounded-card border border-gray-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-indigoBrand/40 hover:shadow-editorial"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigoBrand-soft text-lg font-bold text-indigoBrand">
                    {i === 0 ? '📰' : i === 1 ? '💊' : '📋'}
                  </span>
                  <div>
                    <div className="font-bold text-slateDark">{qItem.title}</div>
                    <div className="text-xs text-slateMuted">{qItem.sub}</div>
                  </div>
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={c.searchPh}
                aria-label={c.searchPh}
                className="m-0 flex-1 rounded-full border border-gray-300 bg-white px-5 py-3 text-sm text-slateDark outline-none focus:border-indigoBrand"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="rounded-full bg-indigoBrand px-6 py-3 text-sm font-bold text-white hover:bg-indigoBrand-dark"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </section>

        {/* 4. ABOUT & MISSION (TWO-COLUMN) */}
        <section id="mission" className="bg-white py-16">
          <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="space-y-4 lg:col-span-6">
              <span className="text-xs font-extrabold uppercase tracking-wider text-amberCta">{c.missionEyebrow}</span>
              <h2 className="text-3xl font-extrabold text-slateDark sm:text-4xl">{c.missionTitle}</h2>
              <p className="text-base leading-relaxed text-slateMuted">{c.missionP1}</p>
              <p className="text-base leading-relaxed text-slateMuted">{c.missionP2}</p>
            </div>

            <div className="space-y-4 rounded-card border border-gray-200 bg-softGray p-6 lg:col-span-6">
              <h3 className="text-lg font-bold text-indigoBrand">{c.missionTypesTitle}</h3>
              <div className="space-y-3">
                {c.missionTypes.map((mt) => (
                  <div key={mt.n} className="rounded-xl bg-white p-4 shadow-sm">
                    <span className="text-xs font-bold uppercase text-amberCta">{mt.n}</span>
                    <div className="mt-0.5 font-bold text-slateDark">{mt.t}</div>
                    <div className="mt-1 text-sm text-slateMuted">{mt.d}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. URGENT FUNDRAISING CARDS */}
        <section id="urgent" className="bg-softGray py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 max-w-2xl">
              <h2 className="text-3xl font-extrabold text-slateDark sm:text-4xl">{c.urgentTitle}</h2>
              <p className="mt-2 text-sm text-slateMuted sm:text-base">{c.urgentSub}</p>
            </div>

            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filteredCampaigns.map((item) => {
                const pct = Math.min(100, Math.round((item.raised / item.goal) * 100));
                return (
                  <article
                    key={item.id}
                    className="flex flex-col overflow-hidden rounded-card border border-gray-200 bg-white shadow-editorial transition hover:-translate-y-1 hover:shadow-editorial-hover"
                  >
                    <div className="relative h-56 w-full overflow-hidden bg-gray-100">
                      <img src={item.img} alt={item.name} loading="lazy" className="h-full w-full object-cover" />
                      <span className="absolute left-3 top-3 rounded-full bg-indigoBrand px-3 py-1 text-xs font-bold text-white">
                        {item.tag}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-xl font-bold text-slateDark">{item.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slateMuted">{item.desc}</p>

                      <div className="mt-5 space-y-2">
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-100">
                          <div className="h-full rounded-full bg-amberCta" style={{ width: `${pct}%` }} />
                        </div>
                        <div className="tabular-nums flex justify-between text-xs">
                          <span>
                            <b className="text-slateDark">{fmt(item.raised, lang)}</b> {c.cur}
                          </span>
                          <span className="font-bold text-indigoBrand">{pct}%</span>
                        </div>
                        <div className="tabular-nums text-xs text-slateMuted">
                          {c.goalLbl}: {fmt(item.goal, lang)} {c.cur}
                        </div>
                      </div>

                      <div className="mt-auto flex items-center gap-3 pt-6">
                        <button
                          type="button"
                          onClick={() => setDocsChild(item)}
                          className="flex-1 rounded-full border border-indigoBrand px-4 py-2.5 text-xs font-bold text-indigoBrand transition hover:bg-indigoBrand-soft"
                        >
                          {c.detailsBtn}
                        </button>
                        <button
                          type="button"
                          onClick={() => openDonate(item.id)}
                          className="flex-1 rounded-full bg-amberCta px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-amberCta-hover"
                        >
                          {c.helpCardBtn}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. NEWS FEED GRID (6 ITEMS) */}
        <section id="news" className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex items-end justify-between">
              <h2 className="text-3xl font-extrabold text-slateDark sm:text-4xl">{c.newsTitle}</h2>
              <Link href={`/${lang}/ask`} className="text-sm font-bold text-indigoBrand hover:underline">
                {c.newsAll} →
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredNews.map((n) => (
                <article
                  key={n.title}
                  className="flex flex-col rounded-card border border-gray-200 bg-softGray p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-editorial"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="tabular-nums font-semibold text-slateMuted">{n.date}</span>
                    <span className="rounded-full bg-indigoBrand-soft px-2.5 py-0.5 font-bold text-indigoBrand">{n.cat}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold leading-snug text-slateDark">{n.title}</h3>
                  <p className="mt-2 text-sm text-slateMuted">{n.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. KNOWLEDGE HUB GRID (6 CARDS) */}
        <section id="knowledge" className="bg-softGray py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 max-w-2xl">
              <h2 className="text-3xl font-extrabold text-slateDark sm:text-4xl">{c.knowTitle}</h2>
              <p className="mt-2 text-sm text-slateMuted sm:text-base">{c.knowSub}</p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {c.knowledge.map((k, i) => (
                <div
                  key={k.title}
                  className="rounded-card border border-gray-200 bg-white p-6 shadow-sm transition hover:border-indigoBrand/40 hover:shadow-editorial"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigoBrand-soft text-xl text-indigoBrand">
                    {['🏛️', '💊', '🏥', '🧒', '🔬', '📚'][i]}
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slateDark">{k.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slateMuted">{k.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. HOW TO HELP (3 WAYS) */}
        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-extrabold text-slateDark sm:text-4xl">{c.howTitle}</h2>
              <p className="mt-2 text-sm text-slateMuted sm:text-base">{c.howSub}</p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {c.ways.map((w, i) => (
                <div
                  key={w.title}
                  className="flex flex-col items-start rounded-card border border-gray-200 bg-softGray p-7"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-amberCta bg-amberCta-soft text-2xl">
                    {['💳', '📦', '♻️'][i]}
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-slateDark">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slateMuted">{w.desc}</p>
                  <div className="mt-auto pt-6">
                    {w.action === 'donate' ? (
                      <button
                        type="button"
                        onClick={() => openDonate('general')}
                        className="rounded-full bg-amberCta px-5 py-2.5 text-xs font-extrabold text-white hover:bg-amberCta-hover"
                      >
                        {w.cta}
                      </button>
                    ) : w.href?.startsWith('#') ? (
                      <a
                        href={w.href}
                        className="inline-block rounded-full border border-indigoBrand px-5 py-2.5 text-xs font-bold text-indigoBrand hover:bg-indigoBrand-soft"
                      >
                        {w.cta}
                      </a>
                    ) : (
                      <Link
                        href={w.href || `/${lang}/ask`}
                        className="inline-block rounded-full border border-indigoBrand px-5 py-2.5 text-xs font-bold text-indigoBrand hover:bg-indigoBrand-soft"
                      >
                        {w.cta}
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. INSPIRING STORIES (DEEP INDIGO) */}
        <section id="stories" className="bg-indigoBrand py-16 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-extrabold sm:text-4xl">{c.storiesTitle}</h2>
              <p className="mx-auto mt-2 max-w-2xl text-sm text-white/80 sm:text-base">{c.storiesSub}</p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {c.stories.map((st) => (
                <div
                  key={st.name}
                  className="flex flex-col items-center rounded-card border border-white/15 bg-white/10 p-6 text-center backdrop-blur-sm"
                >
                  <img
                    src={st.img}
                    alt={st.name}
                    loading="lazy"
                    className="h-24 w-24 rounded-full border-4 border-amberCta object-cover"
                  />
                  <h3 className="mt-4 text-lg font-bold">{st.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/85">{st.quote}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                href={`/${lang}/children`}
                className="inline-block rounded-full bg-amberCta px-8 py-3.5 text-sm font-extrabold text-white shadow-floating hover:bg-amberCta-hover"
              >
                {c.storiesBtn}
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* 10. MULTI-COLUMN FOOTER */}
      <footer id="footer" className="bg-indigoBrand-dark pt-14 pb-8 text-sm text-white/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 border-b border-white/15 pb-12 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amberCta text-xs font-extrabold text-white">EA</span>
                <span className="text-lg font-bold text-white">{c.brand}</span>
              </div>
              <p className="tabular-nums text-white font-semibold">{c.footerPhone}</p>
              <p>{c.footerEmail}</p>
              <p className="text-xs text-white/65">{c.footerAddr}</p>
              <p className="tabular-nums text-xs text-white/65">{c.footerLegal}</p>
            </div>

            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-5">
              {c.nav.map((col) => (
                <div key={col.label} className="space-y-2.5">
                  <div className="font-bold text-white">{col.label}</div>
                  <ul className="space-y-1.5 text-xs text-white/70">
                    {col.items.map((it) => (
                      <li key={it}>
                        <a href={col.href} className="hover:text-amberCta">{it}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-4 text-xs text-white/60 md:flex-row md:items-center">
            <div className="space-y-1 max-w-2xl">
              <p>{c.disclaimer}</p>
              <p>
                © {new Date().getFullYear()} {c.brand} · {c.privacy} · {c.offer} ·{' '}
                <Link href="/admin" className="text-amberCta hover:underline">Admin</Link>
              </p>
            </div>
            <div className="flex items-center gap-3 font-semibold text-white">
              <a href="#footer" className="rounded-full bg-white/10 px-3 py-1.5 hover:bg-amberCta">Telegram</a>
              <a href="#footer" className="rounded-full bg-white/10 px-3 py-1.5 hover:bg-amberCta">Instagram</a>
              <a href="#footer" className="rounded-full bg-white/10 px-3 py-1.5 hover:bg-amberCta">YouTube</a>
            </div>
          </div>
        </div>
      </footer>

      {/* COOKIE CONSENT BANNER */}
      {cookieOpen && (
        <div className="fixed bottom-4 left-4 z-40 flex max-w-sm items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-floating">
          <p className="text-xs text-slateMuted">{c.cookieText}</p>
          <button
            type="button"
            onClick={() => setCookieOpen(false)}
            className="shrink-0 rounded-full bg-indigoBrand px-3.5 py-1.5 text-xs font-bold text-white hover:bg-indigoBrand-dark"
          >
            {c.cookieOk}
          </button>
        </div>
      )}

      {/* DONATE MODAL (Click / Payme) */}
      {donateOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slateDark/60 p-4 backdrop-blur-sm"
          onClick={() => setDonateOpen(false)}
        >
          <form
            onSubmit={handleDonate}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md space-y-4 rounded-card bg-white p-6 shadow-floating"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-bold text-slateDark">{c.donateModalTitle}</h3>
                <p className="text-xs text-slateMuted">{c.donateModalSub}</p>
              </div>
              <button
                type="button"
                onClick={() => setDonateOpen(false)}
                className="rounded-full bg-softGray px-2.5 py-1 text-xs font-bold text-slateMuted"
              >
                ✕
              </button>
            </div>

            <div className="flex w-full items-center gap-1.5 rounded-full bg-softGray p-1" style={{ display: 'flex', flexDirection: 'row' }}>
              {[['once', c.once], ['monthly', c.monthly]].map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setFrequency(k)}
                  className={`!w-1/2 flex-1 rounded-full py-2 text-xs font-bold transition ${
                    frequency === k ? 'bg-indigoBrand text-white' : 'text-slateMuted'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>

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
                  {fmt(p, lang)} {c.cur}
                </button>
              ))}
            </div>

            <input
              type="text"
              inputMode="numeric"
              value={custom}
              onChange={(e) => { setAmount(null); setCustom(e.target.value.replace(/\D/g, '')); }}
              placeholder={c.customAmt}
              className="tabular-nums m-0 w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold outline-none focus:border-indigoBrand"
            />

            <div className="flex w-full items-center gap-2" style={{ display: 'flex', flexDirection: 'row' }}>
              {[['click', 'Click', '#00AEEF'], ['payme', 'Payme', '#00CCCC']].map(([id, name, dot]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setProvider(id)}
                  className={`flex !w-1/2 flex-1 items-center justify-center gap-2 rounded-xl border py-2.5 text-sm font-bold ${
                    provider === id ? 'border-amberCta bg-amberCta-soft text-slateDark' : 'border-gray-200 text-slateMuted'
                  }`}
                >
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: dot }} />
                  {name}
                </button>
              ))}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="tabular-nums w-full rounded-full bg-amberCta py-3 text-sm font-extrabold text-white hover:bg-amberCta-hover"
            >
              {c.payBtn(activeAmount > 0 ? fmt(activeAmount, lang) : '')}
            </button>

            {statusMsg && <p className="rounded-xl bg-indigoBrand-soft px-3 py-2 text-xs font-medium text-indigoBrand">{statusMsg}</p>}
          </form>
        </div>
      )}

      {/* DOCS MODAL */}
      {docsChild && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slateDark/60 p-4 backdrop-blur-sm"
          onClick={() => setDocsChild(null)}
        >
          <div
            className="w-full max-w-lg space-y-4 rounded-card bg-white p-6 shadow-floating"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-bold uppercase text-indigoBrand">{c.docsModalTitle}</span>
                <h3 className="mt-1 text-xl font-bold text-slateDark">{docsChild.name}</h3>
                <p className="text-xs text-slateMuted">{docsChild.clinic}</p>
              </div>
              <button
                type="button"
                onClick={() => setDocsChild(null)}
                className="rounded-full bg-softGray px-3 py-1 text-xs font-bold text-slateMuted"
              >
                {c.close}
              </button>
            </div>
            <div className="space-y-2.5">
              {docsChild.docs.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between rounded-xl border border-gray-200 bg-softGray p-4">
                  <div>
                    <p className="text-sm font-bold text-slateDark">{doc.title}</p>
                    <p className="text-xs text-slateMuted">{doc.issuer}</p>
                    <p className="tabular-nums text-[11px] text-slateMuted">{doc.date} · {doc.id}</p>
                  </div>
                  <span className="rounded-full bg-indigoBrand-soft px-3 py-1 text-xs font-bold text-indigoBrand">PDF ✓</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
