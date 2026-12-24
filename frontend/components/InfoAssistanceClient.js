'use client';
import { useState } from 'react';
import Link from 'next/link';
import SmaShell from './SmaShell';

const QUESTIONS = [
  'куда нужно обращаться при подозрении на СМА',
  'что делать сразу после постановки диагноза',
  'как получить квалифицированную медицинскую помощь',
  'к каким особенностям заболевания необходимо подготовиться',
  'как предотвратить или уменьшить риск сопутствующих осложнений',
  'как организовать питание и двигательную активность пациента',
  'на какую помощь от государства могут рассчитывать семьи со СМА'
];

const SUPPORT_POINTS = [
  'Регулярное общение с координатором по телефону, в мессенджерах или по электронной почте с опорой на материалы Библиотеки фонда.',
  'Своевременное перенаправление к юристам, психологу или в другие проекты фонда при необходимости.',
  'Оперативный доступ к новостям об исследованиях СМА, научных открытиях, лекарственной терапии и программах помощи фонда.',
  'Приглашения на образовательные мероприятия, вебинары с врачами и специалистами и ежегодную Конференцию СМА.'
];

export default function InfoAssistanceClient() {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState('');

  const copy = (val) => {
    navigator.clipboard?.writeText(val);
    setCopied(val);
    setTimeout(() => setCopied(''), 1500);
  };

  const q = query.trim().toLowerCase();
  const questions = !q ? QUESTIONS : QUESTIONS.filter((x) => x.toLowerCase().includes(q));
  const points = !q ? SUPPORT_POINTS : SUPPORT_POINTS.filter((x) => x.toLowerCase().includes(q));

  return (
    <SmaShell>
      {/* Deep Indigo Banner Header */}
      <section className="bg-indigoBrand py-12 text-white">
        <div className="mx-auto max-w-7xl space-y-5 px-4 sm:px-6 lg:px-8">
          <nav className="text-xs font-medium text-white/75" aria-label="Breadcrumb">
            <Link href="/ru" className="hover:text-amberCta">Главная</Link>
            <span className="mx-2">»</span>
            <Link href="/u-vas-sma/" className="hover:text-amberCta">Получить помощь</Link>
            <span className="mx-2">»</span>
            <span className="font-semibold text-white">Информационно-консультативная помощь</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-3">
              <h1 className="text-3xl font-extrabold sm:text-5xl">
                Информационно-консультативная помощь
              </h1>
              <div className="h-1 w-24 rounded-full bg-white" />
            </div>
            <div className="w-full lg:w-80">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск по сайту..."
                aria-label="Поиск по разделу"
                className="m-0 w-full rounded-full border border-white/25 bg-white px-5 py-3 text-sm text-slateDark outline-none focus:border-amberCta"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        {/* Intro & 7 Consultation Topics */}
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8 lg:col-span-7">
            <p className="text-base leading-relaxed text-slateMuted">
              Информационно-консультативная помощь — приоритетное направление работы фонда, которое оказывается на регулярной основе. Оно помогает семье разобраться в ситуации, определить практические потребности и выстроить эффективный план ухода, сохраняя качество жизни пациента и его близких.
            </p>
            {questions.length === 0 ? (
              <p className="text-sm text-slateMuted">Вопросы по запросу «{query}» не найдены.</p>
            ) : (
              <ul className="space-y-2.5 pt-2 text-sm font-medium text-slateDark">
                {questions.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="font-extrabold text-amberCta">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Как получить помощь */}
          <aside className="flex flex-col justify-between rounded-card border border-gray-200 bg-softGray p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-4">
              <h2 className="text-2xl font-extrabold text-indigoBrand">Как получить помощь</h2>
              <p className="text-sm leading-relaxed text-slateMuted">
                Обратиться могут родители детей со СМА, взрослые пациенты и их близкие родственники. Фонд обеспечивает долгосрочное сопровождение и консультирование по вопросам диагностики, терапии, адаптации, реабилитации и ухода.
              </p>
              <div className="space-y-2.5 rounded-2xl bg-white p-4 text-xs shadow-sm">
                <div className="flex items-center justify-between gap-2">
                  <a href="tel:+79779648711" className="tabular-nums text-sm font-extrabold text-indigoBrand hover:underline">
                    📞 +7 977 964 87 11
                  </a>
                  <button type="button" onClick={() => copy('+7 977 964 87 11')} className="rounded-full bg-softGray px-3 py-1 font-semibold text-slateMuted">
                    {copied === '+7 977 964 87 11' ? 'Скопировано ✓' : 'Копировать'}
                  </button>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <a href="mailto:family@f-sma.ru" className="text-sm font-bold text-indigoBrand hover:underline">
                    ✉ family@f-sma.ru
                  </a>
                  <button type="button" onClick={() => copy('family@f-sma.ru')} className="rounded-full bg-softGray px-3 py-1 font-semibold text-slateMuted">
                    {copied === 'family@f-sma.ru' ? 'Скопировано ✓' : 'Копировать'}
                  </button>
                </div>
                <p className="text-slateMuted">Просим звонить в рабочие дни: понедельник–пятница, с 10:00 до 19:00 (мск).</p>
              </div>
            </div>
          </aside>
        </section>

        {/* В чем заключается информационная поддержка */}
        <section className="space-y-5 rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8">
          <h2 className="border-l-4 border-amberCta pl-4 text-2xl font-extrabold text-indigoBrand">
            В чем заключается информационная поддержка
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {points.map((pt, i) => (
              <div key={pt} className="flex items-start gap-3 rounded-2xl bg-softGray p-4">
                <span className="tabular-nums flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigoBrand text-xs font-bold text-white">
                  {i + 1}
                </span>
                <p className="text-sm leading-relaxed text-slateDark">{pt}</p>
              </div>
            ))}
          </div>
          <div className="rounded-xl bg-amberCta-soft p-4 text-sm text-slateDark">
            Мы просим каждого, кто обращается за помощью,{' '}
            <Link href="/proekty/reestr-sma/" className="font-extrabold text-indigoBrand underline">
              заполнить анкету реестра СМА
            </Link>.
          </div>
        </section>

        {/* Почему важна информация & Библиотека */}
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-3 rounded-card border border-gray-200 bg-softGray p-6 sm:p-8">
            <h2 className="text-xl font-extrabold text-indigoBrand">
              Почему в случае со СМА так важна правильная и актуальная информация
            </h2>
            <p className="text-sm leading-relaxed text-slateMuted">
              Появление лекарственной терапии изменило прогноз при СМА, однако комплексный уход остаётся основой для поддержания эффективности патогенетической терапии и качества жизни. Вторичные осложнения нередко возникают из-за неправильного ухода или отсутствия профилактики, реабилитации и регулярного наблюдения. При грамотном сопровождении течением СМА можно управлять.
            </p>
          </div>

          <div className="flex flex-col justify-between space-y-4 rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8">
            <div className="space-y-3">
              <h2 className="text-xl font-extrabold text-indigoBrand">Библиотека фонда и справочные материалы</h2>
              <p className="text-sm leading-relaxed text-slateMuted">
                Выступления врачей и специалистов, брошюры, статьи и базу знаний можно изучать самостоятельно на наших площадках:
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/all-sma/" className="rounded-full bg-indigoBrand px-5 py-2.5 text-xs font-bold text-white hover:bg-indigoBrand-dark">
                На нашем сайте
              </Link>
              <a
                href="https://www.youtube.com/channel/UCakWV-6veB_IPUow82HQ5QQ"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-indigoBrand px-5 py-2.5 text-xs font-bold text-indigoBrand hover:bg-indigoBrand-soft"
              >
                Youtube канал ↗
              </a>
              <a
                href="https://rutube.ru/channel/42136709/"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-indigoBrand px-5 py-2.5 text-xs font-bold text-indigoBrand hover:bg-indigoBrand-soft"
              >
                Рутуб ↗
              </a>
            </div>
          </div>
        </section>

        {/* Другие направления работы фонда */}
        <section className="rounded-card bg-indigoBrand p-8 text-white sm:p-10">
          <h2 className="text-2xl font-extrabold sm:text-3xl">Другие направления работы фонда</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/90 sm:text-base">
            Миссия фонда — построение системной помощи людям со СМА и всесторонняя поддержка семей по всей России. Телефон: <b className="tabular-nums">+7 977 964 87 11</b>, почта: <b>family@f-sma.ru</b> (пн–пт, 10:00–19:00 мск).
          </p>
          <Link
            href="/u-vas-sma/"
            className="mt-6 inline-block rounded-full bg-amberCta px-7 py-3 text-sm font-extrabold text-white shadow-floating hover:bg-amberCta-hover"
          >
            Прочитайте про другие виды помощи →
          </Link>
        </section>
      </div>
    </SmaShell>
  );
}
