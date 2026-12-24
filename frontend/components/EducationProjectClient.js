'use client';
import { useState } from 'react';
import Link from 'next/link';
import SmaShell from './SmaShell';

const ACTIVITIES = [
  {
    title: 'Конференция СМА',
    desc: 'Крупнейшее в России событие по СМА, объединяющее специалистов и семьи с 2016 года: международный и российский опыт, стандарты ухода, респираторная поддержка, физическая терапия и ортопедия, диетология, новые препараты и этические вопросы.',
    cta: 'Подробнее',
    href: '/proekty/konferencija-sma/'
  },
  {
    title: 'Школа СМА',
    desc: 'Региональные выездные образовательные мероприятия: семинары для врачей и семей, лекции и открытые консультации пациентов с участием профильных специалистов с учётом задач конкретного региона.'
  },
  {
    title: 'Вебинары',
    desc: 'Регулярные онлайн-вебинары экспертов фонда по лекарственной терапии, реабилитации, уходу и правовым вопросам.',
    cta: 'Смотреть записи вебинаров',
    href: 'https://youtube.com/playlist?list=PLA2hg_KjDX9pcZKSMGqcx8eS_eiGkbCn7&feature=shared',
    external: true
  },
  {
    title: 'Брошюры и книги',
    desc: 'Подготовка литературы по всем аспектам СМА, перевод международных исследований и публикаций в открытом электронном и печатном виде.',
    cta: 'Читать брошюры и книги',
    href: '/all-sma/biblioteka/'
  },
  {
    title: 'Портал о СМА',
    desc: 'Российский информационный ресурс о заболевании, нюансах ухода, клинических исследованиях и последних научных достижениях.',
    cta: 'Подробнее',
    href: '/all-sma/'
  },
  {
    title: 'Видеоролики',
    desc: 'Серия видеоруководств «В помощь родителям» с ответами на частые вопросы о СМА и практических навыках ухода.',
    cta: 'Смотреть видеоролики',
    href: 'https://www.youtube.com/playlist?list=PLA2hg_KjDX9rpGObQc_bixch7ojEUhSLi',
    external: true
  }
];

const STATS = [
  { n: '8', l: 'Конференций' },
  { n: '7', l: 'Школ СМА' },
  { n: '96', l: 'Вебинаров' },
  { n: '8726', l: 'Слушателей' }
];

const EVENTS = [
  { date: '08.11.2024', title: 'IX Конференция СМА. Подведение итогов', url: 'https://f-sma.ru/konferencija-sma-itogi/ixconferenceresults/' },
  { date: '01.10.2023', title: 'VIII Конференция СМА. Подведение итогов', url: 'https://f-sma.ru/konferencija-sma-itogi/viiiconferenceresults/' },
  { date: '03.10.2022', title: 'VII Конференция СМА. Подведение итогов', url: 'https://f-sma.ru/konferencija-sma-itogi/viiconferenceresults/' },
  { date: '14.09.2020', title: 'V Конференция СМА. Подведение итогов', url: 'https://f-sma.ru/smaconference/konf-2020/' },
  { date: '28.02.2020', title: 'В Красноярске прошла первая «Школа СМА» в 2020 году', url: 'https://f-sma.ru/shkola-sma-otzyvy/krasnojarsk/' },
  { date: '26.12.2019', title: 'В Петербурге прошла последняя в этом году Школа СМА', url: 'https://f-sma.ru/shkola-sma-otzyvy/piter2019/' }
];

const PRESETS = [300, 500, 1000, 1500, 3000];
const OFFER_PDF = 'http://f-sma.ru/wp-content/uploads/2019/11/Contract-of-the-offer.pdf';
const POLICY_PDF = 'https://f-sma.ru/wp-content/uploads/2019/11/politics.pdf';

export default function EducationProjectClient() {
  const [query, setQuery] = useState('');
  const [showAllEvents, setShowAllEvents] = useState(false);
  const [tab, setTab] = useState('card');
  const [preset, setPreset] = useState(500);
  const [custom, setCustom] = useState('');
  const [purpose, setPurpose] = useState('Пожертвование');
  const [monthly, setMonthly] = useState(false);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState(null);

  const q = query.trim().toLowerCase();
  const acts = !q ? ACTIVITIES : ACTIVITIES.filter((a) => `${a.title} ${a.desc}`.toLowerCase().includes(q));
  const evs = !q ? EVENTS : EVENTS.filter((e) => `${e.date} ${e.title}`.toLowerCase().includes(q));
  const visibleEvents = q || showAllEvents ? evs : evs.slice(0, 3);
  const activeAmount = preset !== null ? preset : Number(custom.replace(/\D/g, '')) || 0;

  const submit = (e) => {
    e.preventDefault();
    if (activeAmount < 50) return setStatus({ ok: false, text: 'Укажите сумму от 50 руб.' });
    if (!consent) return setStatus({ ok: false, text: 'Подтвердите согласие с условиями Соглашения и Политикой конфиденциальности.' });
    setStatus({
      ok: true,
      text: `Спасибо! Платёж ${activeAmount} руб. (${monthly ? 'ежемесячно' : 'разово'}), назначение «${purpose || 'Пожертвование'}» готов.`
    });
  };

  return (
    <SmaShell>
      {/* Header, Breadcrumb, Search */}
      <section className="border-b border-gray-200 bg-softGray py-10">
        <div className="mx-auto max-w-7xl space-y-5 px-4 sm:px-6 lg:px-8">
          <nav className="text-xs font-medium text-slateMuted" aria-label="Breadcrumb">
            <Link href="/ru" className="hover:text-indigoBrand">Главная</Link>
            <span className="mx-2">»</span>
            <Link href="/proekty/" className="hover:text-indigoBrand">Проекты</Link>
            <span className="mx-2">»</span>
            <span className="font-semibold text-indigoBrand">Обучение и развитие</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-3">
              <h1 className="text-3xl font-extrabold text-indigoBrand sm:text-5xl">Обучение и развитие</h1>
              <p className="text-base leading-relaxed text-slateMuted">
                Проект направлен на развитие системы помощи пациентам со СМА и их семьям, повышение её качества, внедрение современных стандартов, рост осведомлённости о заболевании и повышение квалификации специалистов.
              </p>
            </div>
            <div className="w-full lg:w-80">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск по сайту..."
                aria-label="Поиск по проекту"
                className="m-0 w-full rounded-full border border-gray-300 bg-white px-5 py-3 text-sm text-slateDark outline-none focus:border-indigoBrand"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 lg:px-8">
        {/* Problem & Goal */}
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8">
            <h2 className="border-l-4 border-amberCta pl-4 text-2xl font-extrabold text-indigoBrand">Какую проблему решаем</h2>
            <p className="mt-4 text-sm leading-relaxed text-slateMuted sm:text-base">
              Недостаток знаний о СМА среди врачей, пациентов и их близких приводит к несвоевременной или неполной помощи, трудностям в медицинском ведении, потере времени на поиск и проверку информации, снижению качества ухода и предотвратимым вторичным осложнениям.
            </p>
          </div>
          <div className="rounded-card bg-indigoBrand p-6 text-white shadow-editorial sm:p-8">
            <h2 className="border-l-4 border-amberCta pl-4 text-2xl font-extrabold">Цель</h2>
            <p className="mt-4 text-sm leading-relaxed text-white/90 sm:text-base">
              Обеспечение своевременной и доступной информацией о заболевании каждого человека со СМА, его семьи и вовлечённых медицинских специалистов.
            </p>
          </div>
        </section>

        {/* Что мы делаем */}
        <section className="space-y-6">
          <h2 className="text-2xl font-extrabold text-indigoBrand sm:text-3xl">Что мы делаем</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {acts.map((a) => (
              <article
                key={a.title}
                className="flex flex-col justify-between rounded-card border border-gray-200 bg-white p-6 shadow-editorial transition hover:-translate-y-0.5 hover:shadow-editorial-hover"
              >
                <div>
                  <h3 className="text-lg font-bold text-indigoBrand">{a.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slateMuted">{a.desc}</p>
                </div>
                {a.cta && (
                  <div className="mt-5 pt-2">
                    {a.external ? (
                      <a href={a.href} target="_blank" rel="noreferrer" className="text-xs font-extrabold text-amberCta hover:underline">
                        {a.cta} ↗
                      </a>
                    ) : (
                      <Link href={a.href} className="text-xs font-extrabold text-amberCta hover:underline">
                        {a.cta} →
                      </Link>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Наши достижения */}
        <section className="rounded-card bg-indigoBrand p-8 text-white sm:p-10">
          <h2 className="mb-8 text-center text-2xl font-extrabold sm:text-3xl">Наши достижения</h2>
          <div className="grid grid-cols-2 gap-6 text-center md:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.l} className="rounded-2xl bg-white/10 p-5">
                <div className="tabular-nums text-4xl font-extrabold text-amberCta sm:text-5xl">{s.n}</div>
                <div className="mt-1 text-sm font-semibold text-white/90">{s.l}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Мероприятия */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-extrabold text-indigoBrand sm:text-3xl">Мероприятия</h2>
            {!q && evs.length > 3 && (
              <button
                type="button"
                onClick={() => setShowAllEvents((v) => !v)}
                className="rounded-full border border-indigoBrand px-5 py-2 text-xs font-bold text-indigoBrand hover:bg-indigoBrand-soft"
              >
                {showAllEvents ? 'Скрыть' : 'Показать еще'}
              </button>
            )}
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {visibleEvents.map((ev) => (
              <a
                key={ev.url}
                href={ev.url}
                target="_blank"
                rel="noreferrer"
                className="flex flex-col justify-between rounded-card border border-gray-200 bg-softGray p-6 transition hover:-translate-y-0.5 hover:bg-white hover:shadow-editorial"
              >
                <div>
                  <span className="tabular-nums text-xs font-bold text-amberCta">{ev.date}</span>
                  <h3 className="mt-2 text-base font-bold leading-snug text-slateDark">{ev.title}</h3>
                </div>
                <span className="mt-4 text-xs font-bold text-indigoBrand">Открыть итоги ↗</span>
              </a>
            ))}
          </div>
        </section>

        {/* Поддержать проект */}
        <section className="space-y-6">
          <h2 className="text-2xl font-extrabold text-indigoBrand sm:text-3xl">Поддержать проект</h2>
          <div className="flex flex-wrap gap-2">
            {[
              ['card', 'Банковская карта'],
              ['beznal', 'Реквизиты для безналичного перевода'],
              ['sms', 'СМС'],
              ['sber', 'Сбербанк Онлайн']
            ].map(([id, lbl]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  tab === id ? 'bg-indigoBrand text-white' : 'bg-softGray text-slateMuted hover:text-indigoBrand'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          {tab === 'card' && (
            <form onSubmit={submit} className="max-w-2xl space-y-5 rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8">
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {PRESETS.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => { setPreset(amt); setCustom(''); setStatus(null); }}
                    className={`tabular-nums rounded-xl border py-3 text-sm font-bold ${
                      preset === amt ? 'border-amberCta bg-amberCta-soft text-slateDark' : 'border-gray-200 bg-softGray text-slateDark'
                    }`}
                  >
                    {amt} руб.
                  </button>
                ))}
                <input
                  type="text"
                  inputMode="numeric"
                  value={custom}
                  onChange={(e) => { setPreset(null); setCustom(e.target.value.replace(/\D/g, '')); setStatus(null); }}
                  placeholder="Другая сумма"
                  className="tabular-nums m-0 rounded-xl border border-gray-200 px-3 py-3 text-sm font-semibold outline-none focus:border-indigoBrand"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slateMuted">Назначение пожертвования</label>
                <input
                  type="text"
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  className="m-0 w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-indigoBrand"
                />
              </div>

              <div className="rounded-xl bg-softGray p-4">
                <label className="flex cursor-pointer items-center gap-3 text-sm font-bold text-slateDark">
                  <input type="checkbox" style={{ width: 'auto', margin: 0 }} checked={monthly} onChange={(e) => setMonthly(e.target.checked)} />
                  Помогать ежемесячно
                </label>
                {monthly && (
                  <p className="mt-2 text-xs text-slateMuted">
                    Выбранная сумма будет списываться автоматически ежемесячно. Подписку можно отменить в любой момент.
                  </p>
                )}
              </div>

              <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-slateMuted">
                <input type="checkbox" style={{ width: 'auto', margin: '3px 0 0' }} checked={consent} onChange={(e) => setConsent(e.target.checked)} />
                <span>
                  Я согласен с условиями{' '}
                  <a href={OFFER_PDF} target="_blank" rel="noreferrer" className="font-semibold text-indigoBrand underline">Соглашения</a>{' '}
                  и{' '}
                  <a href={POLICY_PDF} target="_blank" rel="noreferrer" className="font-semibold text-indigoBrand underline">Политикой конфиденциальности</a>.
                </span>
              </label>

              <button type="submit" className="tabular-nums w-full rounded-full bg-amberCta py-3.5 text-sm font-extrabold text-white hover:bg-amberCta-hover">
                ПОЖЕРТВОВАТЬ {activeAmount > 0 ? `· ${activeAmount} руб.` : ''}
              </button>

              {status && (
                <p className={`rounded-xl px-4 py-3 text-xs font-semibold ${status.ok ? 'bg-indigoBrand-soft text-indigoBrand' : 'bg-red-50 text-red-700'}`}>
                  {status.text}
                </p>
              )}
            </form>
          )}

          {tab === 'beznal' && (
            <div className="max-w-2xl rounded-card border border-gray-200 bg-white p-6 text-sm text-slateDark shadow-editorial">
              <b>р/с:</b> 40703810438000003439 в ПАО «Сбербанк России» г. Москва · БИК 044525225 · ИНН 7724342940
            </div>
          )}
          {tab === 'sms' && (
            <div className="max-w-2xl rounded-card border border-gray-200 bg-white p-6 text-sm text-slateMuted shadow-editorial">
              Отправьте СМС со словом СМА и суммой пожертвования на короткий номер фонда.
            </div>
          )}
          {tab === 'sber' && (
            <div className="max-w-2xl rounded-card border border-gray-200 bg-white p-6 text-sm text-slateMuted shadow-editorial">
              Найдите «Семьи СМА» в приложении Сбербанк Онлайн в разделе «Платежи» или по ИНН 7724342940.
            </div>
          )}
        </section>
      </div>
    </SmaShell>
  );
}
