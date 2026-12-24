'use client';
import { useState } from 'react';
import Link from 'next/link';
import SmaShell from './SmaShell';

const TOPICS = [
  'Имеет ли пациент право на бесплатное лекарственное обеспечение',
  'Как именно получить лекарственную терапию за счёт бюджета',
  'К какому врачу обратиться и кто назначает лечение',
  'Как происходит выбор конкретного лекарственного препарата',
  'Кто и куда подаёт заявку на обеспечение препаратом',
  'Какие медицинские и юридические документы необходимы',
  'Каковы ориентировочные сроки ожидания решения и препарата',
  'Возможна ли смена терапии и как правильно её оформить',
  'Что делать, если назначенное лечение было прервано',
  'Другие вопросы по получению и продолжению лекарственной терапии'
];

const ELIGIBLE = [
  'Законные представители детей со СМА',
  'Взрослые пациенты со СМА',
  'Врачи пациентов, которые нуждаются в получении терапии или уже её получают'
];

const PRESETS = [300, 500, 1000, 1500, 3000];
const OFFER_PDF = 'http://f-sma.ru/wp-content/uploads/2019/11/Contract-of-the-offer.pdf';
const POLICY_PDF = 'https://f-sma.ru/wp-content/uploads/2019/11/politics.pdf';

export default function HotlineLegalClient() {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState('');
  const [tab, setTab] = useState('card');
  const [preset, setPreset] = useState(500);
  const [custom, setCustom] = useState('');
  const [purpose, setPurpose] = useState('Пожертвование');
  const [monthly, setMonthly] = useState(false);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState(null);

  const copy = (val) => {
    navigator.clipboard?.writeText(val);
    setCopied(val);
    setTimeout(() => setCopied(''), 1500);
  };

  const q = query.trim().toLowerCase();
  const topics = !q ? TOPICS : TOPICS.filter((t) => t.toLowerCase().includes(q));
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
      {/* Header, Breadcrumb, Search */}
      <section className="border-b border-gray-200 bg-softGray py-10">
        <div className="mx-auto max-w-7xl space-y-5 px-4 sm:px-6 lg:px-8">
          <nav className="text-xs font-medium text-slateMuted" aria-label="Breadcrumb">
            <Link href="/ru" className="hover:text-indigoBrand">Главная</Link>
            <span className="mx-2">»</span>
            <Link href="/novosti/" className="hover:text-indigoBrand">Новости</Link>
            <span className="mx-2">»</span>
            <span className="font-semibold text-indigoBrand">Юридическая служба по лекарственной терапии</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-3">
              <h1 className="text-3xl font-extrabold text-indigoBrand sm:text-5xl">
                Юридическая служба по лекарственной терапии
              </h1>
              <p className="text-base leading-relaxed text-slateMuted">
                Фонд «Семьи СМА» оказывает консультативную и юридическую помощь по вопросам получения лекарственной терапии при спинальной мышечной атрофии за счёт бюджетного финансирования.
              </p>
            </div>
            <div className="w-full lg:w-80">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск по сайту..."
                aria-label="Поиск по вопросам службы"
                className="m-0 w-full rounded-full border border-gray-300 bg-white px-5 py-3 text-sm text-slateDark outline-none focus:border-indigoBrand"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        {/* 10 Consultation Topics */}
        <section className="space-y-5 rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8">
          <h2 className="border-l-4 border-amberCta pl-4 text-2xl font-extrabold text-indigoBrand">
            По каким вопросам можно обращаться
          </h2>
          {topics.length === 0 ? (
            <p className="text-sm text-slateMuted">Вопросы по запросу «{query}» не найдены.</p>
          ) : (
            <ul className="grid gap-2.5 text-sm text-slateDark md:grid-cols-2">
              {topics.map((t) => (
                <li key={t} className="flex items-start gap-2.5 rounded-xl bg-softGray px-4 py-3">
                  <span className="font-bold text-amberCta">✓</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          )}
          <p className="text-sm leading-relaxed text-slateMuted">
            Специалисты помогают прояснить ситуацию, отвечают на вопросы, содействуют в подготовке документов и выстраивании плана действий — от разовой консультации до полного сопровождения до результата.
          </p>
          <div className="rounded-xl border border-amberCta/40 bg-amberCta-soft p-4 text-sm font-extrabold text-slateDark">
            Фонд не оказывает помощь в сборе средств и покупке лекарственной терапии.
          </div>
        </section>

        {/* Eligibility & How to Reach Out */}
        <section className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 rounded-card border border-gray-200 bg-softGray p-6 sm:p-8 lg:col-span-7">
            <h2 className="text-xl font-extrabold text-indigoBrand">Кто может обратиться за помощью</h2>
            <ul className="space-y-2 text-sm font-medium text-slateDark">
              {ELIGIBLE.map((e) => (
                <li key={e} className="flex items-start gap-2">
                  <span className="font-bold text-indigoBrand">•</span>
                  <span>{e}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm leading-relaxed text-slateMuted">
              Обязательное условие — подтверждённый ДНК-тестом диагноз СМА. Если тест ещё не выполнен, вы можете воспользоваться{' '}
              <a href="https://f-sma.ru/all-sma/genetics/kak-sdat-analiz-na-sma-desplatno/" target="_blank" rel="noreferrer" className="font-semibold text-indigoBrand underline">
                программой бесплатной генетической диагностики ↗
              </a>.
            </p>
            <p className="rounded-xl bg-white p-3.5 text-xs text-slateMuted">
              Просим волонтёров, помощников и третьих лиц не звонить напрямую — для эффективной работы важно, чтобы обращались сами родители или официальные представители пациента.
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-card bg-indigoBrand p-6 text-white shadow-editorial sm:p-8 lg:col-span-5">
            <div className="space-y-4">
              <h2 className="text-xl font-extrabold">Как обратиться за помощью</h2>
              <div className="space-y-2.5 rounded-2xl bg-white/10 p-4 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <a href="tel:+79031635247" className="tabular-nums text-sm font-extrabold text-amberCta underline">
                    📞 +7 903-163-52-47
                  </a>
                  <button type="button" onClick={() => copy('+7 903-163-52-47')} className="rounded-full bg-white/15 px-3 py-1 font-semibold">
                    {copied === '+7 903-163-52-47' ? 'Скопировано ✓' : 'Копировать'}
                  </button>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <a href="mailto:hotcentre@f-sma.ru" className="text-sm font-bold text-white underline">
                    ✉ hotcentre@f-sma.ru
                  </a>
                  <button type="button" onClick={() => copy('hotcentre@f-sma.ru')} className="rounded-full bg-white/15 px-3 py-1 font-semibold">
                    {copied === 'hotcentre@f-sma.ru' ? 'Скопировано ✓' : 'Копировать'}
                  </button>
                </div>
                <p className="text-white/80">Звонки принимаются в рабочие дни (пн–пт) с 9:00 до 18:00 по московскому времени.</p>
              </div>
              <p className="text-xs text-white/85">
                Также просим{' '}
                <Link href="/proekty/reestr-sma/" className="font-bold text-amberCta underline">
                  заполнить анкету реестра СМА
                </Link>.
              </p>
            </div>
          </div>
        </section>

        {/* Why Effective */}
        <section className="rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8">
          <h2 className="text-xl font-extrabold text-indigoBrand">
            Почему помощь нашей юридической службы – это эффективно?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slateMuted sm:text-base">
            Служба работает с момента появления первой лекарственной терапии при СМА в мире. Накопленная практика, знание правовых механизмов и совместная работа специалистов с семьями позволяют находить решения даже в сложных случаях.{' '}
            <Link href="/u-vas-sma/" className="font-bold text-indigoBrand underline">
              Прочитайте про другие виды помощи →
            </Link>
          </p>
        </section>

        {/* Donation Block */}
        <section className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl font-extrabold text-indigoBrand sm:text-3xl">Поддержать работу фонда</h2>
            <p className="text-sm text-slateMuted">
              Мы постоянно отслеживаем, переводим и адаптируем мировые новости и материалы о СМА, поддерживаем работу горячей линии и программ помощи. Вы можете поддержать нас любым удобным способом:
            </p>
          </div>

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
                    Выбранная сумма будет списываться автоматически ежемесячно. Отменить подписку можно в любой момент.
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

        {/* Article Metadata */}
        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-gray-200 pt-6 text-xs text-slateMuted">
          <span>Опубликовано: <b>1 октября 2019</b></span>
          <div className="flex flex-wrap gap-2">
            <a href="https://f-sma.ru/tag/lekarstva/" target="_blank" rel="noreferrer" className="rounded-full bg-indigoBrand-soft px-3 py-1 font-bold text-indigoBrand hover:bg-indigoBrand hover:text-white">
              #лекарства
            </a>
            <a href="https://f-sma.ru/tag/semi-sma/" target="_blank" rel="noreferrer" className="rounded-full bg-indigoBrand-soft px-3 py-1 font-bold text-indigoBrand hover:bg-indigoBrand hover:text-white">
              #Семьи СМА
            </a>
          </div>
        </footer>
      </div>
    </SmaShell>
  );
}
