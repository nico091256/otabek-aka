'use client';
import { useState } from 'react';
import Link from 'next/link';
import SmaShell from './SmaShell';

const PRESETS = [300, 500, 1000, 1500, 3000];
const OFFER_PDF = 'http://f-sma.ru/wp-content/uploads/2019/11/Contract-of-the-offer.pdf';
const POLICY_PDF = 'https://f-sma.ru/wp-content/uploads/2023/12/Politics.pdf';

const TABS = [
  { id: 'card', label: 'Банковская карта', hash: '#card' },
  { id: 'beznal', label: 'Реквизиты для безналичного перевода', hash: '#beznal' },
  { id: 'valuta', label: 'Реквизиты для перевода в иностранной валюте', hash: '#valuta' },
  { id: 'sms', label: 'СМС', hash: '#sms' },
  { id: 'sber', label: 'Сбербанк Онлайн', hash: '#sber' }
];

export default function HelpPageClient() {
  const [tab, setTab] = useState('card');
  const [preset, setPreset] = useState(500);
  const [custom, setCustom] = useState('');
  const [purpose, setPurpose] = useState('Пожертвование');
  const [monthly, setMonthly] = useState(false);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState(null);

  const activeAmount = preset !== null ? preset : Number(custom.replace(/\D/g, '')) || 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (activeAmount < 50) {
      setStatus({ ok: false, text: 'Укажите сумму пожертвования (не менее 50 руб.).' });
      return;
    }
    if (!consent) {
      setStatus({ ok: false, text: 'Необходимо согласие с условиями Соглашения и Политикой конфиденциальности.' });
      return;
    }
    setStatus({
      ok: true,
      text: `Спасибо! Подготовлен платёж: ${activeAmount} руб. (${monthly ? 'ежемесячно' : 'разово'}), назначение «${purpose || 'Пожертвование'}».`
    });
  };

  return (
    <SmaShell>
      {/* Breadcrumb & Title */}
      <section className="border-b border-gray-200 bg-softGray py-10">
        <div className="mx-auto max-w-7xl space-y-3 px-4 sm:px-6 lg:px-8">
          <nav className="text-xs font-medium text-slateMuted">
            <Link href="/ru" className="hover:text-indigoBrand">Главная</Link>
            <span className="mx-2">»</span>
            <Link href="/fund/" className="hover:text-indigoBrand">О фонде</Link>
            <span className="mx-2">»</span>
            <span className="font-semibold text-indigoBrand">Помочь</span>
          </nav>
          <h1 className="text-3xl font-extrabold text-indigoBrand sm:text-5xl">Помочь фонду</h1>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 lg:px-8">
        {/* Intro & Support Contact Note */}
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 text-base leading-relaxed text-slateMuted lg:col-span-8">
            <p className="text-lg font-semibold text-slateDark">
              Спасибо, что зашли на страницу помощи! Ваша поддержка помогает детям и взрослым со спинальной мышечной атрофией (СМА) получать своевременную медицинскую и социальную помощь.
            </p>
            <p>
              Благодаря пожертвованиям фонд организует консультации специалистов, обеспечивает семьи оборудованием и содействует доступу к лекарственной терапии, проводит вебинары, издаёт брошюры, организует Школы СМА и ежегодную конференцию в Москве, переводит международные научные новости, информирует о клинических исследованиях и программах раннего доступа.
            </p>
            <p>
              Вы можете сделать разовое или регулярное ежемесячное пожертвование, приобрести и передать необходимые вещи или медицинское оборудование, а также установить ящик для сбора пожертвований.
            </p>
          </div>

          <aside className="rounded-card border border-gray-200 bg-softGray p-6 text-sm text-slateMuted lg:col-span-4">
            <div className="font-bold text-indigoBrand">Оферта и техподдержка</div>
            <p className="mt-2 leading-relaxed">
              Совершая пожертвование, вы принимаете условия{' '}
              <a href={OFFER_PDF} target="_blank" rel="noreferrer" className="font-semibold text-indigoBrand underline">
                оферты
              </a>.
            </p>
            <p className="mt-3 leading-relaxed">
              Если платёж не прошёл или возникли вопросы, напишите нам:{' '}
              <a href="mailto:smafond@f-sma.ru" className="font-semibold text-indigoBrand underline">
                smafond@f-sma.ru
              </a>.
            </p>
          </aside>
        </section>

        {/* Interactive Donation Methods */}
        <section id="donate-methods" className="space-y-6">
          <div className="flex flex-wrap gap-2 border-b border-gray-200 pb-4">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  tab === t.id
                    ? 'bg-indigoBrand text-white shadow-sm'
                    : 'bg-softGray text-slateMuted hover:bg-indigoBrand-soft hover:text-indigoBrand'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* 1. Банковская карта */}
          {tab === 'card' && (
            <form onSubmit={handleSubmit} className="max-w-2xl space-y-5 rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8">
              <h2 className="text-2xl font-extrabold text-indigoBrand">Пожертвование банковской картой</h2>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {PRESETS.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => { setPreset(amt); setCustom(''); setStatus(null); }}
                    className={`tabular-nums rounded-xl border py-3 text-sm font-bold transition ${
                      preset === amt
                        ? 'border-amberCta bg-amberCta-soft text-slateDark'
                        : 'border-gray-200 bg-softGray text-slateDark hover:border-indigoBrand/50'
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
                  aria-label="Другая сумма"
                  className="tabular-nums m-0 rounded-xl border border-gray-200 px-3 py-3 text-sm font-semibold outline-none focus:border-indigoBrand"
                />
              </div>

              <div>
                <label htmlFor="purpose" className="mb-1 block text-xs font-bold text-slateMuted">
                  Назначение пожертвования
                </label>
                <input
                  id="purpose"
                  type="text"
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  className="m-0 w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium outline-none focus:border-indigoBrand"
                />
              </div>

              <div className="rounded-xl bg-softGray p-4">
                <label className="flex cursor-pointer items-center gap-3 text-sm font-bold text-slateDark">
                  <input
                    type="checkbox"
                    style={{ width: 'auto', margin: 0 }}
                    checked={monthly}
                    onChange={(e) => setMonthly(e.target.checked)}
                  />
                  Помогать ежемесячно
                </label>
                {monthly && (
                  <p className="mt-2 text-xs leading-relaxed text-slateMuted">
                    При выборе этой опции пожертвование выбранного размера будет списываться автоматически каждый месяц. Отменить подписку можно в любой момент.
                  </p>
                )}
              </div>

              <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-slateMuted">
                <input
                  type="checkbox"
                  style={{ width: 'auto', margin: '3px 0 0' }}
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                />
                <span>
                  Я согласен с условиями{' '}
                  <a href={OFFER_PDF} target="_blank" rel="noreferrer" className="font-semibold text-indigoBrand underline">
                    Соглашения
                  </a>{' '}
                  и даю согласие на обработку моих персональных данных в соответствии с{' '}
                  <a href={POLICY_PDF} target="_blank" rel="noreferrer" className="font-semibold text-indigoBrand underline">
                    Политикой конфиденциальности
                  </a>.
                </span>
              </label>

              <button
                type="submit"
                className="tabular-nums w-full rounded-full bg-amberCta px-6 py-3.5 text-sm font-extrabold tracking-wide text-white shadow-floating transition hover:bg-amberCta-hover"
              >
                ПОЖЕРТВОВАТЬ {activeAmount > 0 ? `· ${activeAmount} руб.` : ''}
              </button>

              {status && (
                <p className={`rounded-xl px-4 py-3 text-xs font-semibold ${status.ok ? 'bg-indigoBrand-soft text-indigoBrand' : 'bg-red-50 text-red-700'}`}>
                  {status.text}
                </p>
              )}
            </form>
          )}

          {/* 2. Безналичный перевод */}
          {tab === 'beznal' && (
            <div id="beznal" className="max-w-2xl space-y-3 rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8">
              <h2 className="text-xl font-extrabold text-indigoBrand">Реквизиты для безналичного перевода</h2>
              <div className="space-y-2 rounded-xl bg-softGray p-4 text-sm text-slateDark">
                <p><b>Получатель:</b> Благотворительный фонд помощи больным спинальной мышечной атрофией и другими нервно-мышечными заболеваниями «Семьи СМА»</p>
                <p className="tabular-nums"><b>ИНН / КПП:</b> 7724322274 / 772401001</p>
                <p><b>Назначение платежа:</b> Благотворительное пожертвование на уставную деятельность</p>
              </div>
            </div>
          )}

          {/* 3. Иностранная валюта */}
          {tab === 'valuta' && (
            <div id="valuta" className="max-w-2xl space-y-3 rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8">
              <h2 className="text-xl font-extrabold text-indigoBrand">Реквизиты для перевода в иностранной валюте</h2>
              <p className="text-sm text-slateMuted">
                Для международных переводов (USD / EUR) используйте валютные счета фонда. По вопросам оформления валютного пожертвования пишите на{' '}
                <a href="mailto:info@f-sma.ru" className="font-semibold text-indigoBrand underline">info@f-sma.ru</a>.
              </p>
            </div>
          )}

          {/* 4. СМС */}
          {tab === 'sms' && (
            <div id="sms" className="max-w-2xl space-y-3 rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8">
              <h2 className="text-xl font-extrabold text-indigoBrand">Пожертвование по СМС</h2>
              <p className="text-sm text-slateMuted">
                Отправьте СМС с кодовым словом фонда и суммой пожертвования (например, <b>СМА 300</b>) на короткий номер, указанный в платёжном сервисе, и подтвердите списание ответным сообщением.
              </p>
            </div>
          )}

          {/* 5. Сбербанк Онлайн */}
          {tab === 'sber' && (
            <div id="sber" className="max-w-2xl space-y-3 rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8">
              <h2 className="text-xl font-extrabold text-indigoBrand">Сбербанк Онлайн</h2>
              <p className="text-sm text-slateMuted">
                Откройте приложение Сбербанк Онлайн → раздел «Платежи» → поиск по названию «Семьи СМА» или по ИНН, укажите сумму и назначение «Пожертвование».
              </p>
            </div>
          )}
        </section>

        {/* Unsubscribe Guide */}
        <section className="rounded-card border border-gray-200 bg-softGray p-6 sm:p-8">
          <h2 className="text-xl font-extrabold text-indigoBrand">Как отменить регулярное (ежемесячное) пожертвование</h2>
          <p className="mt-2 text-sm text-slateMuted">
            Управление подписками осуществляется через сервис{' '}
            <a href="https://my.cloudpayments.ru/ru/unsubscribe" target="_blank" rel="noreferrer" className="font-semibold text-indigoBrand underline">
              https://my.cloudpayments.ru/ru/unsubscribe
            </a>:
          </p>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-slateDark">
            <li>Введите первые 6 цифр карты в левое поле и последние 4 цифры в правое поле в блоке <b>«Номер карты»</b>.</li>
            <li>Укажите срок действия карты в соответствующих полях.</li>
            <li>Введите сумму регулярного пожертвования в последнее поле.</li>
            <li>Нажмите кнопку <b>«Найти»</b> и отмените подписку.</li>
          </ol>
        </section>

        {/* Как помочь (3 cards) */}
        <section className="space-y-6">
          <h2 className="text-2xl font-extrabold text-indigoBrand sm:text-3xl">Как помочь</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="flex flex-col rounded-card border border-gray-200 bg-white p-6 shadow-editorial">
              <h3 className="text-lg font-bold text-slateDark">Перевести деньги</h3>
              <p className="mt-2 text-sm text-slateMuted">
                Сделайте разовое или регулярное пожертвование банковской картой или по реквизитам.
              </p>
              <a href="#donate-methods" className="mt-auto pt-4 text-xs font-bold text-indigoBrand underline">
                Перейти к форме по ссылке →
              </a>
            </div>

            <div className="flex flex-col rounded-card border border-gray-200 bg-white p-6 shadow-editorial">
              <h3 className="text-lg font-bold text-slateDark">Привезти, заказать вещи</h3>
              <p className="mt-2 text-sm text-slateMuted">
                Детям всегда нужны мешки Амбу и маски, развивающие игрушки, средства гигиены и специальное постельное бельё.
              </p>
              <a href="mailto:family@f-sma.ru" className="mt-auto pt-4 text-xs font-bold text-indigoBrand underline">
                family@f-sma.ru
              </a>
            </div>

            <div className="flex flex-col rounded-card border border-gray-200 bg-white p-6 shadow-editorial">
              <h3 className="text-lg font-bold text-slateDark">Сдать макулатуру</h3>
              <p className="mt-2 text-sm text-slateMuted">
                Партнёрская инициатива <b>«Бумага Добра»</b>: переработка макулатуры в пользу подопечных фонда.
              </p>
              <div className="mt-auto space-y-1 pt-4 text-xs font-semibold text-indigoBrand">
                <p className="tabular-nums">+7 499 444 13 05</p>
                <a href="mailto:bumaga.dobra@gmail.com" className="underline">bumaga.dobra@gmail.com</a>
              </div>
            </div>
          </div>
        </section>

        {/* Monthly Donor Callout */}
        <section className="rounded-card bg-indigoBrand p-8 text-white sm:p-10">
          <h2 className="text-2xl font-extrabold sm:text-3xl">
            Оформив регулярное пожертвование, вы можете помочь людям со СМА.
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/85 sm:text-base">
            Регулярная поддержка позволяет фонду планировать долгосрочные программы помощи, обеспечивать работу специалистов горячей линии, развивать обучение врачей и родителей, а также оперативно публиковать переводы научных исследований и новостей о препаратах.
          </p>
          <a
            href="#donate-methods"
            onClick={() => { setTab('card'); setMonthly(true); }}
            className="mt-6 inline-block rounded-full bg-amberCta px-7 py-3 text-sm font-extrabold text-white shadow-floating hover:bg-amberCta-hover"
          >
            Оформить ежемесячную помощь
          </a>
        </section>
      </div>
    </SmaShell>
  );
}
