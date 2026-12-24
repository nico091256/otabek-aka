'use client';
import { useState } from 'react';
import Link from 'next/link';
import SmaShell from './SmaShell';

const NEWS_ITEMS = [
  {
    date: '04.12.2026',
    tag: 'Лекарства',
    title: 'В России одобрена таблетированная форма рисдиплама',
    url: 'https://f-sma.ru/all-sma/medicament/risdiplam-tabletka/',
    excerpt: 'Минздрав России 31 марта 2026 года зарегистрировал препарат «Эврисди» (рисдиплам) в форме таблеток 5 мг, покрытых плёночной оболочкой.'
  },
  {
    date: '27.10.2026',
    tag: 'Школа СМА',
    title: 'Приглашаем Вас принять участие в Школе СМА в Твери',
    url: 'https://f-sma.ru/shkola-sma/tver/',
    excerpt: 'Приглашение на образовательную конференцию «Школа СМА» для медицинских специалистов, семей, родителей и ухаживающих.'
  },
  {
    date: '02.10.2026',
    tag: 'Школа СМА',
    title: 'Приглашаем Вас принять участие в Школе СМА в Кирове',
    url: 'https://f-sma.ru/shkola-sma/kirov/',
    excerpt: 'Очная конференция «Школа СМА» в Кирове: актуальные подходы к ведению пациентов, реабилитации и маршрутизации семей.'
  },
  {
    date: '21.08.2026',
    tag: 'Диагностика',
    title: 'Программа диагностики СМА для двух новых групп граждан',
    url: 'https://f-sma.ru/news/scrinning-sma/',
    excerpt: 'С 1 августа 2026 года запущен скрининг СМА для пациентов с неуточнённой миопатией и родных братьев и сестёр людей со СМА.'
  },
  {
    date: '12.08.2026',
    tag: 'Вебинар',
    title: 'Приглашаем на вебинар: «Учимся читать свою ИПРА»',
    url: 'https://f-sma.ru/news/web-ipra/',
    excerpt: 'Практический вебинар о том, как правильно читать и корректировать индивидуальную программу реабилитации и абилитации (ИПРА).'
  },
  {
    date: '31.07.2026',
    tag: 'Анонс',
    title: '2-й международный Симпозиум СМА Европа по организации медицинской помощи при СМА',
    url: 'https://f-sma.ru/anonsy/simposium-sma-europa/',
    excerpt: 'Симпозиум SMA Europe пройдёт 4–5 марта 2027 года в Праге и будет посвящён костно-мышечной помощи при СМА.'
  },
  {
    date: '30.06.2026',
    tag: 'Исследования',
    title: 'NMD Pharma завершила ключевой этап исследования препарата игнасеклант при СМА 3-го типа',
    url: 'https://f-sma.ru/issledovanija/ingaseklant/',
    excerpt: 'Завершена II фаза клинического исследования SYNAPSE-SMA препарата игнасеклант (NMD670) у взрослых пациентов со СМА.'
  },
  {
    date: '15.06.2026',
    tag: 'Конференция',
    title: 'Приглашаем Вас принять участие в XI Конференции СМА',
    url: 'https://f-sma.ru/smaconference/xiconference/',
    excerpt: 'Ежегодная Конференция СМА: ведение пресимптоматических и взрослых пациентов в рамках мультидисциплинарной помощи.'
  },
  {
    date: '01.06.2026',
    tag: 'Исследования',
    title: 'Нарушения функции почек нередки у пациентов со СМА',
    url: 'https://f-sma.ru/issledovanija/pochki-sma/',
    excerpt: 'Результаты нидерландского исследования об уязвимости функции почек у пациентов со спинальной мышечной атрофией.'
  },
  {
    date: '27.04.2026',
    tag: 'Школа СМА',
    title: 'Приглашаем Вас принять участие в Школе СМА в Челябинске',
    url: 'https://f-sma.ru/shkola-sma/schoolchelyabinsk/',
    excerpt: 'Приглашение на региональную конференцию «Школа СМА» в Челябинске для врачей, родителей и специалистов.'
  },
  {
    date: '22.03.2026',
    tag: 'Исследования',
    title: 'Рош останавливает разработку и клинические исследования своего ингибитора миостатина (GYM329\\эмугробарт)',
    url: 'https://f-sma.ru/issledovanija/miostatin-manatee/',
    excerpt: 'Компания Roche объявила о прекращении разработки и клинических испытаний ингибитора миостатина (эмугробарт).'
  },
  {
    date: '29.10.2025',
    tag: 'Юридическая помощь',
    title: 'Доступная среда. Правовые аспекты',
    url: 'https://f-sma.ru/all-sma/juric-help/dostup-ptavo/',
    excerpt: 'Разбор правовых аспектов организации доступной городской среды и прав людей с инвалидностью.'
  },
  {
    date: '24.09.2025',
    tag: 'Исследования',
    title: 'FDA не одобрило применение нусинерсена в более высокой дозировке',
    url: 'https://f-sma.ru/issledovanija/fda-nusinersen/',
    excerpt: 'FDA отложило одобрение дополнительной заявки (sNDA) на применение высокодозного режима нусинерсена (Спинраза).'
  },
  {
    date: '23.09.2025',
    tag: 'Исследования',
    title: 'FDA отклонило заявку на регистрацию препарата апитегромаб',
    url: 'https://f-sma.ru/issledovanija/fda-apitegromab/',
    excerpt: 'Американский регулятор FDA отклонил регистрационную заявку на препарат апитегромаб.'
  },
  {
    date: '15.08.2025',
    tag: 'Конференция',
    title: 'Приглашаем Вас принять участие в X Конференции СМА',
    url: 'https://f-sma.ru/smaconference/xconference/',
    excerpt: 'Приглашение на ежегодную X Конференцию СМА с участием российских и международных экспертов.'
  },
  {
    date: '28.07.2025',
    tag: 'Исследования',
    title: 'Компания Argenx планирует начать клинические исследования ARGX-119 для лечения СМА',
    url: 'https://f-sma.ru/issledovanija/argx-119/',
    excerpt: 'Компания Argenx анонсировала планируемое клиническое исследование молекулы ARGX-119 при СМА.'
  },
  {
    date: '23.06.2025',
    tag: 'Исследования',
    title: 'Biogen подал досье в FDA и EMA для одобрения применения высоких дозировок нусинерсена для лечения СМА',
    url: 'https://f-sma.ru/issledovanija/nusinersen-biogen/',
    excerpt: 'Biogen направил регистрационные досье в FDA и EMA для одобрения повышенной дозировки нусинерсена.'
  },
  {
    date: '18.06.2025',
    tag: 'Исследования',
    title: 'Влияние нусинерсена на независимость детей со СМА школьного возраста: улучшение двигательной функции, связанное со снижением тревожности и депрессии',
    url: 'https://f-sma.ru/issledovanija/nusinersen-shola/',
    excerpt: 'Исследование из Китая об улучшении двигательных функций, самостоятельности и психоэмоционального состояния школьников на терапии нусинерсеном.'
  }
];

const PER_PAGE = 9;
const PAGES = [1, 2, 3, '…', 37];

export default function NewsPageClient() {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const q = query.trim().toLowerCase();
  const filtered = !q
    ? NEWS_ITEMS
    : NEWS_ITEMS.filter((n) => `${n.date} ${n.tag} ${n.title} ${n.excerpt}`.toLowerCase().includes(q));

  const visible = q
    ? filtered
    : page === 1
    ? filtered.slice(0, PER_PAGE)
    : page === 2
    ? filtered.slice(PER_PAGE, PER_PAGE * 2)
    : filtered.slice(0, PER_PAGE);

  return (
    <SmaShell>
      {/* Header, Breadcrumb, Search */}
      <section className="border-b border-gray-200 bg-softGray py-10">
        <div className="mx-auto max-w-7xl space-y-5 px-4 sm:px-6 lg:px-8">
          <nav className="text-xs font-medium text-slateMuted" aria-label="Breadcrumb">
            <Link href="/ru" className="hover:text-indigoBrand">Главная</Link>
            <span className="mx-2">»</span>
            <span className="font-semibold text-indigoBrand">Новости</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-3">
              <h1 className="text-3xl font-extrabold text-indigoBrand sm:text-5xl">Новости</h1>
              <p className="text-base leading-relaxed text-slateMuted">
                В этом разделе собраны материалы из нескольких рубрик сайта, сгруппированные по дате публикации. Спасибо, что заглянули!
              </p>
            </div>
            <div className="w-full lg:w-80">
              <input
                type="search"
                value={query}
                onChange={(e) => { setQuery(e.target.value); setPage(1); }}
                placeholder="Поиск по сайту..."
                aria-label="Поиск по новостям"
                className="m-0 w-full rounded-full border border-gray-300 bg-white px-5 py-3 text-sm text-slateDark outline-none focus:border-indigoBrand"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3-Column News Grid & Pagination */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {visible.length === 0 ? (
          <div className="rounded-card border border-gray-200 bg-softGray p-8 text-center">
            <p className="text-sm font-semibold text-slateMuted">По запросу «{query}» новости не найдены.</p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-3 rounded-full bg-indigoBrand px-5 py-2 text-xs font-bold text-white hover:bg-indigoBrand-dark"
            >
              Сбросить поиск
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((item) => (
              <article
                key={item.url}
                className="group flex flex-col overflow-hidden rounded-card border border-gray-200 bg-white shadow-editorial transition hover:-translate-y-1 hover:shadow-editorial-hover"
              >
                <div className="flex h-36 flex-col justify-between bg-gradient-to-br from-indigoBrand to-indigoBrand-dark p-5 text-white">
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-full bg-white/15 px-3 py-1 font-semibold">{item.tag}</span>
                    <span className="tabular-nums font-bold text-amberCta">{item.date}</span>
                  </div>
                  <div className="h-1 w-12 rounded-full bg-amberCta" />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-lg font-bold leading-snug text-slateDark">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-indigoBrand hover:underline"
                    >
                      {item.title}
                    </a>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slateMuted">{item.excerpt}</p>
                  <div className="mt-auto pt-5">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-extrabold text-amberCta hover:text-amberCta-hover"
                    >
                      Читать далее →
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Pagination */}
        {!q && (
          <nav className="mt-12 flex flex-wrap items-center justify-center gap-2" aria-label="Пагинация новостей">
            {PAGES.map((p, idx) =>
              p === '…' ? (
                <span key={`dots-${idx}`} className="px-2 text-sm font-bold text-slateMuted">…</span>
              ) : (
                <button
                  key={p}
                  type="button"
                  onClick={() => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className={`tabular-nums flex h-10 min-w-[2.5rem] items-center justify-center rounded-full px-3 text-sm font-bold transition ${
                    page === p
                      ? 'bg-indigoBrand text-white shadow-sm'
                      : 'border border-gray-200 bg-white text-slateDark hover:border-indigoBrand hover:text-indigoBrand'
                  }`}
                >
                  {p}
                </button>
              )
            )}
          </nav>
        )}
      </section>
    </SmaShell>
  );
}
