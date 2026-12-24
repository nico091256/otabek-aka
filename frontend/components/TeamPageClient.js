'use client';
import { useState } from 'react';
import Link from 'next/link';
import SmaShell from './SmaShell';

const STAFF = [
  { name: 'Германенко Ольга', role: 'Учредитель и директор Фонда', email: 'og@f-sma.ru' },
  { name: 'Губарева Татьяна', role: 'Руководитель благотворительной программы фонда', email: 'tatyana@f-sma.ru' },
  { name: 'Дучевич Оксана', role: 'Консультант юридической службы по лекарственной терапии', email: 'hotcentre@f-sma.ru', phone: '8-903-163-52-47' },
  { name: 'Баженова Ольга', role: 'Старший координатор', email: 'smaclinic@f-sma.ru', phone: '+7 977-964-87-11' },
  { name: 'Кузьмина Елена', role: 'Юрист по социальным вопросам', email: 'AdultSMA@f-sma.ru', phone: '+7 999-884-76-59' },
  { name: 'Карпухина Елена', role: 'Координатор Адресной помощи', email: 'help@f-sma.ru', phone: '+7 991 579-39-38' },
  { name: 'Мария Слепцова', role: 'Координатор помощи семьям', email: 'fh@f-sma.ru', phone: '+7 991 649-79-22' },
  { name: 'Харькова Ольга', role: 'Психолог', email: 'psychologist@f-sma.ru', phone: '+7 999 884 77 59' },
  { name: 'Зайцев Андрей', role: 'Координатор информационного проекта', email: 'smafond@f-sma.ru' },
  { name: 'Вербенина Елена', role: 'Журналист', email: 'fondsma@f-sma.ru' },
  { name: 'Медведева Ульяна', role: 'Главный бухгалтер', email: 'accountant@f-sma.ru' }
];

const BOARD = [
  { name: 'Германенко Ольга', role: 'Учредитель и директор Фонда', email: 'og@f-sma.ru' },
  { name: 'Алексанина Юлия Валерьевна', role: 'Председатель правления' },
  { name: 'Сапего Елена Юрьевна', role: 'Член Совета фонда' }
];

const TRUSTEES = [
  { name: 'Александр Бородавко', role: 'Председатель попечительского совета.' },
  { name: 'Мария Константиновна Никитина', role: 'Член попечительского совета' },
  {
    name: 'Артемьева Светлана Брониславовна',
    role: 'Заведующая Неврологическим отделением Научно-исследовательского клинического института педиатрии имени академика Ю.Е. Вельтищева. ФГБОУ ВО РНИМУ им. Пирогова Минздрава России. Куратор регистра пациентов со спинальной мышечной атрофией.'
  }
];

const T = {
  ru: {
    home: 'Главная',
    about: 'О фонде',
    title: 'Наша команда',
    searchPh: 'Поиск по сайту...',
    intro1: 'Фонд официально зарегистрирован в 2015 году, а как инициативная группа помощи семьям со спинальной мышечной атрофией (СМА) работает с 2013 года.',
    intro2: 'Наша команда — это не только штатные сотрудники, но и друзья, волонтёры и все неравнодушные люди, поддерживающие детей и взрослых со СМА.',
    s1: 'Сотрудники фонда',
    s2: 'Совет фонда',
    s2desc: 'Мы благодарны всем, кто поддерживает фонд «Семьи СМА» с момента его основания и помогает развивать системные программы помощи.',
    s3: 'Попечительский совет',
    s3desc: 'Попечительский совет содействует развитию системы поддержки детей и взрослых со СМА по всей стране.',
    copy: 'Копировать',
    copied: 'Скопировано ✓',
    empty: 'По вашему запросу никого не найдено.',
    scrollTop: 'Прокрутка вверх ↑'
  },
  uz: {
    home: 'Bosh sahifa',
    about: 'Fond haqida',
    title: 'Bizning jamoa',
    searchPh: 'Sayt bo‘ylab qidirish...',
    intro1: 'Fond rasman 2015-yilda ro‘yxatdan o‘tgan, tashabbus guruhi sifatida esa 2013-yildan beri og‘ir kasalliklarga chalingan oilalarga yordam berib keladi.',
    intro2: 'Jamoamiz — bu nafaqat xodimlar, balki bemor bolalar va oilalarni qo‘llab-quvvatlayotgan do‘stlar, volontyorlar va hamfikrlardir.',
    s1: 'Fond xodimlari',
    s2: 'Fond kengashi',
    s2desc: 'Fond tashkil topgan kundan boshlab uni qo‘llab-quvvatlab, tizimli yordam dasturlarini rivojlantirayotgan barcha insonlarga minnatdormiz.',
    s3: 'Vasiylik kengashi',
    s3desc: 'Vasiylik kengashi mamlakat bo‘ylab bolalar va kattalarga tibbiy-ijtimoiy yordam tizimini rivojlantirishga ko‘maklashadi.',
    copy: 'Nusxalash',
    copied: 'Nusxalandi ✓',
    empty: 'Qidiruv bo‘yicha hech kim topilmadi.',
    scrollTop: 'Tepaga ↑'
  }
};

function initials(name) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p.charAt(0).toUpperCase())
    .join('');
}

function MemberCard({ m, copyLbl, copiedLbl }) {
  const [copied, setCopied] = useState('');
  const doCopy = (val) => {
    navigator.clipboard?.writeText(val);
    setCopied(val);
    setTimeout(() => setCopied(''), 1500);
  };

  return (
    <article className="flex flex-col rounded-card border border-gray-200 bg-white p-6 shadow-editorial transition hover:-translate-y-0.5 hover:border-indigoBrand/40 hover:shadow-editorial-hover">
      <div className="flex items-start gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-indigoBrand-soft text-lg font-extrabold text-indigoBrand ring-2 ring-amberCta/40">
          {initials(m.name)}
        </div>
        <div className="min-w-0">
          <h3 className="text-lg font-bold leading-snug text-slateDark">{m.name}</h3>
          <p className="mt-1 text-xs leading-relaxed text-slateMuted">{m.role}</p>
        </div>
      </div>

      {(m.email || m.phone) && (
        <div className="mt-auto space-y-2 border-t border-gray-100 pt-4 text-xs">
          {m.email && (
            <div className="flex items-center justify-between gap-2">
              <a href={`mailto:${m.email}`} className="truncate font-semibold text-indigoBrand hover:underline">
                ✉ {m.email}
              </a>
              <button
                type="button"
                onClick={() => doCopy(m.email)}
                className="shrink-0 rounded-full bg-softGray px-2.5 py-1 text-[11px] font-semibold text-slateMuted hover:text-indigoBrand"
              >
                {copied === m.email ? copiedLbl : copyLbl}
              </button>
            </div>
          )}
          {m.phone && (
            <div className="flex items-center justify-between gap-2">
              <a href={`tel:${m.phone.replace(/[^\d+]/g, '')}`} className="tabular-nums font-semibold text-slateDark hover:text-indigoBrand">
                📞 {m.phone}
              </a>
              <button
                type="button"
                onClick={() => doCopy(m.phone)}
                className="shrink-0 rounded-full bg-softGray px-2.5 py-1 text-[11px] font-semibold text-slateMuted hover:text-indigoBrand"
              >
                {copied === m.phone ? copiedLbl : copyLbl}
              </button>
            </div>
          )}
        </div>
      )}
    </article>
  );
}

export default function TeamPageClient({ lang = 'ru' }) {
  const t = T[lang] || T.ru;
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const filterFn = (list) =>
    !q ? list : list.filter((m) => `${m.name} ${m.role} ${m.email || ''} ${m.phone || ''}`.toLowerCase().includes(q));

  const staff = filterFn(STAFF);
  const board = filterFn(BOARD);
  const trustees = filterFn(TRUSTEES);

  return (
    <SmaShell>
        {/* PAGE HEADER + BREADCRUMB + SEARCH */}
        <section className="border-b border-gray-200 bg-softGray py-12">
          <div className="mx-auto max-w-7xl space-y-5 px-4 sm:px-6 lg:px-8">
            <nav className="text-xs font-medium text-slateMuted">
              <Link href={`/${lang}`} className="hover:text-indigoBrand">{t.home}</Link>
              <span className="mx-2">»</span>
              <Link href={`/${lang}#mission`} className="hover:text-indigoBrand">{t.about}</Link>
              <span className="mx-2">»</span>
              <span className="font-semibold text-indigoBrand">{t.title}</span>
            </nav>

            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-3xl space-y-3">
                <h1 className="text-3xl font-extrabold text-indigoBrand sm:text-5xl">{t.title}</h1>
                <p className="text-base leading-relaxed text-slateMuted">{t.intro1}</p>
                <p className="text-sm leading-relaxed text-slateMuted">{t.intro2}</p>
              </div>
              <div className="w-full lg:w-80">
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.searchPh}
                  aria-label={t.searchPh}
                  className="m-0 w-full rounded-full border border-gray-300 bg-white px-5 py-3 text-sm text-slateDark outline-none focus:border-indigoBrand"
                />
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 lg:px-8">
          {!staff.length && !board.length && !trustees.length && (
            <p className="text-center text-sm text-slateMuted">{t.empty}</p>
          )}

          {/* 1. SOTRUDNIKI FONDA */}
          {staff.length > 0 && (
            <section className="space-y-6">
              <h2 className="border-l-4 border-amberCta pl-4 text-2xl font-extrabold text-indigoBrand sm:text-3xl">
                {t.s1}
              </h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {staff.map((m) => (
                  <MemberCard key={`${m.name}-${m.email || ''}`} m={m} copyLbl={t.copy} copiedLbl={t.copied} />
                ))}
              </div>
            </section>
          )}

          {/* 2. SOVET FONDA */}
          {board.length > 0 && (
            <section className="space-y-6 rounded-card bg-softGray p-6 sm:p-8">
              <div className="max-w-3xl space-y-2">
                <h2 className="border-l-4 border-amberCta pl-4 text-2xl font-extrabold text-indigoBrand sm:text-3xl">
                  {t.s2}
                </h2>
                <p className="text-sm leading-relaxed text-slateMuted">{t.s2desc}</p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {board.map((m) => (
                  <MemberCard key={m.name} m={m} copyLbl={t.copy} copiedLbl={t.copied} />
                ))}
              </div>
            </section>
          )}

          {/* 3. POPECHITELSKIY SOVET */}
          {trustees.length > 0 && (
            <section className="space-y-6">
              <div className="max-w-3xl space-y-2">
                <h2 className="border-l-4 border-amberCta pl-4 text-2xl font-extrabold text-indigoBrand sm:text-3xl">
                  {t.s3}
                </h2>
                <p className="text-sm leading-relaxed text-slateMuted">{t.s3desc}</p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {trustees.map((m) => (
                  <MemberCard key={m.name} m={m} copyLbl={t.copy} copiedLbl={t.copied} />
                ))}
              </div>
            </section>
          )}
        </div>
    </SmaShell>
  );
}
