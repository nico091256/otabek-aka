'use client';
import { useState } from 'react';
import Link from 'next/link';
import SmaShell from './SmaShell';

const CASES = [
  'необходимо срочно начать респираторную поддержку;',
  'респираторная поддержка необходима для подготовки к операции и восстановления в послеоперационном периоде;',
  'респираторная поддержка необходима во время беременности и восстановления после родов;',
  'ваше оборудование вышло из строя или передано на техническое обслуживание.'
];

const EQUIPMENT = [
  'аппараты вентиляции лёгких (НИВЛ и ИВЛ);',
  'механические откашливатели;',
  'портативные и стационарные аспираторы;',
  'пульсоксиметры;',
  'увлажнители для аппаратов вентиляции лёгких.'
];

export default function ReserveEquipmentClient() {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState('');

  const copy = (val) => {
    navigator.clipboard?.writeText(val);
    setCopied(val);
    setTimeout(() => setCopied(''), 1500);
  };

  const q = query.trim().toLowerCase();
  const cases = !q ? CASES : CASES.filter((c) => c.toLowerCase().includes(q));
  const equip = !q ? EQUIPMENT : EQUIPMENT.filter((e) => e.toLowerCase().includes(q));
  const showHow = !q || 'как обратиться 964 87 11 smaclinic@f-sma.ru 1-3 договор'.includes(q);
  const showRules = !q || 'важно знать временно государство вернуть'.includes(q);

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
            <span className="font-semibold text-white">Резервное респираторное оборудование</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-3">
              <h1 className="text-3xl font-extrabold sm:text-5xl">
                Резервное респираторное оборудование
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
        {/* Intro & 4 Eligibility Cases */}
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8 lg:col-span-7">
            <p className="text-base leading-relaxed text-slateMuted">
              Фонд «Семьи СМА» предоставляет резервное респираторное оборудование во временное безвозмездное пользование детям и взрослым со СМА из России в ситуациях, когда:
            </p>
            {cases.length === 0 ? (
              <p className="text-sm text-slateMuted">По запросу «{query}» ничего не найдено.</p>
            ) : (
              <ul className="space-y-2.5 text-sm font-medium text-slateDark">
                {cases.map((c) => (
                  <li key={c} className="flex items-start gap-2.5 rounded-xl bg-softGray px-4 py-3">
                    <span className="font-extrabold text-amberCta">✓</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            )}
            <p className="text-xs leading-relaxed text-slateMuted">
              Резервный фонд ограничен, каждая заявка рассматривается индивидуально с приоритетом для случаев, требующих срочного начала респираторной поддержки. Если предоставить прибор сразу невозможно, координатор остаётся на связи с семьёй для поиска возможных решений.
            </p>
          </div>

          {/* Available Equipment */}
          <div className="flex flex-col justify-between rounded-card border border-gray-200 bg-softGray p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-4">
              <h2 className="border-l-4 border-amberCta pl-4 text-xl font-extrabold text-indigoBrand">
                Какое оборудование можно получить
              </h2>
              <ul className="space-y-2.5 text-sm font-medium text-slateDark">
                {equip.map((e) => (
                  <li key={e} className="flex items-start gap-2.5">
                    <span className="font-bold text-indigoBrand">•</span>
                    <span>{e}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-5 rounded-xl bg-white p-4 text-xs leading-relaxed text-slateMuted shadow-sm">
              Оборудование передаётся во временное пользование в полной комплектации, необходимой для начала работы.
            </p>
          </div>
        </section>

        {/* Как обратиться за помощью & Важно знать */}
        {(showHow || showRules) && (
          <section className="grid gap-6 lg:grid-cols-2">
            {showHow && (
              <div className="space-y-4 rounded-card bg-indigoBrand p-6 text-white shadow-editorial sm:p-8">
                <h2 className="text-2xl font-extrabold">Как обратиться за помощью</h2>
                <p className="text-sm leading-relaxed text-white/90">
                  Свяжитесь с координатором поддержки семей, расскажите о ситуации и при необходимости предоставьте медицинские документы, подтверждающие потребность в респираторной поддержке. Срок рассмотрения заявки — <b>1–3 рабочих дня</b>. При одобрении подписываются договор безвозмездного пользования и договор адресной помощи.
                </p>
                <div className="space-y-2.5 rounded-2xl bg-white/10 p-4 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <a href="tel:+79779648711" className="tabular-nums text-sm font-extrabold text-amberCta underline">
                      📞 +7 977 964 87 11
                    </a>
                    <button type="button" onClick={() => copy('+7 977 964 87 11')} className="rounded-full bg-white/15 px-3 py-1 font-semibold">
                      {copied === '+7 977 964 87 11' ? 'Скопировано ✓' : 'Копировать'}
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <a href="mailto:smaclinic@f-sma.ru" className="text-sm font-bold text-white underline">
                      ✉ smaclinic@f-sma.ru
                    </a>
                    <button type="button" onClick={() => copy('smaclinic@f-sma.ru')} className="rounded-full bg-white/15 px-3 py-1 font-semibold">
                      {copied === 'smaclinic@f-sma.ru' ? 'Скопировано ✓' : 'Копировать'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {showRules && (
              <div className="space-y-4 rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8">
                <h2 className="border-l-4 border-amberCta pl-4 text-2xl font-extrabold text-indigoBrand">Важно знать</h2>
                <p className="text-sm leading-relaxed text-slateMuted sm:text-base">
                  Оборудование предоставляется временно — до момента получения собственного прибора. Мы просим семьи активно добиваться обеспечения от государства при сопровождении координатора и юриста фонда (а если государственное обеспечение невозможно — совместно ищем альтернативные пути приобретения).
                </p>
                <p className="text-sm leading-relaxed text-slateMuted">
                  После получения собственного оборудования резервный прибор возвращается в фонд, чтобы помочь следующей нуждающейся семье.
                </p>
              </div>
            )}
          </section>
        )}

        {/* Пациентский реестр фонда */}
        <section className="flex flex-col justify-between gap-6 rounded-card border border-gray-200 bg-softGray p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-extrabold text-indigoBrand">Пациентский реестр фонда</h2>
            <p className="text-sm leading-relaxed text-slateMuted">
              Участие в пациентском реестре является обязательным условием получения помощи фонда. Если вы обращаетесь впервые, пожалуйста, сначала заполните анкету реестра.
            </p>
          </div>
          <Link
            href="/proekty/reestr-sma/"
            className="shrink-0 rounded-full bg-amberCta px-7 py-3.5 text-center text-sm font-extrabold text-white shadow-floating hover:bg-amberCta-hover"
          >
            Заполнить анкету
          </Link>
        </section>
      </div>
    </SmaShell>
  );
}
