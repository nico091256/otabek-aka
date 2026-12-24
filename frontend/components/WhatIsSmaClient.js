'use client';
import { useState } from 'react';
import Link from 'next/link';
import SmaShell from './SmaShell';

const ACRONYM = [
  { letter: 'С', word: 'Спинальная', desc: 'Связь со спинным мозгом, где расположены двигательные нейроны.' },
  { letter: 'М', word: 'Мышечная', desc: 'Связь с мышцами, которые перестают получать сигналы.' },
  { letter: 'А', word: 'Атрофия', desc: 'Уменьшение, утрата объёма и функции мышц.' }
];

const CHAIN = [
  { step: '1', title: 'Ген SMN1', desc: 'Повреждён и не соответствует норме' },
  { step: '2', title: 'Важные белки', desc: 'Не производятся в достаточном количестве' },
  { step: '3', title: 'Двигательные нейроны', desc: 'Функционируют неправильно и отмирают' },
  { step: '4', title: 'Импульсы', desc: 'Не распознаются и не доходят до мышц' },
  { step: '5', title: 'Мышцы', desc: 'Теряют силу и атрофируются' },
  { step: '6', title: 'Движения', desc: 'Ограничены: затрудняются перемещение, дыхание и глотание' }
];

const SECTIONS = [
  {
    id: 'fault',
    title: 'Кто виноват?',
    body: 'Никто из родителей не виноват. Носительство мутации в гене SMN1 широко распространено — носителем без каких-либо симптомов является примерно каждый 40-й человек. Если оба родителя являются носителями, вероятность рождения ребёнка со СМА составляет 25% в каждую беременность. По статистике, заболевание встречается примерно у 1 из 6 000–10 000 новорождённых.'
  },
  {
    id: 'diag',
    title: 'Диагностика',
    body: 'Возможны скрининг на носительство до планирования беременности, пренатальная диагностика у генетика при высоком риске, а также постнатальная диагностика при появлении симптомов после осмотра невролога и направления на ДНК-тест.',
    link: { label: 'Подробнее читайте в разделе «Генетика» →', href: '/all-sma/genetics/genetik/' }
  },
  {
    id: 'cure',
    title: 'Можно ли вылечить СМА?',
    body: 'Появились первые препараты патогенетической терапии, которые замедляют прогрессирование симптомов и помогают ряду пациентов сохранять и восстанавливать двигательные навыки, а научные исследования продолжаются. Однако полного излечения пока не существует, поэтому профилактика осложнений и качественный уход остаются обязательной основой наряду с терапией.'
  },
  {
    id: 'life',
    title: 'Могут ли пациенты со СМА жить полноценной жизнью?',
    body: 'Да. Своевременная профилактика вторичных осложнений помогает сохранять качество жизни и активность наравне со сверстниками — при поддерживающем уходе, ежедневной физической реабилитации, подборе технических средств реабилитации (ТСР) и необходимого медицинского оборудования.'
  }
];

export default function WhatIsSmaClient() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const chain = !q ? CHAIN : CHAIN.filter((c) => `${c.title} ${c.desc}`.toLowerCase().includes(q));
  const secs = !q ? SECTIONS : SECTIONS.filter((s) => `${s.title} ${s.body}`.toLowerCase().includes(q));

  return (
    <SmaShell>
      {/* Header, Breadcrumb, Quick Links, Search */}
      <section className="border-b border-gray-200 bg-softGray py-10">
        <div className="mx-auto max-w-7xl space-y-5 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav className="text-xs font-medium text-slateMuted" aria-label="Breadcrumb">
              <Link href="/ru" className="hover:text-indigoBrand">Главная</Link>
              <span className="mx-2">»</span>
              <Link href="/all-sma/" className="hover:text-indigoBrand">Все о СМА</Link>
              <span className="mx-2">»</span>
              <span className="font-semibold text-indigoBrand">Что такое СМА</span>
            </nav>
            <div className="flex flex-wrap gap-3 text-xs font-bold text-indigoBrand">
              <Link href="/ru" className="hover:underline">На главную</Link>
              <Link href="/all-sma/biblioteka/" className="hover:underline">Библиотека</Link>
              <Link href="/all-sma/issledovanija/" className="hover:underline">Лекарства</Link>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-3">
              <h1 className="text-3xl font-extrabold text-indigoBrand sm:text-5xl">Что такое СМА</h1>
              <p className="text-base leading-relaxed text-slateMuted">
                Спинальная мышечная атрофия (СМА) — заболевание, при котором нервные клетки, передающие импульсы мышцам, работают неправильно и погибают. Это вызывает прогрессирующую мышечную слабость, постепенно затрагивающую дыхание и глотание, при этом интеллект остаётся полностью сохранным. СМА всегда является врождённым, но не заразным заболеванием, а возраст проявления симптомов варьируется от рождения до взрослого возраста.
              </p>
            </div>
            <div className="w-full lg:w-80">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск по сайту..."
                aria-label="Поиск по разделу"
                className="m-0 w-full rounded-full border border-gray-300 bg-white px-5 py-3 text-sm text-slateDark outline-none focus:border-indigoBrand"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
        {/* Acronym Breakdown */}
        <section className="grid gap-6 md:grid-cols-3">
          {ACRONYM.map((a) => (
            <div key={a.letter} className="rounded-card border border-gray-200 bg-white p-6 shadow-editorial">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-indigoBrand text-xl font-extrabold text-white">
                {a.letter}
              </span>
              <h2 className="mt-4 text-xl font-bold text-indigoBrand">{a.word}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slateMuted">{a.desc}</p>
            </div>
          ))}
        </section>

        {/* Механизм СМА (6-step chain) */}
        <section className="space-y-6 rounded-card bg-softGray p-6 sm:p-8">
          <div className="max-w-3xl space-y-2">
            <h2 className="border-l-4 border-amberCta pl-4 text-2xl font-extrabold text-indigoBrand sm:text-3xl">
              Механизм СМА
            </h2>
            <p className="text-sm text-slateMuted">
              СМА вызывается поломкой в гене <b>SMN1</b>. Ген <b>SMN2</b> частично компенсирует утрату гена SMN1.
            </p>
          </div>

          {chain.length === 0 ? (
            <p className="text-sm text-slateMuted">Этапы механизма по запросу «{query}» не найдены.</p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {chain.map((item) => (
                <div key={item.step} className="flex items-start gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                  <span className="tabular-nums flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amberCta text-sm font-extrabold text-white">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-indigoBrand">{item.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slateMuted">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Informational Sections */}
        {secs.length === 0 && chain.length === 0 ? (
          <div className="rounded-card border border-gray-200 bg-softGray p-8 text-center">
            <p className="text-sm font-semibold text-slateMuted">По запросу «{query}» ничего не найдено.</p>
            <button type="button" onClick={() => setQuery('')} className="mt-3 rounded-full bg-indigoBrand px-5 py-2 text-xs font-bold text-white">
              Сбросить поиск
            </button>
          </div>
        ) : (
          <section className="grid gap-6 md:grid-cols-2">
            {secs.map((s) => (
              <article key={s.id} className="flex flex-col justify-between rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8">
                <div>
                  <h2 className="border-l-4 border-amberCta pl-4 text-xl font-extrabold text-indigoBrand">{s.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-slateMuted sm:text-base">{s.body}</p>
                </div>
                {s.link && (
                  <Link href={s.link.href} className="mt-4 inline-block text-xs font-bold text-indigoBrand underline">
                    {s.link.label}
                  </Link>
                )}
              </article>
            ))}
          </section>
        )}

        {/* Чем может помочь наш фонд? */}
        <section className="rounded-card bg-indigoBrand p-8 text-white sm:p-10">
          <h2 className="text-2xl font-extrabold sm:text-3xl">Чем может помочь наш фонд?</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/90 sm:text-base">
            Фонд ведёт пациентский реестр, оказывает адресную, информационную, юридическую и психологическую помощь, проводит обучение родителей и врачей, организует конференции и «Клинику СМА», издаёт медицинскую литературу, переводит научные статьи и защищает права пациентов в государственных органах.
          </p>
          <Link
            href="/u-vas-sma/"
            className="mt-6 inline-block rounded-full bg-amberCta px-7 py-3.5 text-sm font-extrabold text-white shadow-floating hover:bg-amberCta-hover"
          >
            Получить помощь
          </Link>
        </section>
      </div>
    </SmaShell>
  );
}
