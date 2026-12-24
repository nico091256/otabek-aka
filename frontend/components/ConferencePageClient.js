'use client';
import { useState } from 'react';
import Link from 'next/link';
import SmaShell from './SmaShell';

const CONFERENCES = [
  { date: '08.11.2024', title: 'IX Конференция СМА. Подведение итогов', url: 'https://f-sma.ru/konferencija-sma-itogi/ixconferenceresults/' },
  { date: '01.10.2023', title: 'VIII Конференция СМА. Подведение итогов', url: 'https://f-sma.ru/konferencija-sma-itogi/viiiconferenceresults/' },
  { date: '03.10.2022', title: 'VII Конференция СМА. Подведение итогов', url: 'https://f-sma.ru/konferencija-sma-itogi/viiconferenceresults/' },
  { date: '14.09.2020', title: 'V Конференция СМА. Подведение итогов', url: 'https://f-sma.ru/smaconference/konf-2020/' },
  { date: '17.10.2019', title: 'IV Конференция СМА. Подведение итогов', url: 'https://f-sma.ru/konferencija-sma-itogi/iv-konferenciya-sma-podvedenie-itogov/' },
  { date: '10.10.2018', title: 'III Конференция СМА. Подведение итогов', url: 'https://f-sma.ru/konferencija-sma-itogi/iii-konferenc/' }
];

const TESTIMONIALS = [
  {
    author: 'Ольга Германенко',
    role: 'Учредитель и директор БФ «Семьи СМА»',
    quote: 'Конференция СМА — это место, где врачи и пациенты встречаются на равных, где рождается живой человеческий контакт и появляется понимание, как практически организовать жизнь и уход после постановки диагноза.'
  },
  {
    author: 'Анонимный отзыв',
    role: 'Участник конференции',
    quote: 'Сравнивая VIII конференцию с самой первой, видишь колоссальный прогресс: от поиска базовой информации мы пришли к реальной терапии и выстроенным стандартам помощи.'
  },
  {
    author: 'Куликова Н.В.',
    role: 'Участник конференции',
    quote: 'Очень ценно, что предусмотрены отдельные потоки для врачей и родителей, сильный состав лекторов, возможность задать вопросы и пообщаться в перерывах. Хочется ещё больше практических живых демонстраций!'
  },
  {
    author: 'Анонимный отзыв',
    role: 'Региональный участник',
    quote: 'Благодарю за актуальные темы и практические рекомендации, которые действительно помогают пациентам и семьям в отдалённых регионах.'
  },
  {
    author: 'Сахарова Е.В.',
    role: 'Специалист / участник',
    quote: 'Огромная благодарность команде фонда за прекрасно организованное, продуманное до мелочей и практически ценное мероприятие.'
  }
];

const PRESETS = [300, 500, 1000, 1500, 3000];
const OFFER_PDF = 'http://f-sma.ru/wp-content/uploads/2019/11/Contract-of-the-offer.pdf';
const POLICY_PDF = 'https://f-sma.ru/wp-content/uploads/2019/11/politics.pdf';

export default function ConferencePageClient() {
  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [tab, setTab] = useState('card');
  const [preset, setPreset] = useState(500);
  const [custom, setCustom] = useState('');
  const [purpose, setPurpose] = useState('Пожертвование');
  const [monthly, setMonthly] = useState(false);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState(null);

  const q = query.trim().toLowerCase();
  const confs = !q ? CONFERENCES : CONFERENCES.filter((c) => `${c.date} ${c.title}`.toLowerCase().includes(q));
  const revs = !q ? TESTIMONIALS : TESTIMONIALS.filter((t) => `${t.author} ${t.role} ${t.quote}`.toLowerCase().includes(q));
  const visibleConfs = q || showAll ? confs : confs.slice(0, 3);
  const activeAmount = preset !== null ? preset : Number(custom.replace(/\D/g, '')) || 0;

  const submit = (e) => {
    e.preventDefault();
    if (activeAmount < 50) return setStatus({ ok: false, text: 'Укажите сумму от 50 руб.' });
    if (!consent) return setStatus({ ok: false, text: 'Подтвердите согласие с условиями Соглашения и Политикой конфиденциальности.' });
    setStatus({
      ok: true,
      text: `Спасибо! Платёж ${activeAmount} руб. (${monthly ? 'ежемесячно' : 'разово'}), назначение «${purpose || 'Пожертвование'}» сформирован.`
    });
  };

  return (
    <SmaShell>
      {/* Header, Breadcrumb, Search, Overview */}
      <section className="border-b border-gray-200 bg-softGray py-10">
        <div className="mx-auto max-w-7xl space-y-5 px-4 sm:px-6 lg:px-8">
          <nav className="text-xs font-medium text-slateMuted" aria-label="Breadcrumb">
            <Link href="/ru" className="hover:text-indigoBrand">Главная</Link>
            <span className="mx-2">»</span>
            <Link href="/proekty/" className="hover:text-indigoBrand">Проекты</Link>
            <span className="mx-2">»</span>
            <span className="font-semibold text-indigoBrand">Конференция СМА</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-3">
              <h1 className="text-3xl font-extrabold text-indigoBrand sm:text-5xl">Конференция СМА</h1>
              <p className="text-base leading-relaxed text-slateMuted">
                Ежегодная встреча врачей и пациентов со СМА, проводимая с 2016 года. В программе: международный и российский опыт терапии и поддержки, стандарты ухода, респираторная поддержка, физическая терапия и ортопедия, диетология, фармацевтические разработки, этические вопросы, практические мастер-классы и живой обмен опытом между семьями с участием ведущих российских и международных экспертов.
              </p>
            </div>
            <div className="w-full lg:w-80">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск по сайту..."
                aria-label="Поиск по конференциям и отзывам"
                className="m-0 w-full rounded-full border border-gray-300 bg-white px-5 py-3 text-sm text-slateDark outline-none focus:border-indigoBrand"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 lg:px-8">
        {/* Мы провели */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-extrabold text-indigoBrand sm:text-3xl">Мы провели</h2>
            {!q && confs.length > 3 && (
              <button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                className="rounded-full border border-indigoBrand px-5 py-2 text-xs font-bold text-indigoBrand hover:bg-indigoBrand-soft"
              >
                {showAll ? 'Скрыть' : 'Показать еще'}
              </button>
            )}
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {visibleConfs.map((c) => (
              <a
                key={c.url}
                href={c.url}
                target="_blank"
                rel="noreferrer"
                className="flex flex-col justify-between rounded-card border border-gray-200 bg-white p-6 shadow-editorial transition hover:-translate-y-0.5 hover:shadow-editorial-hover"
              >
                <div>
                  <span className="tabular-nums text-xs font-bold text-amberCta">{c.date}</span>
                  <h3 className="mt-2 text-lg font-bold leading-snug text-slateDark">{c.title}</h3>
                </div>
                <span className="mt-5 text-xs font-bold text-indigoBrand">Подведение итогов ↗</span>
              </a>
            ))}
          </div>
        </section>

        {/* Отзывы */}
        <section className="space-y-6 rounded-card bg-softGray p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold text-indigoBrand sm:text-3xl">Отзывы</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {revs.map((t, idx) => (
              <blockquote
                key={`${t.author}-${idx}`}
                className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                <p className="text-sm italic leading-relaxed text-slateMuted">«{t.quote}»</p>
                <footer className="mt-5 border-t border-gray-100 pt-3">
                  <div className="text-sm font-bold text-indigoBrand">{t.author}</div>
                  <div className="text-xs text-slateMuted">{t.role}</div>
                </footer>
              </blockquote>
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
