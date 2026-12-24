'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import SmaShell from './SmaShell';
import { detectLang } from '../config/navigation';
import {
  AWAITING_HELP,
  CLOSED_CASES,
  EZGU_FAQ,
  EZGU_NEWS,
  EZGU_ORG,
  EZGU_PROGRAMS,
  EZGU_PROJECTS
} from '../config/ezguAmalRealData';

const fmt = (n) => new Intl.NumberFormat('en-US').format(n);

export default function HomeSmaClient() {
  const pathname = usePathname() || '/en';
  const lang = detectLang(pathname);
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <SmaShell>
      {/* HERO */}
      <section className="border-b border-gray-200 bg-gradient-to-br from-indigoBrand-dark via-indigoBrand to-indigoBrand/90 py-14 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-7">
            <span className="inline-flex items-center rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amberCta">
              {EZGU_ORG.name}
            </span>
            <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl">
              {EZGU_ORG.tagline}
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-white/85">
              {EZGU_ORG.taglineRu}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={`/${lang}/donate`}
                className="rounded-full bg-amberCta px-7 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-amberCta-hover"
              >
                Donate now
              </Link>
              <Link
                href={`/${lang}/help`}
                className="rounded-full border border-white/30 bg-white/10 px-7 py-3 text-sm font-bold text-white transition hover:bg-white/20"
              >
                Need help
              </Link>
            </div>
          </div>

          <div className="rounded-card border border-white/15 bg-white/10 p-6 backdrop-blur-sm lg:col-span-5">
            <div className="text-xs font-bold uppercase tracking-wider text-amberCta">Contact &amp; Office</div>
            <dl className="mt-4 space-y-2.5 text-sm">
              <div>
                <dt className="text-xs text-white/65">Phone</dt>
                <dd className="tabular-nums font-bold">{EZGU_ORG.phone}</dd>
              </div>
              <div>
                <dt className="text-xs text-white/65">E-mail</dt>
                <dd className="font-semibold">{EZGU_ORG.email}</dd>
              </div>
              <div>
                <dt className="text-xs text-white/65">Application reception</dt>
                <dd>{EZGU_ORG.receptionAddress}</dd>
              </div>
              <div>
                <dt className="text-xs text-white/65">Head office ({EZGU_ORG.workingHours})</dt>
                <dd>{EZGU_ORG.headOfficeAddress}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* AWAITING HELP */}
      <section className="bg-softGray py-14">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-indigoBrand sm:text-3xl">Awaiting help</h2>
              <p className="mt-1 text-sm text-slateMuted">Children currently awaiting medication and treatment support</p>
            </div>
            <Link href={`/${lang}/charity`} className="text-sm font-bold text-indigoBrand hover:text-amberCta">
              View all →
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {AWAITING_HELP.map((child) => {
              const remaining = Math.max(0, child.goal - child.collected);
              const pct = Math.min(100, Math.round((child.collected / child.goal) * 100));
              return (
                <article
                  key={child.code}
                  className="flex flex-col justify-between rounded-card border border-gray-200 bg-white p-5 shadow-editorial"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="rounded-full bg-indigoBrand-soft px-2.5 py-0.5 font-bold text-indigoBrand">
                        {child.code}
                      </span>
                      <span className="truncate text-slateMuted">{child.region}</span>
                    </div>
                    <h3 className="text-base font-extrabold text-indigoBrand">{child.name}</h3>
                    <p className="text-xs leading-relaxed text-slateMuted">
                      {child.age} · {child.diagnosis}
                    </p>
                    <span className="inline-block rounded-md bg-softGray px-2 py-0.5 text-[11px] font-semibold text-slateDark">
                      {child.category}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2.5 border-t border-gray-100 pt-3">
                    <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
                      <div className="h-full rounded-full bg-amberCta" style={{ width: `${Math.max(pct, 3)}%` }} />
                    </div>
                    <div className="tabular-nums text-xs">
                      <div className="font-bold text-slateDark">
                        {fmt(child.collected)} / {fmt(child.goal)} UZS
                      </div>
                      <div className="text-slateMuted">Remaining: {fmt(remaining)} UZS</div>
                    </div>
                    <div className="flex gap-2">
                      <Link
                        href={`/${lang}/donate?charity=${encodeURIComponent(child.code)}`}
                        className="flex-1 rounded-full bg-amberCta py-2 text-center text-xs font-extrabold text-white transition hover:bg-amberCta-hover"
                      >
                        Donate now
                      </Link>
                      <Link
                        href={`/${lang}/charity/${child.slug}`}
                        className="rounded-full border border-gray-200 px-3 py-2 text-center text-xs font-bold text-indigoBrand transition hover:border-indigoBrand hover:bg-indigoBrand-soft"
                      >
                        Details
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUR PROGRAMS */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-2xl font-extrabold text-indigoBrand sm:text-3xl">Our programs</h2>
            <Link href={`/${lang}/programs`} className="text-sm font-bold text-indigoBrand hover:text-amberCta">
              All programs →
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {EZGU_PROGRAMS.map((prog) => (
              <div key={prog.title} className="rounded-card border border-gray-200 bg-softGray p-6">
                <h3 className="text-lg font-extrabold text-indigoBrand">{prog.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slateMuted">{prog.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR PROJECTS & YOU ALREADY HELPED */}
      <section className="border-y border-gray-200 bg-softGray py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-7">
            <h2 className="text-2xl font-extrabold text-indigoBrand">Our projects</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {EZGU_PROJECTS.map((proj) => (
                <div key={proj.code} className="flex flex-col justify-between rounded-card border border-gray-200 bg-white p-5">
                  <div>
                    <span className="text-xs font-bold text-amberCta">{proj.code}</span>
                    <h3 className="mt-1 text-base font-extrabold text-indigoBrand">{proj.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slateMuted">{proj.desc}</p>
                  </div>
                  <div className="tabular-nums mt-4 border-t border-gray-100 pt-2.5 text-xs font-bold text-slateDark">
                    Collected: {fmt(proj.collected)} UZS
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5 lg:col-span-5">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-extrabold text-indigoBrand">You already helped</h2>
              <Link href={`/${lang}/charity?status=closed`} className="text-xs font-bold text-indigoBrand hover:text-amberCta">
                Closed cases →
              </Link>
            </div>
            <div className="space-y-3">
              {CLOSED_CASES.map((item) => (
                <div key={item.code} className="rounded-card border border-gray-200 bg-white p-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-indigoBrand">{item.code} · {item.region}</span>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-bold text-emerald-700">Help delivered</span>
                  </div>
                  <div className="mt-1 font-bold text-slateDark">{item.name}</div>
                  <div className="text-xs text-slateMuted">{item.info}</div>
                  <div className="tabular-nums mt-2 text-xs font-bold text-amberCta">
                    Collected: {fmt(item.collected)} UZS
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* NEWS & BANK REQUISITES */}
      <section className="bg-white py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-extrabold text-indigoBrand">News</h2>
              <Link href={`/${lang}/news`} className="text-xs font-bold text-indigoBrand hover:text-amberCta">All news →</Link>
            </div>
            <div className="space-y-3">
              {EZGU_NEWS.map((n) => (
                <article key={n.title} className="rounded-card border border-gray-200 bg-softGray p-4">
                  <div className="text-xs font-bold text-amberCta">{n.date}</div>
                  <h3 className="mt-1 text-sm font-bold text-indigoBrand">{n.title}</h3>
                </article>
              ))}
            </div>
          </div>

          <div className="space-y-4 rounded-card border border-gray-200 bg-softGray p-6 lg:col-span-6">
            <h2 className="text-xl font-extrabold text-indigoBrand">Реквизиты фонда</h2>
            <div className="space-y-1.5 text-xs leading-relaxed text-slateDark sm:text-sm">
              <p className="font-bold">{EZGU_ORG.nameRu}</p>
              <p>{EZGU_ORG.requisites.bankName}</p>
              <p className="tabular-nums">ИНН {EZGU_ORG.requisites.inn} · ОКЭД {EZGU_ORG.requisites.oked} · МФО {EZGU_ORG.requisites.mfo}</p>
              <p className="tabular-nums font-semibold">Р/С (UZS): {EZGU_ORG.requisites.rsUzs}</p>
              <p className="pt-2 font-bold text-indigoBrand">Валютный счёт (USD):</p>
              <p>{EZGU_ORG.requisites.usdBank}</p>
              <p className="tabular-nums font-semibold">DOLLAR: {EZGU_ORG.requisites.usdAccount} · SWIFT {EZGU_ORG.requisites.swift}</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-gray-200 bg-softGray py-14">
        <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-extrabold text-indigoBrand sm:text-3xl">
            Frequently asked questions
          </h2>
          <div className="space-y-3">
            {EZGU_FAQ.map((item, idx) => {
              const open = openFaq === idx;
              return (
                <div key={item.q} className="rounded-card border border-gray-200 bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-indigoBrand"
                  >
                    <span>{item.q}</span>
                    <span className="shrink-0 text-amberCta">{open ? '−' : '+'}</span>
                  </button>
                  {open && (
                    <div className="border-t border-gray-100 px-5 py-4 text-sm leading-relaxed text-slateMuted">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </SmaShell>
  );
}
