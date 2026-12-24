'use client';
import { useState } from 'react';
import Link from 'next/link';
import SmaShell from './SmaShell';
import { STORIES_52 } from './StoriesData';

export default function StoriesPageClient() {
  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const q = query.trim().toLowerCase();
  const filtered = !q
    ? STORIES_52
    : STORIES_52.filter((s) => `${s.date} ${s.title} ${s.excerpt}`.toLowerCase().includes(q));

  const visible = q || showAll ? filtered : filtered.slice(0, 12);

  return (
    <SmaShell>
      {/* Header, Breadcrumb, Search */}
      <section className="border-b border-gray-200 bg-softGray py-10">
        <div className="mx-auto max-w-7xl space-y-5 px-4 sm:px-6 lg:px-8">
          <nav className="text-xs font-medium text-slateMuted" aria-label="Breadcrumb">
            <Link href="/ru" className="hover:text-indigoBrand">Главная</Link>
            <span className="mx-2">»</span>
            <Link href="/nujna-pomosh/" className="hover:text-indigoBrand">Наши семьи</Link>
            <span className="mx-2">»</span>
            <span className="font-semibold text-indigoBrand">Жизнь со СМА</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-3">
              <h1 className="text-3xl font-extrabold text-indigoBrand sm:text-5xl">Жизнь со СМА</h1>
              <h2 className="text-lg font-bold text-slateDark">Истории людей со СМА</h2>
              <p className="text-sm leading-relaxed text-slateMuted sm:text-base">
                Человек всегда больше своей болезни. Несмотря на ограничения, люди со СМА учатся, создают семьи, работают, дружат и воспитывают детей. Мы делимся этими историями, чтобы как можно больше людей узнало о сильных и вдохновляющих героях рядом с нами.
              </p>
            </div>
            <div className="w-full lg:w-80">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск по сайту..."
                aria-label="Поиск по историям"
                className="m-0 w-full rounded-full border border-gray-300 bg-white px-5 py-3 text-sm text-slateDark outline-none focus:border-indigoBrand"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stories Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {visible.length === 0 ? (
          <div className="rounded-card border border-gray-200 bg-softGray p-8 text-center">
            <p className="text-sm font-semibold text-slateMuted">Истории по запросу «{query}» не найдены.</p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-3 rounded-full bg-indigoBrand px-5 py-2 text-xs font-bold text-white"
            >
              Показать все истории
            </button>
          </div>
        ) : (
          <>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visible.map((st) => (
                <article
                  key={st.url}
                  className="group flex flex-col justify-between rounded-card border border-gray-200 bg-white p-6 shadow-editorial transition hover:-translate-y-1 hover:border-indigoBrand/40 hover:shadow-editorial-hover"
                >
                  <div>
                    <span className="tabular-nums inline-block rounded-full bg-indigoBrand-soft px-3 py-1 text-xs font-bold text-indigoBrand">
                      {st.date}
                    </span>
                    <h2 className="mt-3 text-base font-extrabold leading-snug text-slateDark">
                      <a href={st.url} target="_blank" rel="noreferrer" className="hover:text-indigoBrand hover:underline">
                        {st.title}
                      </a>
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-slateMuted">{st.excerpt}</p>
                  </div>

                  <div className="mt-5 border-t border-gray-100 pt-3">
                    <a
                      href={st.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-extrabold text-amberCta hover:text-amberCta-hover"
                    >
                      Читать историю ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {!q && filtered.length > 12 && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setShowAll((v) => !v)}
                  className="rounded-full bg-indigoBrand px-8 py-3 text-xs font-extrabold text-white shadow-sm hover:bg-indigoBrand-dark sm:text-sm"
                >
                  {showAll ? 'Свернуть список' : `Показать все истории (${filtered.length})`}
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </SmaShell>
  );
}
