'use client';
import { useState } from 'react';
import Link from 'next/link';
import SmaShell from './SmaShell';

const CAMPAIGNS = [
  {
    title: 'Дышать без ожидания',
    desc: 'Каждый вдох — это возможность жить без страха. Мы помогаем детям и взрослым со СМА получить респираторную поддержку вовремя, когда счёт идёт на дни.',
    href: 'https://f-sma.ru/donations/dishat-ojidanie/',
    img: 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Клиника СМА',
    desc: 'Мы продолжаем вести сбор, чтобы поддержать тех, кто действительно нуждается в помощи и не имеет финансовой возможности оплатить консультации специалистов. Собранные средства будут направляться на оплату индивидуальных консультаций для семей в медучреждениях где работают специалисты, осведомленные о СМА.',
    href: 'https://f-sma.ru/donations/klinika-sma/',
    img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80'
  }
];

export default function NujnaPomoshClient() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const list = !q ? CAMPAIGNS : CAMPAIGNS.filter((c) => `${c.title} ${c.desc}`.toLowerCase().includes(q));

  return (
    <SmaShell>
      {/* Header, Breadcrumb, Search */}
      <section className="border-b border-gray-200 bg-softGray py-10">
        <div className="mx-auto max-w-7xl space-y-5 px-4 sm:px-6 lg:px-8">
          <nav className="text-xs font-medium text-slateMuted" aria-label="Breadcrumb">
            <Link href="/ru" className="hover:text-indigoBrand">Главная</Link>
            <span className="mx-2">»</span>
            <span className="font-semibold text-indigoBrand">Нужна помощь</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-3">
              <h1 className="text-3xl font-extrabold text-indigoBrand sm:text-5xl">Нужна помощь</h1>
              <p className="text-base leading-relaxed text-slateMuted">
                На этой странице размещаются срочные адресные или системные сборы для детей и взрослых со СМА. Ваше участие помогает спасти жизнь ребёнка, повысить качество жизни, обеспечить необходимым оборудованием или поддержать обучение пациентов и близких.
              </p>
            </div>
            <div className="w-full lg:w-80">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск по сайту..."
                aria-label="Поиск по сборам"
                className="m-0 w-full rounded-full border border-gray-300 bg-white px-5 py-3 text-sm text-slateDark outline-none focus:border-indigoBrand"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        {list.length === 0 ? (
          <div className="rounded-card border border-gray-200 bg-softGray p-8 text-center">
            <p className="text-sm font-semibold text-slateMuted">Сборы по запросу «{query}» не найдены.</p>
            <button type="button" onClick={() => setQuery('')} className="mt-3 rounded-full bg-indigoBrand px-5 py-2 text-xs font-bold text-white">
              Показать все сборы
            </button>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2">
            {list.map((c) => (
              <article
                key={c.title}
                className="flex flex-col overflow-hidden rounded-card border border-gray-200 bg-white shadow-editorial transition hover:-translate-y-1 hover:shadow-editorial-hover"
              >
                <img src={c.img} alt={c.title} loading="lazy" className="h-64 w-full object-cover" />
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <h2 className="text-2xl font-extrabold text-indigoBrand">
                    <a href={c.href} target="_blank" rel="noreferrer" className="hover:underline">
                      {c.title}
                    </a>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slateMuted sm:text-base">{c.desc}</p>
                  <div className="mt-auto flex flex-wrap gap-3 pt-6">
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-amberCta px-6 py-2.5 text-xs font-extrabold text-white hover:bg-amberCta-hover"
                    >
                      Подробнее →
                    </a>
                    <Link
                      href="/fund/help/"
                      className="rounded-full border border-indigoBrand px-6 py-2.5 text-xs font-bold text-indigoBrand hover:bg-indigoBrand-soft"
                    >
                      Помочь
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Completed Fundraisers CTA */}
        <section className="flex flex-col justify-between gap-6 rounded-card bg-indigoBrand p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-extrabold">Спасибо каждому, кто поддерживает семьи со СМА!</h2>
            <p className="text-sm leading-relaxed text-white/85">
              Вы всегда можете посмотреть, кому именно помогли ваши пожертвования и как они изменили жизнь детей и взрослых со СМА.
            </p>
          </div>
          <Link
            href="/nashi-semi/my-pomogli/"
            className="shrink-0 rounded-full bg-amberCta px-7 py-3.5 text-center text-sm font-extrabold text-white shadow-floating hover:bg-amberCta-hover"
          >
            Завершенные сборы
          </Link>
        </section>
      </div>
    </SmaShell>
  );
}
