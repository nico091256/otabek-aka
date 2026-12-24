'use client';
import { useState } from 'react';
import Link from 'next/link';
import SmaShell from './SmaShell';

const CLOSED_CAMPAIGNS = [
  { title: 'Просто поесть. И продолжать открывать миры', url: 'https://f-sma.ru/donations/chubenk0-2025/', desc: 'Досрочное закрытие сбора на специализированное питание для Димы.' },
  { title: 'СБОР ОСТАНОВЛЕН. Старая коляска износилась, а новую купить поможем мы', url: 'https://f-sma.ru/donations/kolmak/', desc: 'Уведомление по сбору для Артёма Колмака и соболезнования его семье.' },
  { title: 'Сбор. Завершен. Дышать, спать по ночам и не задыхаться', url: 'https://f-sma.ru/donations/galkina-nivl/', desc: 'Завершён сбор на аппарат неинвазивной вентиляции лёгких (НИВЛ) для Екатерины.' },
  { title: '«Идеальной дочке» не прожить без откашливателя', url: 'https://f-sma.ru/donations/lera-otkashl/', desc: 'Благодарность за помощь в приобретении откашливателя для дочери.' },
  { title: 'Помогите закупить расходные материалы для медицинского оборудования', url: 'https://f-sma.ru/donations/rashodniki/', desc: 'Завершённый сбор на расходные материалы для дыхательного оборудования.' },
  { title: 'СБОР ЗАКРЫТ. Срочный сбор на портативный аспиратор для Леры', url: 'https://f-sma.ru/campaign/aspirator-rakova/', desc: 'Закрыт срочный сбор на портативный аспиратор для Леры.' },
  { title: 'СБОР ЗАКРЫТ. Попросят помощи, а откашливателя нет', url: 'https://f-sma.ru/campaign/kraskovskij-okaschl/', desc: 'Сбор завершён — остаток суммы покрыт из средств фонда для покупки откашливателя.' },
  { title: 'Нарушений у Вари много, а жизнь одна', url: 'https://f-sma.ru/campaign/pitanie-vara-rostova/', desc: 'Благодарность семьи из Ростова за питание и шприцы для Вари.' },
  { title: 'СБОР ЗАКРЫТ. Алина хочет в школу, но у нее нет коляски', url: 'https://f-sma.ru/campaign/koljaska-shkola/', desc: 'Благодарность семьи Алины за коляску и самостоятельность.' },
  { title: 'СБОР ЗАВЕРШЕН. У Ромы нет сил без спецпитания', url: 'https://f-sma.ru/campaign/frolov-specpitanie/', desc: 'Специальное питание для Романа собрано за 6 дней.' },
  { title: 'СБОР ЗАКРЫТ. Откашливатель Марку нужен прямо сейчас', url: 'https://f-sma.ru/campaign/anifer-otkashl/', desc: 'Откашливатель для Марка приобретён и передан семье.' },
  { title: 'СБОР ЗАВЕРШЕН. Поднять дочку на девятый этаж можно только с электроприставкой', url: 'https://f-sma.ru/campaign/elektropristavka-sbor/', desc: 'Завершённый сбор на электроприставку к инвалидной коляске.' },
  { title: 'СБОР ЗАВЕРШЕН. Электроподъёмник для Иры', url: 'https://f-sma.ru/campaign/elektropodemnik-dla-iri/', desc: 'Сбор на электроподъёмник для безопасного перемещения дома успешно закрыт.' },
  { title: 'СБОР ЗАВЕРШЕН. Вертикализаторы и коляски для детей со СМА', url: 'https://f-sma.ru/campaign/pulsoxi/', desc: 'Обеспечение семей пульсоксиметрами, вертикализаторами, масками НИВЛ и средствами ухода.' }
];

const BENEFICIARY_NEWS = [
  { title: '«Все-таки получилось!»', url: 'https://f-sma.ru/news/vse-taki-poluchilos/', desc: '3-летняя Лиза Ратникова получила вертикализатор через ФСС при поддержке юристов фонда.' },
  { title: '«Мы написали, мы добились!»', url: 'https://f-sma.ru/news/mi-napisali-mi-dobilis/', desc: 'Надежда Карачевцева из Белгорода получила откашливатель и аппарат НИВЛ по госгарантиям.' },
  { title: '«Вертикализатор мы получили. Ждём коляску!»', url: 'https://f-sma.ru/helped/verticalizator-mi-polychili/', desc: '5-летняя Алиса Ракшина из Иркутска получила вертикализатор при юридическом сопровождении.' },
  { title: '«Новенький, красивый, и такой необходимый»', url: 'https://f-sma.ru/news/novii-krasivii-neobhodimii/', desc: 'Зульфия Абдуллина получила необходимый подъёмник.' },
  { title: 'Социальное такси проекта «Помощь рядом» пришло на помощь подопечным Фонда «Семьи СМА»', url: 'https://f-sma.ru/news/soctaxi/', desc: 'Помощь с поездками к профильным специалистам и на обследования.' },
  { title: 'Макулатура – не мусор, а возможность помочь. Акция Бумага Добра в поддержку фонда Семьи СМА', url: 'https://f-sma.ru/news/bumaga-dobra/', desc: 'Эко-благотворительная инициатива «Бумага Добра» в поддержку подопечных фонда.' }
];

export default function MyPomogliClient() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const closed = !q
    ? CLOSED_CAMPAIGNS
    : CLOSED_CAMPAIGNS.filter((c) => `${c.title} ${c.desc}`.toLowerCase().includes(q));
  const news = !q
    ? BENEFICIARY_NEWS
    : BENEFICIARY_NEWS.filter((n) => `${n.title} ${n.desc}`.toLowerCase().includes(q));

  return (
    <SmaShell>
      {/* Header, Breadcrumb, Search */}
      <section className="border-b border-gray-200 bg-softGray py-10">
        <div className="mx-auto max-w-7xl space-y-5 px-4 sm:px-6 lg:px-8">
          <nav className="text-xs font-medium text-slateMuted" aria-label="Breadcrumb">
            <Link href="/ru" className="hover:text-indigoBrand">Главная</Link>
            <span className="mx-2">»</span>
            <Link href="/nujna-pomosh/" className="hover:text-indigoBrand">Наши семьи</Link>
            <span className="mx-2">»</span>
            <span className="font-semibold text-indigoBrand">Вы помогли</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-3">
              <h1 className="text-3xl font-extrabold text-indigoBrand sm:text-5xl">Вы помогли</h1>
              <p className="text-base leading-relaxed text-slateMuted">
                В этом разделе собраны истории людей со СМА, которые уже получили помощь. Хотя фонд редко открывает адресные сборы, мы системно поддерживаем семьи и закупаем жизненно важное оборудование (мешки Амбу, откашливатели, аспираторы, маски и расходные материалы), чтобы дети и взрослые дышали свободнее.
              </p>
            </div>
            <div className="w-full lg:w-80">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск по сайту..."
                aria-label="Поиск по завершенным сборам"
                className="m-0 w-full rounded-full border border-gray-300 bg-white px-5 py-3 text-sm text-slateDark outline-none focus:border-indigoBrand"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 lg:px-8">
        {!closed.length && !news.length && (
          <div className="rounded-card border border-gray-200 bg-softGray p-8 text-center">
            <p className="text-sm font-semibold text-slateMuted">По запросу «{query}» ничего не найдено.</p>
            <button type="button" onClick={() => setQuery('')} className="mt-3 rounded-full bg-indigoBrand px-5 py-2 text-xs font-bold text-white">
              Сбросить поиск
            </button>
          </div>
        )}

        {/* Section 1: Вы помогли */}
        {closed.length > 0 && (
          <section className="space-y-6">
            <h2 className="border-l-4 border-amberCta pl-4 text-2xl font-extrabold text-indigoBrand sm:text-3xl">
              Вы помогли
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {closed.map((c) => (
                <article
                  key={c.url}
                  className="flex flex-col justify-between rounded-card border border-gray-200 bg-white p-6 shadow-editorial transition hover:-translate-y-0.5 hover:border-indigoBrand/40 hover:shadow-editorial-hover"
                >
                  <div>
                    <span className="inline-block rounded-full bg-indigoBrand-soft px-3 py-1 text-[11px] font-bold text-indigoBrand">
                      ✓ Помощь оказана
                    </span>
                    <h3 className="mt-3 text-base font-bold leading-snug text-slateDark">
                      <a href={c.url} target="_blank" rel="noreferrer" className="hover:text-indigoBrand hover:underline">
                        {c.title}
                      </a>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slateMuted">{c.desc}</p>
                  </div>
                  <div className="mt-5 border-t border-gray-100 pt-3">
                    <a href={c.url} target="_blank" rel="noreferrer" className="text-xs font-extrabold text-amberCta hover:text-amberCta-hover">
                      Подробнее ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Section 2: Новости подопечных */}
        {news.length > 0 && (
          <section className="space-y-6 rounded-card bg-softGray p-6 sm:p-8">
            <h2 className="border-l-4 border-amberCta pl-4 text-2xl font-extrabold text-indigoBrand sm:text-3xl">
              Новости подопечных
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {news.map((n) => (
                <article
                  key={n.url}
                  className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-editorial"
                >
                  <div>
                    <h3 className="text-base font-bold leading-snug text-slateDark">
                      <a href={n.url} target="_blank" rel="noreferrer" className="hover:text-indigoBrand hover:underline">
                        {n.title}
                      </a>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slateMuted">{n.desc}</p>
                  </div>
                  <div className="mt-4 pt-2">
                    <a href={n.url} target="_blank" rel="noreferrer" className="text-xs font-bold text-indigoBrand hover:underline">
                      Читать новость ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Как помочь */}
        <section className="space-y-6">
          <h2 className="text-center text-2xl font-extrabold text-indigoBrand sm:text-3xl">Как помочь</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="flex flex-col rounded-card border border-gray-200 bg-softGray p-6">
              <h3 className="text-lg font-bold text-slateDark">Перевести деньги</h3>
              <p className="mt-2 text-sm text-slateMuted">Поддержите программы фонда онлайн или по реквизитам.</p>
              <Link href="/fund/help/" className="mt-auto pt-4 text-xs font-extrabold text-amberCta underline">
                По ссылке →
              </Link>
            </div>
            <div className="flex flex-col rounded-card border border-gray-200 bg-softGray p-6">
              <h3 className="text-lg font-bold text-slateDark">Привезти, заказать вещи</h3>
              <p className="mt-2 text-sm text-slateMuted">Нужны мешки Амбу и маски, игрушки, средства гигиены, специальное постельное бельё.</p>
              <a href="mailto:family@f-sma.ru" className="mt-auto pt-4 text-xs font-extrabold text-indigoBrand underline">
                family@f-sma.ru
              </a>
            </div>
            <div className="flex flex-col rounded-card border border-gray-200 bg-softGray p-6">
              <h3 className="text-lg font-bold text-slateDark">Сдать макулатуру</h3>
              <p className="mt-2 text-sm text-slateMuted">Партнёрский проект «Бумага Добра»: +7 499 444 13 05</p>
              <a href="mailto:bumaga.dobra@gmail.com" className="mt-auto pt-4 text-xs font-extrabold text-indigoBrand underline">
                bumaga.dobra@gmail.com
              </a>
            </div>
          </div>
        </section>
      </div>
    </SmaShell>
  );
}
