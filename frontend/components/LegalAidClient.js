'use client';
import { useState } from 'react';
import Link from 'next/link';
import SmaShell from './SmaShell';

const CAPABILITIES = [
  'получите респираторное оборудование (откашливатели, аппараты вентиляции лёгких и т.д.) и расходники к ним (фильтры, контуры, маски и др.);',
  'получите ТСР — технические средства реабилитации (медицинские кровати, коляски, опоры для сидения и стояния, подъёмники для перемещения и т.д.), жизненно необходимые для пациента;',
  'корректно составите или измените оформленную ранее карту реабилитации (ИПРА);',
  'правильно оформите инвалидность;',
  'получите специализированное питание;',
  'узнаете, как обратиться за созданием доступной среды по месту жительства пациента;',
  'выясните, какие есть тонкости при трудоустройстве человека с инвалидностью;',
  'разберётесь с иными вопросами: как изменить набор социальных услуг, как получить путёвку в санаторий, какие льготы по оплате коммунальных услуг есть у семьи и многое другое.'
];

const STORIES = [
  {
    name: 'Кристина из небольшого посёлка в ХМАО',
    text: 'Рассказала, как после юридических консультаций удалось вовремя получить складную прогулочную коляску.',
    url: 'https://f-sma.ru/news/kogda-polychili-kolyasky/'
  },
  {
    name: 'Марина из Волгограда',
    text: 'Поделилась опытом переоформления карты ИПРА и получения необходимого респираторного оборудования и подходящих ТСР.',
    url: 'https://f-sma.ru/zhizn-so-sma/uleeva-life/'
  },
  {
    name: 'Лейла из Тюмени',
    text: 'Юридическая консультация со специалистом фонда помогла получить респираторное оборудование в период пандемии.',
    url: 'https://f-sma.ru/zhizn-so-sma/jurist-help/'
  }
];

const FAQS = [
  {
    q: 'В ИПРА вписана неподходящая коляска, хотя формально право есть — что делать?',
    a: 'Часто проблема связана с неполным описанием параметров в МСЭ. Юрист поможет переоформить ИПРА с точными техническими характеристиками, оформить отказ от неподходящего изделия и подать заявление на индивидуальную закупку.'
  },
  {
    q: 'Не знаем, где и как получить откашливатель или аппарат НИВЛ за счёт государства, а госорганы отказывают.',
    a: 'Мы разберём основания отказа, подготовим мотивированные обращения и жалобы в профильные ведомства и сопроводим семью до получения оборудования.'
  },
  {
    q: 'После постановки диагноза оформили инвалидность, но никто не объяснил, какие права и льготы положены семье.',
    a: 'Координатор и юрист подробно расскажут о доступных мерах поддержки, перечне ТСР, питании, ИПРА и региональных льготах.'
  },
  {
    q: 'В нашем регионе семьи покупают всё самостоятельно — реально ли добиться обеспечения от государства?',
    a: 'Да. Право на обеспечение по федеральным и региональным программам действует по всей России; мы помогаем выстроить юридически грамотный алгоритм действий.'
  }
];

export default function LegalAidClient() {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  const copy = (val) => {
    navigator.clipboard?.writeText(val);
    setCopied(val);
    setTimeout(() => setCopied(''), 1500);
  };

  const q = query.trim().toLowerCase();
  const caps = !q ? CAPABILITIES : CAPABILITIES.filter((c) => c.toLowerCase().includes(q));
  const stories = !q ? STORIES : STORIES.filter((s) => `${s.name} ${s.text}`.toLowerCase().includes(q));
  const faqs = !q ? FAQS : FAQS.filter((f) => `${f.q} ${f.a}`.toLowerCase().includes(q));

  return (
    <SmaShell>
      {/* Header, Breadcrumb, Search */}
      <section className="border-b border-gray-200 bg-softGray py-10">
        <div className="mx-auto max-w-7xl space-y-5 px-4 sm:px-6 lg:px-8">
          <nav className="text-xs font-medium text-slateMuted" aria-label="Breadcrumb">
            <Link href="/ru" className="hover:text-indigoBrand">Главная</Link>
            <span className="mx-2">»</span>
            <Link href="/u-vas-sma/" className="hover:text-indigoBrand">Получить помощь</Link>
            <span className="mx-2">»</span>
            <span className="font-semibold text-indigoBrand">Юридическая помощь</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-3">
              <h1 className="text-3xl font-extrabold text-indigoBrand sm:text-5xl">Юридическая помощь</h1>
              <p className="text-lg font-semibold text-slateDark">
                Юрист фонда помогает семьям со СМА получать необходимую помощь
              </p>
              <p className="text-sm leading-relaxed text-slateMuted sm:text-base">
                Нередко выданные государством изделия (например, коляски или медицинские кровати) оказываются неподходящими, несмотря на формальное соответствие документам. Юрист фонда консультирует семьи, помогает подготовить документы и подсказывает, куда и как правильно обращаться.
              </p>
            </div>
            <div className="w-full lg:w-80">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск по сайту..."
                aria-label="Поиск по юридической помощи"
                className="m-0 w-full rounded-full border border-gray-300 bg-white px-5 py-3 text-sm text-slateDark outline-none focus:border-indigoBrand"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        {/* 8 Capabilities */}
        <section className="space-y-5 rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8">
          <h2 className="border-l-4 border-amberCta pl-4 text-2xl font-extrabold text-indigoBrand">
            С помощью специалиста фонда вы и ваша семья:
          </h2>
          {caps.length === 0 ? (
            <p className="text-sm text-slateMuted">По запросу «{query}» ничего не найдено.</p>
          ) : (
            <ul className="grid gap-3 text-sm text-slateDark md:grid-cols-2">
              {caps.map((c) => (
                <li key={c} className="flex items-start gap-2.5 rounded-xl bg-softGray px-4 py-3">
                  <span className="font-bold text-amberCta">✓</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="rounded-xl border border-amberCta/40 bg-amberCta-soft p-4 text-sm text-slateDark">
            <b>Важно!</b> Юрист проводит как разовые консультации, так и помогает составлять заявления, жалобы и обращения, проверяет документы (например, договоры передачи респираторного оборудования) и при необходимости сопровождает семью от запроса до результата.
          </div>
        </section>

        {/* How to Get Help & Why Effective */}
        <section className="grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-card bg-indigoBrand p-6 text-white shadow-editorial sm:p-8 lg:col-span-6">
            <div className="space-y-4">
              <h2 className="text-2xl font-extrabold">Как получить помощь</h2>
              <p className="text-sm text-white/85">
                Обратиться могут родители детей со СМА, взрослые пациенты и их близкие родственники.
              </p>
              <div className="space-y-2.5 rounded-2xl bg-white/10 p-4 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <a href="tel:+79998847659" className="tabular-nums text-sm font-extrabold text-amberCta underline">
                    📞 +7 999-884-76-59
                  </a>
                  <button type="button" onClick={() => copy('+7 999-884-76-59')} className="rounded-full bg-white/15 px-3 py-1 font-semibold">
                    {copied === '+7 999-884-76-59' ? 'Скопировано ✓' : 'Копировать'}
                  </button>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <a href="mailto:AdultSMA@f-sma.ru" className="text-sm font-bold text-white underline">
                    ✉ AdultSMA@f-sma.ru
                  </a>
                  <button type="button" onClick={() => copy('AdultSMA@f-sma.ru')} className="rounded-full bg-white/15 px-3 py-1 font-semibold">
                    {copied === 'AdultSMA@f-sma.ru' ? 'Скопировано ✓' : 'Копировать'}
                  </button>
                </div>
                <p className="text-white/80">Рабочие дни: понедельник–пятница, 10:00–19:00 (мск).</p>
              </div>
              <p className="text-xs text-white/90">
                Просим{' '}
                <Link href="/proekty/reestr-sma/" className="font-bold text-amberCta underline">заполнить анкету реестра СМА</Link>.
              </p>
              <div className="rounded-xl bg-white/10 p-3 text-xs">
                <b>Внимание!</b> По вопросам получения лекарственной терапии обращайтесь в{' '}
                <Link href="/pomoshh-semjam/hotline/" className="font-bold text-amberCta underline">соответствующий раздел</Link>.
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-card border border-gray-200 bg-softGray p-6 sm:p-8">
              <h2 className="text-xl font-extrabold text-indigoBrand">Почему юридическая поддержка фонда – это эффективно?</h2>
              <p className="mt-3 text-sm leading-relaxed text-slateMuted">
                Юрист фонда обладает узкой практикой именно по СМА, что экономит семье недели самостоятельного изучения законов и постановлений и помогает добиться подходящего оборудования даже после предыдущих отказов или несоответствий.
              </p>
            </div>
            <div className="rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8">
              <h2 className="text-xl font-extrabold text-indigoBrand">Библиотека фонда и справочные материалы</h2>
              <p className="mt-3 text-sm leading-relaxed text-slateMuted">
                Правовые нюансы и правила государственной поддержки собраны в{' '}
                <Link href="/all-sma/ipra/" className="font-bold text-indigoBrand underline">специальном разделе</Link>{' '}
                библиотеки фонда.
              </p>
            </div>
          </div>
        </section>

        {/* Real Stories */}
        {stories.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-2xl font-extrabold text-indigoBrand sm:text-3xl">
              Прочитайте истории тех, кто обратился к нам за юридической поддержкой
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {stories.map((st) => (
                <a
                  key={st.url}
                  href={st.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-col justify-between rounded-card border border-gray-200 bg-white p-6 shadow-editorial transition hover:-translate-y-0.5 hover:shadow-editorial-hover"
                >
                  <div>
                    <h3 className="text-lg font-bold text-indigoBrand">{st.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slateMuted">{st.text}</p>
                  </div>
                  <span className="mt-5 text-xs font-extrabold text-amberCta">Читать историю ↗</span>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* FAQ Accordion */}
        {faqs.length > 0 && (
          <section className="space-y-5 rounded-card bg-softGray p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold text-indigoBrand sm:text-3xl">Часто задаваемые вопросы</h2>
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
            <div className="flex flex-wrap items-center justify-between gap-4 pt-3 text-xs text-slateMuted">
              <span>
                Телефон: <b className="tabular-nums text-slateDark">+7 999-884-76-59</b> · Почта: <b className="text-slateDark">AdultSMA@f-sma.ru</b> (пн–пт, 10:00–19:00 мск)
              </span>
              <Link href="/u-vas-sma/" className="font-bold text-indigoBrand underline">
                Прочитайте про другие виды помощи →
              </Link>
            </div>
          </section>
        )}
      </div>
    </SmaShell>
  );
}
