'use client';
import { useState } from 'react';
import Link from 'next/link';
import SmaShell from './SmaShell';

const BENEFITS = [
  'видеть информацию, внесённую в реестр;',
  'получать уведомления от фонда;',
  'направлять через личный кабинет обращения и заявки на помощь;',
  'подписывать необходимые документы в электронном виде.'
];

const FAQS = [
  {
    q: 'Почему важно заполнить анкету для вступления в реестр?',
    a: 'Реестр позволяет оценивать реальное число пациентов со СМА в России, понимать потребности семей по регионам, планировать программы адресной и юридической помощи, а также приглашать семьи к участию в клинических исследованиях и образовательных проектах.'
  },
  {
    q: 'На какой платформе работает реестр?',
    a: 'Реестр работает на защищённой специализированной онлайн-платформе регистрации пациентов с разграничением прав доступа и личным кабинетом для каждого участника.'
  },
  {
    q: 'Как хранятся данные?',
    a: 'Данные хранятся на защищённых серверах на территории Российской Федерации в строгом соответствии с требованиями Федерального закона № 152-ФЗ «О персональных данных».'
  },
  {
    q: 'Что делать если изменилось состояние участника реестра?',
    a: 'Вы можете обновить сведения через личный кабинет или сообщить об изменениях координатору фонда по электронной почте family@f-sma.ru или по телефону +7 991 649 79 22.'
  },
  {
    q: 'Цель ведения реестра',
    a: 'Формирование достоверной базы данных о пациентах со СМА в России для развития системной медицинской, социальной и правовой поддержки детей и взрослых.'
  }
];

const POLICY_PDF = 'https://f-sma.ru/wp-content/uploads/2023/12/%D0%9F%D0%BE%D0%BB%D0%B8%D1%82%D0%B8%D0%BA%D0%B0-%D0%BE%D0%B1%D1%80%D0%B0%D0%B1%D0%BE%D1%82%D0%BA%D0%B8-%D0%9F%D0%94-%D0%91%D0%A4-%D0%A1%D0%B5%D0%BC%D1%8C%D0%B8-%D0%A1%D0%9C%D0%90-1.pdf';

export default function RegistryPageClient() {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  const copy = (val) => {
    navigator.clipboard?.writeText(val);
    setCopied(val);
    setTimeout(() => setCopied(''), 1500);
  };

  const q = query.trim().toLowerCase();
  const benefits = !q ? BENEFITS : BENEFITS.filter((b) => b.toLowerCase().includes(q));
  const faqs = !q ? FAQS : FAQS.filter((f) => `${f.q} ${f.a}`.toLowerCase().includes(q));

  return (
    <SmaShell>
      {/* Deep Indigo Banner Header */}
      <section className="bg-indigoBrand py-12 text-white">
        <div className="mx-auto max-w-7xl space-y-5 px-4 sm:px-6 lg:px-8">
          <nav className="text-xs font-medium text-white/75" aria-label="Breadcrumb">
            <Link href="/ru" className="hover:text-amberCta">Главная</Link>
            <span className="mx-2">»</span>
            <Link href="/proekty/" className="hover:text-amberCta">Проекты</Link>
            <span className="mx-2">»</span>
            <span className="font-semibold text-white">Реестр СМА</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-3">
              <h1 className="text-3xl font-extrabold sm:text-5xl">Реестр СМА</h1>
              <div className="h-1 w-24 rounded-full bg-white" />
            </div>
            <div className="w-full lg:w-80">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск по сайту..."
                aria-label="Поиск по реестру"
                className="m-0 w-full rounded-full border border-white/25 bg-white px-5 py-3 text-sm text-slateDark outline-none focus:border-amberCta"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        {/* Overview & Eligibility */}
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8 lg:col-span-7">
            <p className="text-base leading-relaxed text-slateMuted">
              <b>Реестр СМА</b> — единая база данных пациентов со спинальной мышечной атрофией в России, которую фонд «Семьи СМА» ведёт с <b>2015 года</b>. Регистрация важна для каждого пациента со СМА, проживающего в России.
            </p>
            <div className="text-sm font-bold text-indigoBrand">Вы можете зарегистрироваться в реестре, если:</div>
            <ul className="space-y-2.5 text-sm leading-relaxed text-slateDark">
              <li className="flex items-start gap-2.5">
                <span className="font-bold text-amberCta">✓</span>
                <span>являетесь гражданином РФ или постоянно проживаете на территории России;</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-bold text-amberCta">✓</span>
                <span>
                  диагноз СМА подтверждён генетическим исследованием (необходимы результаты ДНК-диагностики с выявленной делецией в гене <i>SMN1</i>, характерной для СМА-5q). Если исследование ещё не проводилось, ознакомьтесь с{' '}
                  <Link href="/u-vas-sma/diagnostics/" className="font-bold text-indigoBrand underline">
                    информацией о Диагностике
                  </Link>.
                </span>
              </li>
            </ul>
          </div>

          {/* CTA & Contacts */}
          <aside className="flex flex-col justify-between rounded-card bg-softGray p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-4">
              <h2 className="text-2xl font-extrabold text-indigoBrand">Как зарегистрироваться в реестре</h2>
              <p className="text-sm leading-relaxed text-slateMuted">
                Перейдите по ссылке и заполните электронную анкету. За ребёнка анкету заполняет родитель или законный представитель, взрослый со СМА заполняет её самостоятельно.
              </p>
              <a
                href="https://register.f-sma.ru/registration-main"
                target="_blank"
                rel="noreferrer"
                className="block rounded-full bg-amberCta px-6 py-3.5 text-center text-xs font-extrabold tracking-wide text-white shadow-floating transition hover:bg-amberCta-hover sm:text-sm"
              >
                ЗАПОЛНИТЬ АНКЕТУ РЕЕСТРА СМА
              </a>
              <p className="text-xs leading-relaxed text-slateMuted">
                Сотрудники фонда проверяют внесённые данные и направляют уведомление о результатах проверки на указанный при регистрации e-mail в течение <b>трёх рабочих дней</b>.
              </p>
            </div>

            <div className="mt-6 space-y-2 border-t border-gray-200 pt-4 text-xs">
              <div className="flex items-center justify-between gap-2">
                <a href="tel:+79916497922" className="tabular-nums font-extrabold text-indigoBrand hover:underline">📞 +7 991 649 79 22</a>
                <button type="button" onClick={() => copy('+7 991 649 79 22')} className="rounded-full bg-white px-3 py-1 font-semibold text-slateMuted">
                  {copied === '+7 991 649 79 22' ? 'Скопировано ✓' : 'Копировать'}
                </button>
              </div>
              <div className="flex items-center justify-between gap-2">
                <a href="mailto:family@f-sma.ru" className="font-bold text-indigoBrand hover:underline">✉ family@f-sma.ru</a>
                <button type="button" onClick={() => copy('family@f-sma.ru')} className="rounded-full bg-white px-3 py-1 font-semibold text-slateMuted">
                  {copied === 'family@f-sma.ru' ? 'Скопировано ✓' : 'Копировать'}
                </button>
              </div>
              <p className="text-slateMuted">Понедельник–пятница, с 10:00 до 19:00 (мск).</p>
            </div>
          </aside>
        </section>

        {/* После регистрации вы сможете */}
        <section className="space-y-5 rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8">
          <h2 className="border-l-4 border-amberCta pl-4 text-2xl font-extrabold text-indigoBrand">
            После регистрации вы сможете
          </h2>
          {benefits.length === 0 ? (
            <p className="text-sm text-slateMuted">По запросу «{query}» ничего не найдено.</p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((b, i) => (
                <div key={b} className="rounded-2xl bg-softGray p-5">
                  <span className="tabular-nums inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigoBrand text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <p className="mt-3 text-sm font-semibold text-slateDark">{b}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* FAQ */}
        <section className="space-y-5 rounded-card bg-softGray p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold text-indigoBrand sm:text-3xl">Часто задаваемые вопросы</h2>
          {faqs.length === 0 ? (
            <p className="text-sm text-slateMuted">Вопросы по запросу «{query}» не найдены.</p>
          ) : (
            <div className="space-y-3">
              {faqs.map((f, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={f.q} className="rounded-2xl border border-gray-200 bg-white">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-slateDark"
                    >
                      <span>{f.q}</span>
                      <span className="shrink-0 text-indigoBrand">{open ? '−' : '+'}</span>
                    </button>
                    {open && (
                      <div className="border-t border-gray-100 px-5 py-4 text-sm leading-relaxed text-slateMuted">
                        {f.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Обработка персональных данных */}
        <section className="space-y-4 rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8">
          <h2 className="border-l-4 border-amberCta pl-4 text-2xl font-extrabold text-indigoBrand">
            Обработка персональных данных
          </h2>
          <p className="text-sm leading-relaxed text-slateMuted sm:text-base">
            Внесение сведений в реестр осуществляется сотрудниками фонда с ограниченным доступом к идентифицирующим данным и в строгом соответствии с законодательством Российской Федерации. Для передачи информации о заболевании, результатах генетического тестирования и состоянии здоровья требуется согласие участника или его законного представителя.
          </p>
          <a
            href={POLICY_PDF}
            target="_blank"
            rel="noreferrer"
            className="inline-block rounded-full border border-indigoBrand px-5 py-2.5 text-xs font-bold text-indigoBrand hover:bg-indigoBrand-soft"
          >
            Политика обработки персональных данных (PDF) ↗
          </a>
        </section>
      </div>
    </SmaShell>
  );
}
