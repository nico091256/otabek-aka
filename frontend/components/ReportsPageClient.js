'use client';
import { useState } from 'react';
import Link from 'next/link';
import SmaShell from './SmaShell';

const REPORTS = [
  { year: '2025', title: 'Отчеты фонда за 2025 год', url: 'https://f-sma.ru/otchety-fonda/%d0%be%d1%82%d1%87%d0%b5%d1%82%d1%8b-%d1%84%d0%be%d0%bd%d0%b4%d0%b0-%d0%b7%d0%b0-2025-%d0%b3%d0%be%d0%b4/' },
  { year: '2024', title: 'Отчеты фонда за 2024 год', url: 'https://f-sma.ru/otchety-fonda/2024/' },
  { year: '2023', title: 'Отчеты фонда за 2023 год', url: 'https://f-sma.ru/otchety-fonda/report-2023/' },
  { year: '2022', title: 'Отчеты фонда за 2022 год', url: 'https://f-sma.ru/otchety-fonda/2022/' },
  { year: '2021', title: 'Отчеты фонда за 2021 год', url: 'https://f-sma.ru/otchety-fonda/2021/' },
  { year: '2020', title: 'Отчеты фонда за 2020 год', url: 'https://f-sma.ru/otchety-fonda/otchety-fonda-za-2020-god/' },
  { year: '2019', title: 'Отчеты фонда за 2019 год', url: 'https://f-sma.ru/finansovyj-otchet/otchety-fonda-za-2019-god/' },
  { year: '2018', title: 'Отчеты фонда за 2018 год', url: 'https://f-sma.ru/finansovyj-otchet/otchety-fonda-za-2018-god/' },
  { year: '2017', title: 'Отчеты фонда за 2017 год', url: 'https://f-sma.ru/finansovyj-otchet/otchety-fonda-za-2017-god/' },
  { year: '2016', title: 'Отчеты фонда за 2016 год', url: 'https://f-sma.ru/otchety-fonda/finansovyj-otchet-za-2016-god/' },
  { year: '2015', title: 'Отчеты фонда за 2015 год', url: 'https://f-sma.ru/otchety-fonda/otchet-za-2015-god/' }
];

export default function ReportsPageClient() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);

  const q = query.trim().toLowerCase();
  const list = !q ? REPORTS : REPORTS.filter((r) => `${r.year} ${r.title}`.toLowerCase().includes(q));

  return (
    <SmaShell>
      {/* Header, Breadcrumb, Search */}
      <section className="border-b border-gray-200 bg-softGray py-10">
        <div className="mx-auto max-w-7xl space-y-5 px-4 sm:px-6 lg:px-8">
          <nav className="text-xs font-medium text-slateMuted" aria-label="Breadcrumb">
            <Link href="/ru" className="hover:text-indigoBrand">Главная</Link>
            <span className="mx-2">»</span>
            <Link href="/fund/" className="hover:text-indigoBrand">О фонде</Link>
            <span className="mx-2">»</span>
            <span className="font-semibold text-indigoBrand">Отчеты</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-3">
              <h1 className="text-3xl font-extrabold text-indigoBrand sm:text-5xl">Отчеты</h1>
              <p className="text-base leading-relaxed text-slateMuted">
                Фонд «Семьи СМА» ценит помощь каждого благотворителя и стремится максимально подробно и прозрачно отчитываться о своей деятельности и расходах. На этой странице мы публикуем ежегодные финансовые и программные отчёты.
              </p>
            </div>
            <div className="w-full lg:w-80">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск по сайту..."
                aria-label="Поиск по отчетам"
                className="m-0 w-full rounded-full border border-gray-300 bg-white px-5 py-3 text-sm text-slateDark outline-none focus:border-indigoBrand"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Reports Grid (2025 - 2015) */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {list.length === 0 ? (
          <div className="rounded-card border border-gray-200 bg-softGray p-8 text-center">
            <p className="text-sm font-semibold text-slateMuted">Отчеты по запросу «{query}» не найдены.</p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-3 rounded-full bg-indigoBrand px-5 py-2 text-xs font-bold text-white hover:bg-indigoBrand-dark"
            >
              Показать все годы
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {list.map((rep, idx) => (
              <article
                key={rep.year}
                className="group flex flex-col overflow-hidden rounded-card border border-gray-200 bg-white shadow-editorial transition hover:-translate-y-1 hover:shadow-editorial-hover"
              >
                {/* Brand wave cover graphic */}
                <button
                  type="button"
                  onClick={() => setSelected(rep)}
                  className="relative flex h-44 w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-indigoBrand via-indigoBrand-dark to-[#635594] p-4 text-white"
                >
                  <svg
                    viewBox="0 0 400 80"
                    preserveAspectRatio="none"
                    className="absolute bottom-0 left-0 h-14 w-full text-amberCta/25"
                    fill="currentColor"
                  >
                    <path d="M0,45 C110,85 260,5 400,50 L400,80 L0,80 Z" />
                  </svg>
                  <svg
                    viewBox="0 0 400 80"
                    preserveAspectRatio="none"
                    className="absolute bottom-0 left-0 h-9 w-full text-white/15"
                    fill="currentColor"
                  >
                    <path d="M0,55 C140,15 280,75 400,35 L400,80 L0,80 Z" />
                  </svg>
                  <span className="relative text-[11px] font-bold uppercase tracking-widest text-amberCta">
                    Годовой отчет
                  </span>
                  <span className="tabular-nums relative mt-1 text-5xl font-extrabold tracking-tight">
                    {rep.year}
                  </span>
                  {idx === 0 && (
                    <span className="absolute right-3 top-3 rounded-full bg-amberCta px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                      Новый
                    </span>
                  )}
                </button>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <h2 className="text-base font-bold leading-snug text-slateDark group-hover:text-indigoBrand">
                    {rep.title}
                  </h2>
                  <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-3">
                    <button
                      type="button"
                      onClick={() => setSelected(rep)}
                      className="text-xs font-extrabold text-amberCta hover:text-amberCta-hover"
                    >
                      Читать далее →
                    </button>
                    <a
                      href={rep.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-semibold text-slateMuted hover:text-indigoBrand"
                      title="Открыть оригинал"
                    >
                      ↗
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Report Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slateDark/60 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg space-y-4 rounded-card bg-white p-6 shadow-floating"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-bold uppercase text-amberCta">Отчет за {selected.year} год</span>
                <h3 className="mt-1 text-xl font-bold text-slateDark">{selected.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-full bg-softGray px-3 py-1 text-xs font-bold text-slateMuted"
              >
                Закрыть ✕
              </button>
            </div>
            <p className="text-sm leading-relaxed text-slateMuted">
              Полный финансовый и программный отчёт о поступлениях, расходах на адресную помощь, обеспечении оборудованием, образовательных проектах и поддержке семей за {selected.year} год.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={selected.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-amberCta px-6 py-2.5 text-xs font-extrabold text-white hover:bg-amberCta-hover"
              >
                Открыть полный отчет ↗
              </a>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-full border border-gray-200 px-5 py-2.5 text-xs font-bold text-slateMuted hover:text-slateDark"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}
    </SmaShell>
  );
}
