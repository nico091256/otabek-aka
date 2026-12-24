'use client';
import { useState } from 'react';
import Link from 'next/link';
import SmaShell from './SmaShell';

const SECTIONS = [
  {
    id: 'ustav',
    title: 'Уставные документы',
    description:
      'Для ведения официальной благотворительной деятельности фонд проходит государственную регистрацию как юридическое лицо и некоммерческая организация (НКО), становится на налоговый учёт и действует в строгом соответствии с законодательством Российской Федерации. Устав определяет цели, виды деятельности, состав учредителей и органы управления фонда.',
    docs: [
      { title: 'Устав', url: 'https://f-sma.ru/wp-content/uploads/2019/10/UchDokum_d6ac00c368f44d2eb515b4ff294f6612.pdf' },
      { title: 'Свидетельство ЕГРЮЛ', url: 'https://f-sma.ru/wp-content/uploads/2019/10/EGRUL_BF_SMA.pdf' },
      { title: 'Свидетельство о постановке на учет', url: 'https://f-sma.ru/wp-content/uploads/2019/10/INN_BF_SMA.pdf' },
      { title: 'Свидетельство о госрегистрации', url: 'https://f-sma.ru/wp-content/uploads/2019/10/GOS_REG_NKO_BF_SMA.pdf' }
    ]
  },
  {
    id: 'program',
    title: 'Программные документы',
    description:
      'Благотворительная программа фонда — это подробное описание всех системных проектов и мероприятий по поддержке людей со спинальной мышечной атрофией, утверждённое руководством фонда. Подробнее о направлениях работы смотрите в разделе «Проекты».',
    link: { label: 'Перейти в раздел «Проекты» →', href: '/proekty/' },
    docs: [
      {
        title: 'Благотворительная программа',
        url: 'https://f-sma.ru/wp-content/uploads/2019/10/%D0%91%D0%BB%D0%B0%D0%B3%D0%BE%D1%82%D0%B2%D0%BE%D1%80%D0%B8%D1%82%D0%B5%D0%BB%D1%8C%D0%BD%D0%B0%D1%8F_%D0%BF%D1%80%D0%BE%D0%B3%D1%80%D0%B0%D0%BC%D0%BC%D0%B0_2023_35_copy.pdf'
      }
    ]
  },
  {
    id: 'offers',
    title: 'Оферты и соглашения',
    description:
      'На сайте используется защищённая платёжная форма. В данном разделе размещены публичный Договор оферты, правила обработки и хранения персональных и платёжных данных, а также антикоррупционная политика и правовые условия совершения пожертвований.',
    docs: [
      {
        title: 'Политика обработки персональных данных',
        url: 'https://f-sma.ru/wp-content/uploads/2023/12/%D0%9F%D0%BE%D0%BB%D0%B8%D1%82%D0%B8%D0%BA%D0%B0-%D0%BE%D0%B1%D1%80%D0%B0%D0%B1%D0%BE%D1%82%D0%BA%D0%B8-%D0%9F%D0%94-%D0%91%D0%A4-%D0%A1%D0%B5%D0%BC%D1%8C%D0%B8-%D0%A1%D0%9C%D0%90-1.pdf'
      },
      {
        title: 'Антикоррупционная политика',
        url: 'https://f-sma.ru/wp-content/uploads/2023/12/%D0%90%D0%BD%D1%82%D0%B8%D0%BA%D0%BE%D1%80%D1%80%D1%83%D0%BF%D1%86%D0%B8%D0%BE%D0%BD%D0%BD%D0%B0%D1%8F-%D0%BF%D0%BE%D0%BB%D0%B8%D1%82%D0%B8%D0%BA%D0%B0.pdf'
      },
      { title: 'Договор оферты', url: 'https://f-sma.ru/wp-content/uploads/2020/12/offer.pdf' }
    ]
  }
];

export default function DocumentsPageClient() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const filtered = SECTIONS.map((sec) => {
    const matchSection = sec.title.toLowerCase().includes(q) || sec.description.toLowerCase().includes(q);
    const docs = !q || matchSection ? sec.docs : sec.docs.filter((d) => d.title.toLowerCase().includes(q));
    return { ...sec, docs };
  }).filter((sec) => sec.docs.length > 0);

  return (
    <SmaShell>
      {/* Page Header & Search */}
      <section className="border-b border-gray-200 bg-softGray py-10">
        <div className="mx-auto max-w-7xl space-y-5 px-4 sm:px-6 lg:px-8">
          <nav className="text-xs font-medium text-slateMuted" aria-label="Breadcrumb">
            <Link href="/ru" className="hover:text-indigoBrand">Главная</Link>
            <span className="mx-2">»</span>
            <Link href="/fund/" className="hover:text-indigoBrand">О фонде</Link>
            <span className="mx-2">»</span>
            <span className="font-semibold text-indigoBrand">Документы</span>
          </nav>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h1 className="text-3xl font-extrabold text-indigoBrand sm:text-5xl">Документы</h1>
            <div className="w-full sm:w-80">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск по сайту..."
                aria-label="Поиск по документам"
                className="m-0 w-full rounded-full border border-gray-300 bg-white px-5 py-3 text-sm text-slateDark outline-none focus:border-indigoBrand"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Three Document Sections */}
      <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        {filtered.length === 0 && (
          <div className="rounded-card border border-gray-200 bg-softGray p-8 text-center">
            <p className="text-sm font-semibold text-slateMuted">По запросу «{query}» документы не найдены.</p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-3 rounded-full bg-indigoBrand px-5 py-2 text-xs font-bold text-white hover:bg-indigoBrand-dark"
            >
              Сбросить поиск
            </button>
          </div>
        )}

        {filtered.map((sec, idx) => (
          <section
            key={sec.id}
            className={`space-y-6 rounded-card border border-gray-200 p-6 sm:p-8 ${
              idx % 2 === 1 ? 'bg-softGray' : 'bg-white shadow-editorial'
            }`}
          >
            <div className="max-w-3xl space-y-3">
              <h2 className="border-l-4 border-amberCta pl-4 text-2xl font-extrabold text-indigoBrand sm:text-3xl">
                {sec.title}
              </h2>
              <p className="text-sm leading-relaxed text-slateMuted sm:text-base">{sec.description}</p>
              {sec.link && (
                <Link href={sec.link.href} className="inline-block text-sm font-bold text-indigoBrand hover:underline">
                  {sec.link.label}
                </Link>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {sec.docs.map((doc) => (
                <a
                  key={doc.url}
                  href={doc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigoBrand/50 hover:shadow-editorial"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigoBrand-soft text-xs font-extrabold text-indigoBrand">
                      PDF
                    </span>
                    <span className="text-sm font-bold leading-snug text-slateDark group-hover:text-indigoBrand">
                      {doc.title}
                    </span>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 text-xs font-semibold text-amberCta">
                    <span>Открыть документ</span>
                    <span>↗</span>
                  </div>
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>
    </SmaShell>
  );
}
