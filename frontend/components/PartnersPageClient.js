'use client';
import { useState } from 'react';
import Link from 'next/link';
import SmaShell from './SmaShell';

const PARTNERS = [
  {
    name: 'Ассоциация профессиональных участников хосписной помощи',
    short: 'АПХП',
    url: 'https://www.pro-hospice.ru/',
    desc: 'Некоммерческая организация, с октября 2014 года объединяющая специалистов здравоохранения, юридические лица и граждан в сфере паллиативной помощи.'
  },
  {
    name: 'Благотворительный фонд помощи хосписам «Вера»',
    short: 'ВЕРА',
    url: 'https://www.hospicefund.ru/',
    desc: 'Основан в ноябре 2006 года и назван в честь Веры Миллионщиковой — создателя и главного врача Первого московского хосписа.'
  },
  {
    name: 'Марфо-Мариинский Медицинский Центр',
    short: 'МММЦ',
    url: 'https://www.mc-miloserdie.ru/',
    desc: 'Более 9 лет помогает детям с ДЦП. Расположен в центре Москвы на территории Марфо-Мариинской обители милосердия.'
  },
  {
    name: 'Благотворительный фонд развития паллиативной помощи «Детский паллиатив»',
    short: 'ДП',
    url: 'https://www.rcpcf.ru/',
    desc: 'С 2010 года создаёт условия для достойной жизни детей с неизлечимыми заболеваниями и поддержки их семей.'
  },
  {
    name: 'Сеть рекламных мастерских «Первый Цех»',
    short: '1Ц',
    url: 'https://1zeh.ru/',
    desc: 'Изготавливает вывески и рекламные конструкции для малых и крупных компаний, одновременно поддерживая людей со спинальной мышечной атрофией.'
  },
  {
    name: 'Благотворительный фонд «Мой МИО»',
    short: 'МИО',
    url: 'https://mymiofond.ru/',
    desc: 'Поддерживает детей с миодистрофией Дюшенна и их семьи, системно работая с редкими наследственными заболеваниями.'
  },
  {
    name: 'КЛУБ НЕВРОЛОГОВ',
    short: 'КН',
    url: 'https://neurology-club.ru/',
    desc: 'Интегративный образовательный проект для неврологов, кардиологов, эндокринологов, терапевтов и врачей общей практики.'
  },
  {
    name: 'КЛУБ ПЕДИАТРОВ',
    short: 'КП',
    url: 'https://pediatr-club.ru/',
    desc: 'Образовательный проект для врачей, объединяющий актуальную и ключевую информацию о ведении маленьких пациентов.'
  },
  {
    name: 'Сеть семейных медицинских центров Клиника «Семейная»',
    short: 'КС',
    url: 'https://semeynaya.ru/',
    desc: 'Оказывает медицинскую помощь для повышения качества и продолжительности жизни. Медицинский партнёр проекта «Клиника СМА».',
    internalLink: { label: 'Проект «Клиника СМА» →', href: '/proekty/klinika-sma/' }
  },
  {
    name: 'Благотворительное медицинское частное учреждение «Детский хоспис»',
    short: 'ДМ',
    url: 'https://mayak.help/fund/',
    desc: '«Дом с маяком» зарегистрирован 27 марта 2018 года (учредители Нюта Федермессер и Лида Мониава). Поддерживает детские хосписы в Москве и Московской области для детей и молодых взрослых до 25 лет.'
  },
  {
    name: 'Canva — библиотека и платформа для дизайна',
    short: 'CV',
    url: 'https://www.canva.com/ru_ru/vozmozhnosti/',
    desc: 'Платформа графического дизайна, помогающая НКО, компаниям и авторам создавать визуальные материалы и воплощать проекты.'
  }
];

export default function PartnersPageClient() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const list = !q
    ? PARTNERS
    : PARTNERS.filter((p) => `${p.name} ${p.desc}`.toLowerCase().includes(q));

  return (
    <SmaShell>
      {/* Header, Breadcrumb, Intro, Search */}
      <section className="border-b border-gray-200 bg-softGray py-10">
        <div className="mx-auto max-w-7xl space-y-5 px-4 sm:px-6 lg:px-8">
          <nav className="text-xs font-medium text-slateMuted" aria-label="Breadcrumb">
            <Link href="/ru" className="hover:text-indigoBrand">Главная</Link>
            <span className="mx-2">»</span>
            <Link href="/fund/" className="hover:text-indigoBrand">О фонде</Link>
            <span className="mx-2">»</span>
            <span className="font-semibold text-indigoBrand">Партнеры</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-3">
              <h1 className="text-3xl font-extrabold text-indigoBrand sm:text-5xl">Партнеры</h1>
              <p className="text-base leading-relaxed text-slateMuted">
                Наши партнёры и друзья — это компании и организации, которые поддерживают работу фонда по построению системы помощи людям со спинальной мышечной атрофией. Нас объединяют постоянное сотрудничество, дружба и взаимная поддержка.{' '}
                <strong className="text-indigoBrand">Все вместе – мы делаем важное дело!</strong>
              </p>
            </div>
            <div className="w-full lg:w-80">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск по сайту..."
                aria-label="Поиск по партнерам"
                className="m-0 w-full rounded-full border border-gray-300 bg-white px-5 py-3 text-sm text-slateDark outline-none focus:border-indigoBrand"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Partners 2-column Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {list.length === 0 ? (
          <div className="rounded-card border border-gray-200 bg-softGray p-8 text-center">
            <p className="text-sm font-semibold text-slateMuted">Партнёры по запросу «{query}» не найдены.</p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-3 rounded-full bg-indigoBrand px-5 py-2 text-xs font-bold text-white hover:bg-indigoBrand-dark"
            >
              Показать всех партнёров
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {list.map((p) => (
              <article
                key={p.name}
                className="group flex flex-col justify-between rounded-card border border-gray-200 bg-white p-6 shadow-editorial transition hover:-translate-y-0.5 hover:border-indigoBrand/40 hover:shadow-editorial-hover"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-indigoBrand/15 bg-indigoBrand-soft text-sm font-extrabold text-indigoBrand">
                    {p.short}
                  </div>
                  <div className="min-w-0 space-y-2">
                    <h2 className="text-lg font-bold leading-snug text-slateDark">
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-indigoBrand hover:underline"
                      >
                        {p.name}
                      </a>
                    </h2>
                    <p className="text-sm leading-relaxed text-slateMuted">{p.desc}</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4 text-xs">
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-amberCta hover:text-amberCta-hover"
                  >
                    Перейти на сайт партнёра ↗
                  </a>
                  {p.internalLink && (
                    <Link href={p.internalLink.href} className="font-semibold text-indigoBrand hover:underline">
                      {p.internalLink.label}
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </SmaShell>
  );
}
