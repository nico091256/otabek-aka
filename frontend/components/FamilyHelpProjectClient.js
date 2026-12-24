'use client';
import { useState } from 'react';
import Link from 'next/link';
import SmaShell from './SmaShell';

const DIRECTIONS = [
  {
    title: 'Информационная помощь',
    desc: 'Помогаем семьям принять диагноз и научиться полноценно жить с ним: предоставляем достоверную информацию, оцениваем индивидуальные потребности семьи, обеспечиваем долгосрочное информационное сопровождение, составляем план действий при конкретных симптомах и включаем в сообщество.',
    href: '/u-vas-sma/information-assistance/'
  },
  {
    title: 'Юридическая помощь по лекарственной терапии',
    desc: 'Консультируем пациентов, семьи и врачей по вопросам доступа к лекарственной терапии, чтобы дети и взрослые могли эффективно начать и регулярно продолжать лечение.',
    href: '/pomoshh-semjam/hotline/'
  },
  {
    title: 'Адресная помощь',
    desc: 'Помогаем пациентам со СМА в приобретении жизненно необходимого медицинского оборудования и предоставляем срочные наборы безопасности при непосредственной угрозе жизни ребёнка.',
    href: '/u-vas-sma/targeted-help/'
  },
  {
    title: 'Клиника СМА',
    desc: 'Ежегодная комплексная программа с индивидуальным ведением случая семьи, консультациями координатора и персональными приёмами профильных медицинских специалистов.',
    href: '/proekty/klinika-sma/'
  }
];

const RESULTS = [
  { metric: '12 000+', text: 'Обращений различной сложности обработано от пациентов, семей и специалистов; запущены онлайн- и очные встречи родителей и группы взаимопомощи.' },
  { metric: '500+', text: 'Семей в разных регионах России получили адресную помощь оборудованием и расходными материалами.' },
  { metric: '40+', text: 'Клиник СМА проведено при участии более 150 семей.' },
  { metric: '200+', text: 'Информационных материалов опубликовано (статьи, брошюры, книги) по лечению и паллиативной помощи при СМА.' },
  { metric: 'Август', text: 'Ежегодное участие российского СМА-сообщества в международной информационной кампании «Август – месяц осведомленности о СМА».' },
  { metric: 'Сотни', text: 'Пациентов с помощью специалистов юридической службы получили назначенные лекарства и лечение за счёт бюджета.' }
];

const PRESETS = [300, 500, 1000, 1500, 3000];
const OFFER_PDF = 'http://f-sma.ru/wp-content/uploads/2019/11/Contract-of-the-offer.pdf';
const POLICY_PDF = 'https://f-sma.ru/wp-content/uploads/2019/11/politics.pdf';

export default function FamilyHelpProjectClient() {
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState('card');
  const [preset, setPreset] = useState(500);
  const [custom, setCustom] = useState('');
  const [purpose, setPurpose] = useState('Пожертвование');
  const [monthly, setMonthly] = useState(false);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState(null);

  const q = query.trim().toLowerCase();
  const dirs = !q ? DIRECTIONS : DIRECTIONS.filter((d) => `${d.title} ${d.desc}`.toLowerCase().includes(q));
  const res = !q ? RESULTS : RESULTS.filter((r) => `${r.metric} ${r.text}`.toLowerCase().includes(q));
  const activeAmount = preset !== null ? preset : Number(custom.replace(/\D/g, '')) || 0;

  const submit = (e) => {
    e.preventDefault();
    if (activeAmount < 50) return setStatus({ ok: false, text: 'Укажите сумму от 50 руб.' });
    if (!consent) return setStatus({ ok: false, text: 'Подтвердите согласие с условиями Соглашения и Политикой конфиденциальности.' });
    setStatus({
      ok: true,
      text: `Спасибо! Платёж на сумму ${activeAmount} руб. (${monthly ? 'ежемесячно' : 'разово'}), назначение «${purpose || 'Пожертвование'}» сформирован.`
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
            <span className="font-semibold text-indigoBrand">Помощь семьям</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-3">
              <h1 className="text-3xl font-extrabold text-indigoBrand sm:text-5xl">Помощь семьям</h1>
              <p className="text-base leading-relaxed text-slateMuted">
                Фонд «Семьи СМА» объединяет неравнодушных профессионалов для поддержки семей, столкнувшихся со спинальной мышечной атрофией. Своевременная достоверная информация и качественный уход напрямую влияют на качество и продолжительность жизни — при комплексной информационной, адресной, психологической, юридической и медицинской поддержке пациенты со СМА путешествуют, учатся и работают.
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
            <h2 className="border-l-4 border-amberCta pl-4 text-2xl font-extrabold text-indigoBrand">
              Какую проблему решаем
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slateMuted sm:text-base">
              После постановки диагноза родители сталкиваются с растерянностью и нехваткой знаний о заболевании, сложностями в оценке состояния ребёнка и отсутствием необходимого оборудования. Неправильный уход приводит к вторичным осложнениям, а физические барьеры и неготовность общества вызывают социальную изоляцию и эмоциональную замкнутость без своевременной поддержки.
            </p>
          </div>

          <div className="rounded-card border border-gray-200 bg-indigoBrand p-6 text-white shadow-editorial sm:p-8">
            <h2 className="border-l-4 border-amberCta pl-4 text-2xl font-extrabold">Цель проекта</h2>
            <p className="mt-4 text-sm leading-relaxed text-white/90 sm:text-base">
              Повышение качества жизни российских пациентов со спинальной мышечной атрофией и их близких, помощь в адаптации к жизни с заболеванием и содействие в достижении максимальной самостоятельности и независимости.
            </p>
          </div>
        </section>

        {/* 4 Directions */}
        <section className="space-y-6">
          <h2 className="text-2xl font-extrabold text-indigoBrand sm:text-3xl">Направления проекта</h2>
          {dirs.length === 0 ? (
            <p className="text-sm text-slateMuted">Направления по запросу «{query}» не найдены.</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {dirs.map((d) => (
                <article
                  key={d.title}
                  className="flex flex-col justify-between rounded-card border border-gray-200 bg-white p-6 shadow-editorial transition hover:-translate-y-0.5 hover:shadow-editorial-hover"
                >
                  <div>
                    <h3 className="text-xl font-bold text-indigoBrand">{d.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slateMuted">{d.desc}</p>
                  </div>
                  <div className="mt-6">
                    <Link
                      href={d.href}
                      className="inline-block rounded-full bg-amberCta px-6 py-2.5 text-xs font-extrabold tracking-wide text-white hover:bg-amberCta-hover"
                    >
                      ПОДРОБНЕЕ
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Results */}
        <section className="space-y-6 rounded-card bg-softGray p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold text-indigoBrand sm:text-3xl">Результаты деятельности</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {res.map((r) => (
              <div key={r.metric} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <div className="tabular-nums text-3xl font-extrabold text-amberCta">{r.metric}</div>
                <p className="mt-2 text-sm leading-relaxed text-slateMuted">{r.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Поддержать проект */}
        <section id="support" className="space-y-6">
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

              <label className="flex cursor-pointer items-center gap-3 text-sm font-bold text-slateDark">
                <input type="checkbox" style={{ width: 'auto', margin: 0 }} checked={monthly} onChange={(e) => setMonthly(e.target.checked)} />
                Помогать ежемесячно
              </label>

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
            <div id="beznal" className="max-w-2xl rounded-card border border-gray-200 bg-white p-6 text-sm text-slateDark shadow-editorial">
              <p><b>р/с:</b> 40703810438000003439 в ПАО «Сбербанк России» г. Москва · БИК 044525225 · ИНН 7724342940</p>
            </div>
          )}
          {tab === 'sms' && (
            <div id="sms" className="max-w-2xl rounded-card border border-gray-200 bg-white p-6 text-sm text-slateMuted shadow-editorial">
              Отправьте СМС с кодовым словом СМА и суммой пожертвования на короткий номер фонда.
            </div>
          )}
          {tab === 'sber' && (
            <div id="sber" className="max-w-2xl rounded-card border border-gray-200 bg-white p-6 text-sm text-slateMuted shadow-editorial">
              В приложении Сбербанк Онлайн найдите «Семьи СМА» в разделе «Платежи» или по ИНН 7724342940.
            </div>
          )}
        </section>
      </div>
    </SmaShell>
  );
}
