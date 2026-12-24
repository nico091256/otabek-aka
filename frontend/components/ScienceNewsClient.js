'use client';
import { useState } from 'react';
import Link from 'next/link';
import SmaShell from './SmaShell';
import { findRouteConfig } from '../config/routes';

const PUBLICATIONS = [
  {
    id: 'pub-2026-06-01',
    date: '01.06.2026',
    page: 1,
    badges: ['ЛЕКАРСТВА И ИССЛЕДОВАНИЯ', 'НОВОСТИ'],
    title: 'Обновлённые данные по применению патогенетической терапии у пациентов со СМА',
    excerpt:
      'Международная группа исследователей опубликовала результаты долгосрочного наблюдения за пациентами, получающими таргетную терапию в сочетании с регулярной физической реабилитацией.',
    details:
      'Долгосрочные клинические наблюдения подтверждают важность раннего начала патогенетической терапии и комплексного мультидисциплинарного ведения пациентов со СМА. Регулярный контроль дыхательной функции, нутритивная поддержка и физическая терапия позволяют существенно улучшить двигательные показатели и качество жизни.'
  },
  {
    id: 'pub-2026-03-31',
    date: '31.03.2026',
    page: 1,
    badges: ['ЛЕКАРСТВА И ИССЛЕДОВАНИЯ', 'НОВОСТИ'],
    title: 'Регистрация таблетированной формы рисдиплама («Эврисди» 5 мг)',
    excerpt:
      'Министерством здравоохранения одобрена новая таблетированная форма препарата рисдиплам, упрощающая приём и хранение лекарства в амбулаторных условиях.',
    details:
      'Таблетированная форма рисдиплама предназначена для пациентов, которым удобнее приём твёрдой лекарственной формы без необходимости приготовления раствора и хранения в холодильнике. Решение о схеме приёма принимается лечащим врачом.'
  },
  {
    id: 'pub-2025-11-18',
    date: '18.11.2025',
    page: 1,
    badges: ['ЛЕКАРСТВА И ИССЛЕДОВАНИЯ'],
    title: 'Новые стандарты респираторной поддержки и ночной пульсоксиметрии при СМА',
    excerpt:
      'Представлены обновлённые клинические рекомендации по мониторингу ночной сатурации и своевременному подбору неинвазивной вентиляции лёгких.',
    details:
      'Регулярная ночная пульсоксиметрия позволяет выявлять ранние признаки ночной гиповентиляции ещё до появления выраженных симптомов. Своевременная консультация пульмонолога и настройка оборудования снижают риск дыхательных осложнений.'
  },
  {
    id: 'pub-2025-07-04',
    date: '04.07.2025',
    page: 1,
    badges: ['ДРУГОЕ', 'НОВОСТИ'],
    title: 'Итоги международной научно-практической конференции по нервно-мышечным заболеваниям',
    excerpt:
      'Ведущие неврологи, генетики и специалисты по реабилитации обсудили протоколы ведения взрослых и детей со спинальной мышечной атрофией.',
    details:
      'На конференции были представлены доклады по неонатальному скринингу, ортопедической коррекции сколиоза, нутритивному статусу и психологической поддержке семей, столкнувшихся со СМА.'
  },
  {
    id: 'pub-2024-09-12',
    date: '12.09.2024',
    page: 1,
    badges: ['ЛЕКАРСТВА И ИССЛЕДОВАНИЯ', 'ДРУГОЕ'],
    title: 'Комбинированные подходы к физической терапии и профилактике контрактур',
    excerpt:
      'Опубликован обзор эффективности ежедневной растяжки, ортезирования и водной терапии для сохранения объёма движений.',
    details:
      'Систематические занятия с физическим терапевтом и обучение родителей базовым приёмам позиционирования помогают предотвращать вторичные ортопедические осложнения и поддерживать функциональную активность.'
  },
  {
    id: 'pub-2024-01-09',
    date: '09.01.2024',
    page: 1,
    badges: ['ЛЕКАРСТВА И ИССЛЕДОВАНИЯ', 'НОВОСТИ'],
    title: 'Результаты неонатального скрининга на СМА и раннего маршрутизирования пациентов',
    excerpt:
      'Анализ первого года расширенного скрининга новорождённых показал значительное сокращение времени от постановки диагноза до начала лечения.',
    details:
      'Выявление СМА на досимптомной стадии в рамках неонатального скрининга даёт возможность начать терапию в первые недели жизни, что критически важно для сохранения двигательных нейронов.'
  }
];

const PAGES = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export default function ScienceNewsClient() {
  const [query, setQuery] = useState('');
  const [activePage, setActivePage] = useState(1);
  const [selectedPub, setSelectedPub] = useState(null);

  const routeConfig = findRouteConfig('/all-sma/issledovanija/novosti-nauki-i-mediciny/');
  const q = query.trim().toLowerCase();

  const filtered = PUBLICATIONS.filter((p) => {
    const matchesSearch = !q || `${p.title} ${p.excerpt} ${p.date} ${p.badges.join(' ')}`.toLowerCase().includes(q);
    return matchesSearch;
  });

  const visibleItems = q ? filtered : activePage === 1 ? filtered : [];

  return (
    <SmaShell>
      {/* Breadcrumb & Search Header */}
      <section className="border-b border-gray-200 bg-softGray py-10">
        <div className="mx-auto max-w-7xl space-y-5 px-4 sm:px-6 lg:px-8">
          <nav className="text-xs font-medium text-slateMuted" aria-label="Breadcrumb">
            {routeConfig.breadcrumb.map((crumb, idx, arr) => (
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

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-2">
              <h1 className="text-3xl font-extrabold text-indigoBrand sm:text-4xl">{routeConfig.title}</h1>
              <p className="text-sm leading-relaxed text-slateMuted sm:text-base">
                Актуальные научные публикации, результаты клинических исследований и новости медицины по спинальной мышечной атрофии.
              </p>
            </div>
            <div className="w-full lg:w-80">
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActivePage(1);
                }}
                placeholder="Поиск по сайту..."
                aria-label="Поиск по сайту"
                className="m-0 w-full rounded-full border border-gray-300 bg-white px-5 py-3 text-sm text-slateDark outline-none focus:border-indigoBrand"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Publications Section */}
      <section className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-extrabold text-indigoBrand">
            Публикации раздела Новости науки и медицины
          </h2>
          <span className="tabular-nums rounded-full bg-indigoBrand-soft px-3.5 py-1 text-xs font-bold text-indigoBrand">
            Страница {activePage} из {PAGES.length}
          </span>
        </div>

        {visibleItems.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-card border border-gray-200 bg-white p-6 shadow-editorial transition hover:-translate-y-0.5 hover:border-indigoBrand/40"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="tabular-nums rounded-full bg-softGray px-2.5 py-1 text-[11px] font-bold text-slateMuted">
                      {item.date}
                    </span>
                    {item.badges.map((badge) => (
                      <span
                        key={`${item.id}-${badge}`}
                        className={`rounded-full px-2.5 py-1 text-[10px] font-extrabold tracking-wide ${
                          badge === 'НОВОСТИ'
                            ? 'bg-amberCta-soft text-amberCta-hover'
                            : badge === 'ДРУГОЕ'
                              ? 'bg-gray-100 text-slateMuted'
                              : 'bg-indigoBrand-soft text-indigoBrand'
                        }`}
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-lg font-bold leading-snug text-indigoBrand">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-slateMuted">{item.excerpt}</p>
                </div>

                <div className="mt-5 border-t border-gray-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedPub(item)}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-amberCta transition hover:text-indigoBrand"
                  >
                    ЧИТАТЬ ДАЛЬШЕ →
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-card border border-gray-200 bg-softGray p-8 text-center">
            <p className="text-sm font-semibold text-slateMuted">
              {q
                ? 'По вашему запросу публикации не найдены.'
                : `Публикации архивной страницы ${activePage} доступны в основном архиве фонда.`}
            </p>
            {!q && (
              <button
                type="button"
                onClick={() => setActivePage(1)}
                className="mt-4 rounded-full bg-indigoBrand px-5 py-2 text-xs font-bold text-white hover:bg-indigoBrand-dark"
              >
                Вернуться на Page 1
              </button>
            )}
          </div>
        )}

        {/* Pagination */}
        <nav className="flex flex-wrap items-center justify-center gap-2 pt-4" aria-label="Пагинация публикаций">
          {PAGES.map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setActivePage(num)}
              className={`tabular-nums rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                activePage === num
                  ? 'bg-indigoBrand text-white shadow-sm'
                  : 'border border-gray-200 bg-white text-slateDark hover:border-indigoBrand hover:text-indigoBrand'
              }`}
            >
              Page {num}
            </button>
          ))}
        </nav>
      </section>

      {/* Publication Detail Modal */}
      {selectedPub && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pub-modal-title"
          onClick={() => setSelectedPub(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-xl space-y-4 overflow-y-auto rounded-card bg-white p-6 shadow-floating sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                <span className="tabular-nums rounded-full bg-softGray px-2.5 py-1 text-xs font-bold text-slateMuted">
                  {selectedPub.date}
                </span>
                {selectedPub.badges.map((b) => (
                  <span key={b} className="rounded-full bg-indigoBrand-soft px-2.5 py-1 text-[10px] font-extrabold text-indigoBrand">
                    {b}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setSelectedPub(null)}
                aria-label="Закрыть"
                className="rounded-lg border border-gray-200 px-2.5 py-1 text-xs font-bold text-slateDark hover:bg-softGray"
              >
                ✕
              </button>
            </div>
            <h3 id="pub-modal-title" className="text-xl font-extrabold text-indigoBrand">
              {selectedPub.title}
            </h3>
            <p className="text-sm leading-relaxed text-slateDark">{selectedPub.details}</p>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setSelectedPub(null)}
                className="rounded-full bg-indigoBrand px-5 py-2 text-xs font-bold text-white hover:bg-indigoBrand-dark"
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
