'use client';
import { useState } from 'react';
import Link from 'next/link';
import SmaShell from './SmaShell';

const CHANNELS = [
  { title: 'Больным СМА и их семьям', email: 'fh@f-sma.ru', phone: '+7 (991) 649 79 22' },
  { title: 'Адресная помощь людям со СМА', email: 'help@f-sma.ru', phone: '+7 (991) 579-39-38' },
  { title: 'Вопросы об участии в образовательных мероприятиях', email: 'tatyana@f-sma.ru', phone: '+7 (903) 163-53-82' },
  { title: 'Юридическая служба по лекарственной терапии', email: 'hotcentre@f-sma.ru', phone: '+7 (903) 163-52-47' },
  { title: 'Вопросы по электронным платежам, работе сайта и возможному информационному партнерству', email: 'smafond@f-sma.ru', phone: '+7 (915) 463-00-68' },
  { title: 'Фактический адрес фонда', email: 'help@f-sma.ru', address: 'Москва, ул. Тимирязевская 2/3 оф. 204' }
];

const REQUISITES = [
  { label: 'Полное наименование', value: 'Благотворительный фонд помощи больным спинальной мышечной атрофией и другими нервно-мышечными заболеваниями «Семьи СМА»' },
  { label: 'Краткое наименование', value: 'БФ «Семьи СМА»' },
  { label: 'ИНН', value: '7724342940', copyable: true },
  { label: 'КПП', value: '772401001', copyable: true },
  { label: 'р/с', value: '40703810438000003439', copyable: true },
  { label: 'БИК', value: '044525225', copyable: true },
  { label: 'к/с', value: '30101810400000000225', copyable: true },
  { label: 'Банковские реквизиты', value: 'р/с № 40703810438000003439 в ПАО «Сбербанк России» г.Москва БИК 044525225 к/с 30101810400000000225', copyable: true },
  { label: 'Директор', value: 'Германенко Ольга Юрьевна' },
  { label: 'Юридический адрес', value: '115408, г. Москва, ул. Борисовские пруды, д. 48 корп. 2 кв. 211' }
];

export default function ContactsPageClient() {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState('');

  const copy = (val) => {
    navigator.clipboard?.writeText(val);
    setCopied(val);
    setTimeout(() => setCopied(''), 1500);
  };

  const q = query.trim().toLowerCase();
  const channels = !q
    ? CHANNELS
    : CHANNELS.filter((c) => `${c.title} ${c.email || ''} ${c.phone || ''} ${c.address || ''}`.toLowerCase().includes(q));
  const reqs = !q
    ? REQUISITES
    : REQUISITES.filter((r) => `${r.label} ${r.value}`.toLowerCase().includes(q));

  return (
    <SmaShell>
      {/* Header, Breadcrumb, Search */}
      <section className="border-b border-gray-200 bg-softGray py-10">
        <div className="mx-auto max-w-7xl space-y-5 px-4 sm:px-6 lg:px-8">
          <nav className="text-xs font-medium text-slateMuted" aria-label="Breadcrumb">
            <Link href="/ru" className="hover:text-indigoBrand">Главная</Link>
            <span className="mx-2">»</span>
            <Link href="/fund/" className="hover:text-indigoBrand">О фонде</Link>
            <span className="mx-2">»</span>
            <span className="font-semibold text-indigoBrand">Контакты</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-3">
              <h1 className="text-3xl font-extrabold text-indigoBrand sm:text-5xl">Контакты</h1>
              <p className="text-base leading-relaxed text-slateMuted">
                Спасибо, что зашли на страницу контактов! Вы можете написать нам по электронной почте или позвонить по одному из телефонов. Просим звонить в рабочие дни (понедельник–пятница) с 10:00 до 19:00.
              </p>
            </div>
            <div className="w-full lg:w-80">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск по сайту..."
                aria-label="Поиск по контактам и реквизитами"
                className="m-0 w-full rounded-full border border-gray-300 bg-white px-5 py-3 text-sm text-slateDark outline-none focus:border-indigoBrand"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
        {/* Primary Contact Block */}
        <section className="grid gap-5 md:grid-cols-3">
          <div className="rounded-card border border-gray-200 bg-white p-6 shadow-editorial">
            <div className="text-xs font-bold uppercase tracking-wider text-amberCta">Наш телефон</div>
            <a href="tel:+74955444989" className="tabular-nums mt-2 block text-xl font-extrabold text-indigoBrand hover:underline">
              +7 (495) 544-49-89
            </a>
            <button
              type="button"
              onClick={() => copy('+7 (495) 544-49-89')}
              className="mt-3 rounded-full bg-softGray px-3 py-1 text-xs font-semibold text-slateMuted hover:text-indigoBrand"
            >
              {copied === '+7 (495) 544-49-89' ? 'Скопировано ✓' : 'Копировать'}
            </button>
          </div>

          <div className="rounded-card border border-gray-200 bg-white p-6 shadow-editorial">
            <div className="text-xs font-bold uppercase tracking-wider text-amberCta">E-mail</div>
            <a href="mailto:info@f-sma.ru" className="mt-2 block text-xl font-extrabold text-indigoBrand hover:underline">
              info@f-sma.ru
            </a>
            <button
              type="button"
              onClick={() => copy('info@f-sma.ru')}
              className="mt-3 rounded-full bg-softGray px-3 py-1 text-xs font-semibold text-slateMuted hover:text-indigoBrand"
            >
              {copied === 'info@f-sma.ru' ? 'Скопировано ✓' : 'Копировать'}
            </button>
          </div>

          <div className="rounded-card border border-gray-200 bg-white p-6 shadow-editorial">
            <div className="text-xs font-bold uppercase tracking-wider text-amberCta">Мы в соцсетях</div>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href="https://vk.com/smafamily"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-indigoBrand-soft px-4 py-2 text-xs font-bold text-indigoBrand hover:bg-indigoBrand hover:text-white"
              >
                Vk
              </a>
              <a
                href="https://ok.ru/smafond"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-indigoBrand-soft px-4 py-2 text-xs font-bold text-indigoBrand hover:bg-indigoBrand hover:text-white"
              >
                Odnoklassniki
              </a>
            </div>
          </div>
        </section>

        {/* Department Contact Channels */}
        <section className="space-y-6">
          <h2 className="border-l-4 border-amberCta pl-4 text-xl font-extrabold text-indigoBrand sm:text-2xl">
            Благотворительный фонд помощи больным спинальной мышечной атрофией и другими нервно-мышечными заболеваниями «Семьи СМА».
          </h2>

          {channels.length === 0 ? (
            <p className="text-sm text-slateMuted">Каналы связи по запросу «{query}» не найдены.</p>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {channels.map((ch) => (
                <article
                  key={ch.title}
                  className="flex flex-col justify-between rounded-card border border-gray-200 bg-white p-6 shadow-editorial transition hover:border-indigoBrand/40"
                >
                  <h3 className="text-base font-bold leading-snug text-slateDark">{ch.title}</h3>
                  <div className="mt-4 space-y-2 border-t border-gray-100 pt-4 text-xs">
                    {ch.address && (
                      <div className="flex items-center justify-between gap-2">
                        <a href={`mailto:${ch.email}`} className="font-semibold text-indigoBrand hover:underline">
                          📍 {ch.address}
                        </a>
                        <button
                          type="button"
                          onClick={() => copy(ch.address)}
                          className="shrink-0 rounded-full bg-softGray px-2.5 py-1 font-semibold text-slateMuted hover:text-indigoBrand"
                        >
                          {copied === ch.address ? 'Скопировано ✓' : 'Копировать'}
                        </button>
                      </div>
                    )}
                    {ch.email && (
                      <div className="flex items-center justify-between gap-2">
                        <a href={`mailto:${ch.email}`} className="font-semibold text-indigoBrand hover:underline">
                          ✉ {ch.email}
                        </a>
                        <button
                          type="button"
                          onClick={() => copy(ch.email)}
                          className="shrink-0 rounded-full bg-softGray px-2.5 py-1 font-semibold text-slateMuted hover:text-indigoBrand"
                        >
                          {copied === ch.email ? 'Скопировано ✓' : 'Копировать'}
                        </button>
                      </div>
                    )}
                    {ch.phone && (
                      <div className="flex items-center justify-between gap-2">
                        <a href={`tel:${ch.phone.replace(/[^\d+]/g, '')}`} className="tabular-nums font-semibold text-slateDark hover:text-indigoBrand">
                          📞 {ch.phone}
                        </a>
                        <button
                          type="button"
                          onClick={() => copy(ch.phone)}
                          className="shrink-0 rounded-full bg-softGray px-2.5 py-1 font-semibold text-slateMuted hover:text-indigoBrand"
                        >
                          {copied === ch.phone ? 'Скопировано ✓' : 'Копировать'}
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Foundation Requisites */}
        <section className="space-y-6 rounded-card border border-gray-200 bg-softGray p-6 sm:p-8">
          <h2 className="border-l-4 border-amberCta pl-4 text-2xl font-extrabold text-indigoBrand sm:text-3xl">
            Реквизиты
          </h2>

          <div className="divide-y divide-gray-200 overflow-hidden rounded-2xl border border-gray-200 bg-white">
            {reqs.map((r) => (
              <div key={r.label} className="flex flex-col justify-between gap-2 px-5 py-4 sm:flex-row sm:items-center">
                <div className="sm:w-1/3 text-xs font-bold uppercase tracking-wide text-slateMuted">{r.label}</div>
                <div className="flex flex-1 items-center justify-between gap-3">
                  <span className="tabular-nums text-sm font-semibold text-slateDark">{r.value}</span>
                  {r.copyable && (
                    <button
                      type="button"
                      onClick={() => copy(r.value)}
                      className="shrink-0 rounded-full bg-softGray px-3 py-1 text-xs font-semibold text-slateMuted hover:text-indigoBrand"
                    >
                      {copied === r.value ? 'Скопировано ✓' : 'Копировать'}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <p className="text-sm text-slateMuted">
            Осуществляя пожертвование любым из способов, вы принимаете условия нашей{' '}
            <a
              href="http://f-sma.ru/wp-content/uploads/2019/11/Contract-of-the-offer.pdf"
              target="_blank"
              rel="noreferrer"
              className="font-bold text-indigoBrand underline"
            >
              оферты
            </a>.
          </p>
        </section>
      </div>
    </SmaShell>
  );
}
