'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ALL_SMA_QUICK_NAV,
  FOOTER_INFO,
  TOP_UTIL_LINKS,
  detectLang,
  findRouteConfig,
  getNavGroups,
  getNavSection,
  normPath
} from '../config/navigation';

function QuickNavIcon({ name }) {
  if (name === 'home') {
    return (
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 10.5L12 3l9 7.5" />
        <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />
      </svg>
    );
  }
  if (name === 'book') {
    return (
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    );
  }
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10.5 20.5L20.5 10.5a4.95 4.95 0 1 0-7-7L3.5 13.5a4.95 4.95 0 1 0 7 7Z" />
      <path d="M8.5 8.5l7 7" />
    </svg>
  );
}

export default function SmaShell({ children, section }) {
  const pathname = usePathname() || '/';
  const current = normPath(pathname);
  const routeConfig = findRouteConfig(pathname);
  const activeLang = detectLang(pathname);
  const activeSection = getNavSection(pathname, section);
  const activeNavGroups = getNavGroups(activeSection, activeLang);
  const utilLinks = TOP_UTIL_LINKS[activeLang] || TOP_UTIL_LINKS.en;
  const ctaLabel = activeSection === 'all-sma' ? 'ПОМОЧЬ' : activeLang === 'uz' ? 'Xayriya' : activeLang === 'ru' ? 'Помочь' : 'Donate';
  const ctaHref = activeSection === 'all-sma' ? '/fund/help/' : `/${activeLang}/donate`;
  const navRef = useRef(null);

  const [openDrop, setOpenDrop] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMob, setExpandedMob] = useState(0);
  const [footerSearch, setFooterSearch] = useState('');
  const [cookieOpen, setCookieOpen] = useState(true);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    setOpenDrop(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpenDrop(null);
        setMobileOpen(false);
      }
    };
    const onClickOut = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDrop(null);
      }
    };
    const onScroll = () => setShowTop(window.scrollY > 300);

    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOut);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOut);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const isGroupActive = (group) => {
    if (group.items.some((i) => normPath(i.href) === current)) return true;
    if (group.label === 'Медицина') return false;
    return normPath(group.href) === current;
  };

  const langHref = (targetLang) => {
    if (current === '/uz' || current.startsWith('/uz/')) return current.replace(/^\/uz/, `/${targetLang}`);
    if (current === '/ru' || current.startsWith('/ru/')) return current.replace(/^\/ru/, `/${targetLang}`);
    if (current === '/en' || current.startsWith('/en/')) return current.replace(/^\/en/, `/${targetLang}`);
    if (current === '/fund/komanda') return `/${targetLang}/about-us/structure`;
    return `/${targetLang}`;
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-white text-slateDark">
      {/* TOP UTILITY BAR */}
      {activeSection !== 'all-sma' && (
        <div className="border-b border-gray-100 bg-softGray text-xs text-slateMuted">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-4">
              {utilLinks.map((u) => (
                <Link key={u.href} href={u.href} className="font-semibold hover:text-indigoBrand">
                  {u.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-4 tabular-nums">
              <a href={`tel:${FOOTER_INFO.phone.replace(/[^\d+]/g, '')}`} className="font-semibold text-indigoBrand hover:text-amberCta">
                {FOOTER_INFO.phone}
              </a>
              <a href={`mailto:${FOOTER_INFO.email}`} className="hover:text-indigoBrand">
                {FOOTER_INFO.email}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* STICKY NAVBAR */}
      <header ref={navRef} className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <Link href={`/${activeLang}`} className="flex shrink-0 items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-indigoBrand text-sm font-extrabold text-white">
              EA
            </span>
            <div className="leading-tight">
              <span className="block text-base font-bold text-indigoBrand">Ezgu Amal</span>
              <span className="block text-[11px] text-slateMuted">
                {activeLang === 'ru' ? 'Общественный фонд' : activeLang === 'uz' ? 'Jamoat fondi' : 'Public Foundation'}
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-5 transition-opacity duration-200 lg:flex" aria-label="Main navigation">
            {activeNavGroups.map((group, idx) => {
              const active = isGroupActive(group);
              const isOpen = openDrop === idx;
              const hasItems = group.items && group.items.length > 0;

              if (!hasItems) {
                return (
                  <Link
                    key={`${activeSection}-${group.label}`}
                    href={group.href}
                    className={`inline-flex items-center whitespace-nowrap py-2 text-sm font-semibold transition-colors duration-200 ${
                      active ? 'text-amberCta' : 'text-slateDark hover:text-indigoBrand'
                    }`}
                  >
                    {group.label}
                  </Link>
                );
              }

              return (
                <div
                  key={`${activeSection}-${group.label}`}
                  className="relative"
                  onMouseEnter={() => setOpenDrop(idx)}
                  onMouseLeave={() => setOpenDrop(null)}
                >
                  <button
                    type="button"
                    onClick={() => setOpenDrop(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className={`inline-flex items-center gap-1 whitespace-nowrap py-2 text-sm font-semibold transition-colors duration-200 ${
                      active ? 'text-amberCta' : 'text-slateDark hover:text-indigoBrand'
                    }`}
                  >
                    {group.label}
                    <span className={`text-[10px] transition-transform ${isOpen ? 'rotate-180' : ''}`}>▾</span>
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 top-full z-50 w-64 rounded-xl border border-gray-100 bg-white p-2 shadow-floating">
                      {group.items.map((item) => {
                        const itemActive = normPath(item.href) === current;
                        return (
                          <Link
                            key={`${group.label}-${item.label}`}
                            href={item.href}
                            className={`block rounded-lg px-3 py-2 text-xs font-medium transition ${
                              itemActive
                                ? 'bg-indigoBrand text-white'
                                : 'text-slateMuted hover:bg-indigoBrand-soft hover:text-indigoBrand'
                            }`}
                          >
                            {item.label}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right CTA + Mobile Trigger */}
          <div className="flex shrink-0 items-center gap-2.5">
            <span className="inline-flex items-center rounded-full border border-gray-200 p-0.5 text-xs font-bold" aria-label="Language">
              {['en', 'ru', 'uz'].map((l) => (
                <Link
                  key={l}
                  href={langHref(l)}
                  className={`rounded-full px-2.5 py-1 transition ${
                    l === activeLang ? 'bg-indigoBrand text-white' : 'text-slateMuted hover:text-indigoBrand'
                  }`}
                >
                  {l.toUpperCase()}
                </Link>
              ))}
            </span>
            <Link
              href={ctaHref}
              className={`rounded-full px-5 py-2.5 text-xs font-extrabold tracking-wide text-white shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amberCta focus-visible:ring-offset-2 sm:text-sm ${
                activeSection === 'all-sma'
                  ? 'bg-indigoBrand hover:bg-indigoBrand-dark'
                  : 'bg-amberCta hover:bg-amberCta-hover'
              }`}
            >
              {ctaLabel}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Открыть меню"
              aria-expanded={mobileOpen}
              className="rounded-lg border border-gray-200 px-3 py-2 text-sm font-bold text-slateDark lg:hidden"
            >
              {mobileOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile Accordion Drawer */}
        {mobileOpen && (
          <div className="max-h-[75vh] overflow-y-auto border-t border-gray-100 bg-white px-4 py-4 lg:hidden">
            <div className="divide-y divide-gray-100">
              {activeNavGroups.map((group, idx) => {
                const hasItems = group.items && group.items.length > 0;
                const open = expandedMob === idx;

                if (!hasItems) {
                  return (
                    <div key={`${activeSection}-mob-${group.label}`} className="py-2">
                      <Link
                        href={group.href}
                        className={`block py-2 text-sm font-bold ${
                          isGroupActive(group) ? 'text-amberCta' : 'text-indigoBrand'
                        }`}
                      >
                        {group.label}
                      </Link>
                    </div>
                  );
                }

                return (
                  <div key={`${activeSection}-mob-${group.label}`} className="py-2">
                    <button
                      type="button"
                      onClick={() => setExpandedMob(open ? null : idx)}
                      className="flex w-full items-center justify-between py-2 text-left text-sm font-bold text-indigoBrand"
                    >
                      <span>{group.label}</span>
                      <span>{open ? '−' : '+'}</span>
                    </button>
                    {open && (
                      <div className="mt-1 space-y-1 pl-3 pb-2">
                        {group.items.map((item) => (
                          <Link
                            key={`${group.label}-mob-${item.label}`}
                            href={item.href}
                            className={`block rounded-lg px-3 py-1.5 text-xs font-medium ${
                              normPath(item.href) === current
                                ? 'bg-indigoBrand-soft font-bold text-indigoBrand'
                                : 'text-slateMuted'
                            }`}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {activeSection === 'all-sma' && (
        <div aria-label="Навигация раздела Все о СМА">
          <div className="bg-indigoBrand py-6 text-white">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="text-xl font-extrabold tracking-tight sm:text-2xl">{routeConfig.title}</div>
              <div className="mt-2.5 h-1 w-20 rounded-full bg-white" />
            </div>
          </div>
          <nav className="w-full bg-amberCta text-white shadow-sm" aria-label="Быстрая навигация Все о СМА">
            <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/20 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
              {ALL_SMA_QUICK_NAV.map((item) => {
                const active = normPath(item.href) === current;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-center gap-2.5 px-4 py-3 text-xs font-extrabold uppercase tracking-wide transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white sm:text-sm ${
                      active ? 'bg-white/20' : 'hover:bg-white/10'
                    }`}
                  >
                    <QuickNavIcon name={item.icon} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </nav>
        </div>
      )}

      <main className="flex-1">{children}</main>

      {/* MULTI-COLUMN FOOTER */}
      <footer className="bg-indigoBrand-dark pt-14 pb-8 text-sm text-white/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 border-b border-white/15 pb-12 lg:grid-cols-12">
            {/* Left Brand & Contact Column */}
            <div className="space-y-3 lg:col-span-4">
              <Link href={`/${activeLang}`} className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amberCta text-xs font-extrabold text-white">
                  EA
                </span>
                <span className="text-lg font-bold text-white">Ezgu Amal</span>
              </Link>
              <p className="tabular-nums font-semibold text-white">
                <a href={`tel:${FOOTER_INFO.phone.replace(/[^\d+]/g, '')}`} className="hover:text-amberCta">
                  {FOOTER_INFO.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${FOOTER_INFO.email}`} className="hover:text-amberCta">
                  {FOOTER_INFO.email}
                </a>
              </p>
              <p className="text-xs leading-relaxed text-white/65">Application reception: {FOOTER_INFO.factualAddress}</p>
              <p className="text-xs leading-relaxed text-white/65">Head office: {FOOTER_INFO.legalAddress} ({FOOTER_INFO.workingHours})</p>
              <div className="flex flex-wrap gap-2 pt-2">
                {FOOTER_INFO.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-amberCta"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>

            {/* 5 Mirrored Navigation Columns */}
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-5">
              {activeNavGroups.map((col) => (
                <div key={col.label} className="space-y-2.5">
                  <Link href={col.href} className="block font-bold text-white hover:text-amberCta">
                    {col.label}
                  </Link>
                  <ul className="space-y-1.5 text-xs text-white/70">
                    {col.items.map((it) => (
                      <li key={`${col.label}-ft-${it.label}`}>
                        <Link href={it.href} className="hover:text-amberCta">
                          {it.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Bar & Legal Docs */}
          <div className="mt-8 grid gap-6 md:grid-cols-12 md:items-center">
            <div className="space-y-2 text-xs text-white/65 md:col-span-8">
              <p>{FOOTER_INFO.disclaimer}</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                {FOOTER_INFO.legalLinks.map((l) => (
                  <Link key={l.path} href={`/${activeLang}${l.path}`} className="text-amberCta hover:underline">
                    {l.label}
                  </Link>
                ))}
                <Link href="/admin" className="hover:text-white">Admin</Link>
              </div>
              <p className="pt-1 text-white/50">{FOOTER_INFO.copyright}</p>
            </div>

            <div className="flex items-center gap-2 md:col-span-4 md:justify-end">
              <input
                type="search"
                value={footerSearch}
                onChange={(e) => setFooterSearch(e.target.value)}
                placeholder="Поиск по сайту..."
                aria-label="Поиск по сайту"
                className="m-0 w-full rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs text-white placeholder:text-white/50 outline-none focus:border-amberCta sm:w-56"
              />
            </div>
          </div>
        </div>
      </footer>

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-4 right-4 z-40 rounded-full bg-indigoBrand px-4 py-2.5 text-xs font-bold text-white shadow-floating hover:bg-indigoBrand-dark"
        >
          Прокрутка вверх ↑
        </button>
      )}

      {cookieOpen && (
        <div className="fixed bottom-4 left-4 z-40 flex max-w-sm items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-floating">
          <p className="text-xs text-slateMuted">Мы используем файлы cookie для корректной работы сайта и анализа посещаемости.</p>
          <button
            type="button"
            onClick={() => setCookieOpen(false)}
            className="shrink-0 rounded-full bg-indigoBrand px-3.5 py-1.5 text-xs font-bold text-white"
          >
            Хорошо
          </button>
        </div>
      )}
    </div>
  );
}
