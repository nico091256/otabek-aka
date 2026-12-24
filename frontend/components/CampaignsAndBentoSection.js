'use client';
import { useState } from 'react';
import Link from 'next/link';

const CAMPAIGNS = {
  uz: [
    {
      id: 'amad-01',
      name: 'Amirxon',
      age: '4 yosh',
      city: 'Toshkent',
      diagnosis: 'Tug‘ma yurak nuqsoni (DMPP)',
      clinic: 'Respublika ixtisoslashtirilgan xirurgiya markazi',
      story: 'Amirxonga shoshilinch endovaskulyar operatsiya va maxsus okklyuder qurilmasi zarur.',
      imageUrl: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=800&q=80',
      raisedAmount: 28400000,
      goalAmount: 42000000,
      verifiedDocs: [
        { title: 'Tibbiy konsilium xulosasi №418', issuer: 'RIIX markazi kardiologiya bo‘limi', date: '04.12.2026', docNumber: 'UZ-MED-2026-418' },
        { title: 'Okklyuder qurilmasi uchun hisob-faktura', issuer: 'MedTech Supply Tashkent', date: '06.12.2026', docNumber: 'INV-00942' }
      ]
    },
    {
      id: 'madina-02',
      name: 'Madina',
      age: '6 yosh',
      city: 'Samarqand',
      diagnosis: 'Eshitish qobiliyatining og‘ir darajadagi pasayishi',
      clinic: 'Toshkent pediatriya tibbiyot instituti klinikasi',
      story: 'Madina maktabga chiqishi va tengdoshlari bilan bemalol gaplashishi uchun koxlear implant zarur.',
      imageUrl: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&q=80',
      raisedAmount: 51000000,
      goalAmount: 65000000,
      verifiedDocs: [
        { title: 'Audiogramma va LOR xulosasi', issuer: 'ToshPTI Otorinolaringologiya markazi', date: '28.11.2026', docNumber: 'UZ-LOR-883' }
      ]
    },
    {
      id: 'jasur-03',
      name: 'Jasurbek',
      age: '2 yosh',
      city: 'Farg‘ona',
      diagnosis: 'Bolalar serebral falaji (reabilitatsiya kursi)',
      clinic: 'Neuromed Reabilitatsiya Markazi',
      story: 'Mustaqil qadam tashlashi uchun 3 bosqichli kompleks fizioterapiya va ortopedik apparat kerak.',
      imageUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
      raisedAmount: 9600000,
      goalAmount: 18000000,
      verifiedDocs: [
        { title: 'Nevropatolog tavsiyanomasi va smeta', issuer: 'Neuromed Clinic', date: '10.12.2026', docNumber: 'REHAB-2026-19' }
      ]
    }
  ],
  ru: [
    {
      id: 'amad-01',
      name: 'Амирхон',
      age: '4 года',
      city: 'Ташкент',
      diagnosis: 'Врождённый порок сердца (ДМПП)',
      clinic: 'Республиканский специализированный центр хирургии',
      story: 'Амирхону срочно необходима эндоваскулярная операция и специальное устройство окклюдер.',
      imageUrl: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=800&q=80',
      raisedAmount: 28400000,
      goalAmount: 42000000,
      verifiedDocs: [
        { title: 'Заключение консилиума №418', issuer: 'Отделение кардиологии РСЦХ', date: '04.12.2026', docNumber: 'UZ-MED-2026-418' },
        { title: 'Счёт-фактура на окклюдер', issuer: 'MedTech Supply Tashkent', date: '06.12.2026', docNumber: 'INV-00942' }
      ]
    },
    {
      id: 'madina-02',
      name: 'Мадина',
      age: '6 лет',
      city: 'Самарканд',
      diagnosis: 'Тяжёлая тугоухость',
      clinic: 'Клиника ТашПМИ',
      story: 'Чтобы Мадина пошла в школу и свободно общалась со сверстниками, нужен кохлеарный имплант.',
      imageUrl: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&q=80',
      raisedAmount: 51000000,
      goalAmount: 65000000,
      verifiedDocs: [
        { title: 'Аудиограмма и заключение ЛОР', issuer: 'Центр оториноларингологии ТашПМИ', date: '28.11.2026', docNumber: 'UZ-LOR-883' }
      ]
    },
    {
      id: 'jasur-03',
      name: 'Жасурбек',
      age: '2 года',
      city: 'Фергана',
      diagnosis: 'ДЦП (курс реабилитации)',
      clinic: 'Реабилитационный центр Neuromed',
      story: 'Для самостоятельных шагов требуется 3-этапная комплексная физиотерапия и ортопедический аппарат.',
      imageUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
      raisedAmount: 9600000,
      goalAmount: 18000000,
      verifiedDocs: [
        { title: 'Рекомендация невропатолога и смета', issuer: 'Neuromed Clinic', date: '10.12.2026', docNumber: 'REHAB-2026-19' }
      ]
    }
  ]
};

const COPY = {
  uz: {
    eyebrow1: 'Tasdiqlangan murojaatlar',
    h2_1: 'Hozir yordam kutayotgan bolalar',
    sub1: 'Har bir bemorning tibbiy hujjatlari fond ekspertlari tomonidan tekshirilgan va mablag‘ faqat klinika hisob raqamiga o‘tkaziladi.',
    verifiedBadge: '✓ Hujjatlar tasdiqlangan',
    collectedPct: (p) => `${p}% yig‘ildi`,
    raised: 'Yig‘ildi',
    remaining: 'Yana kerak',
    cur: 'so‘m',
    docsBtn: (n) => `Hujjatlar (${n})`,
    helpBtn: 'Yordam berish',
    allKids: 'Barcha bolalar →',
    eyebrow2: 'Mutlaq ochiqlik standarti',
    h2_2: 'Har bir so‘m qanday yetib boradi?',
    sub2: 'Biz bo‘sh va’dalar emas, hujjatlashtirilgan jarayon asosida ishlaymiz. Xayriyangiz klinikaga yetib borgunicha har bir bosqich ochiq ko‘rinadi.',
    zeroFee: '0% ma’muriy ushlanma',
    bentoTitle: '100% xayriya mablag‘i to‘g‘ridan-to‘g‘ri davolanishga ketadi',
    bentoDesc: 'Fondning ofis va texnik xarajatlari alohida homiylar hisobidan qoplanadi. Siz o‘tkazgan summa tiyinigacha bolaning tibbiy hisob-fakturasiga yo‘naltiriladi.',
    s1: '1-qadam', s1t: 'Click / Payme to‘lov',
    s2: '2-qadam', s2t: 'Fond maxsus hisobi',
    s3: '3-qadam', s3t: 'Klinika hisob-faktura',
    ledgerTag: 'Ochiq reestr',
    liveTag: 'Jonli yangilanadi',
    ledgerTitle: 'Oxirgi tasdiqlangan o‘tkazmalar',
    txs: [
      { to: 'Amirxon uchun', via: 'Payme · **4821', amt: '+100 000 so‘m' },
      { to: 'Madina uchun', via: 'Click · **9104', amt: '+50 000 so‘m' },
      { to: 'Umumiy fond', via: 'Payme · **3310', amt: '+250 000 so‘m' }
    ],
    ledgerLink: 'Barcha kirim-chiqim jadvalini ko‘rish →',
    pillars: [
      { n: '01', t: 'Ikki bosqichli tibbiy tekshiruv', d: 'Har bir ariza davlat klinikasi xulosasi va mustaqil shifokor-ekspert tasdig‘idan o‘tgandan keyingina saytga joylanadi.' },
      { n: '02', t: 'Faqat bank o‘tkazmasi orqali', d: 'Yig‘ilgan mablag‘ qo‘lga naqd berilmaydi — shartnoma asosida to‘g‘ridan-to‘g‘ri klinika yoki dorixona hisobiga o‘tkaziladi.' },
      { n: '03', t: 'To‘lov topshiriqnomasi ochiq', d: 'Mablag‘ yig‘ilishi yakunlangach, bank to‘lov topshiriqnomasi (platёjka) va davolanish natijasi sahifaga biriktiriladi.' }
    ],
    modalEyebrow: 'Tasdiqlangan hujjatlar paketi',
    close: 'Yopish ✕',
    dateLabel: 'Sana'
  },
  ru: {
    eyebrow1: 'Подтверждённые обращения',
    h2_1: 'Дети, ждущие помощи сейчас',
    sub1: 'Медицинские документы каждого ребёнка проверены экспертами фонда, а средства переводятся только на счёт клиники.',
    verifiedBadge: '✓ Документы подтверждены',
    collectedPct: (p) => `Собрано ${p}%`,
    raised: 'Собрано',
    remaining: 'Осталось',
    cur: 'сум',
    docsBtn: (n) => `Документы (${n})`,
    helpBtn: 'Помочь',
    allKids: 'Все дети →',
    eyebrow2: 'Стандарт абсолютной открытости',
    h2_2: 'Как доходит каждый сум?',
    sub2: 'Мы работаем не на пустых обещаниях, а по документированному процессу. Каждый этап до клиники полностью прозрачен.',
    zeroFee: '0% административных удержаний',
    bentoTitle: '100% пожертвований идёт напрямую на лечение',
    bentoDesc: 'Офисные и технические расходы фонда покрываются отдельными спонсорами. Вся переведённая вами сумма до сума направляется на оплату счёта клиники.',
    s1: 'Шаг 1', s1t: 'Оплата Click / Payme',
    s2: 'Шаг 2', s2t: 'Спецсчёт фонда',
    s3: 'Шаг 3', s3t: 'Счёт-фактура клиники',
    ledgerTag: 'Открытый реестр',
    liveTag: 'Обновляется онлайн',
    ledgerTitle: 'Последние подтверждённые переводы',
    txs: [
      { to: 'Для Амирхона', via: 'Payme · **4821', amt: '+100 000 сум' },
      { to: 'Для Мадины', via: 'Click · **9104', amt: '+50 000 сум' },
      { to: 'Общий фонд', via: 'Payme · **3310', amt: '+250 000 сум' }
    ],
    ledgerLink: 'Смотреть всю таблицу прихода-расхода →',
    pillars: [
      { n: '01', t: 'Двухэтапная медекспертиза', d: 'Заявка публикуется только после заключения госклиники и проверки независимого врача-эксперта.' },
      { n: '02', t: 'Только безналичный расчёт', d: 'Средства не выдаются наличными — по договору переводятся напрямую клинике или аптеке.' },
      { n: '03', t: 'Платёжное поручение открыто', d: 'По завершении сбора банковская платёжка и результат лечения прикрепляются к странице.' }
    ],
    modalEyebrow: 'Пакет подтверждённых документов',
    close: 'Закрыть ✕',
    dateLabel: 'Дата'
  }
};

function formatUzs(amount, lang) {
  return new Intl.NumberFormat(lang === 'ru' ? 'ru-RU' : 'uz-UZ').format(amount).replace(/\u00a0/g, ' ');
}

export default function CampaignsAndBentoSection({ lang = 'uz' }) {
  const c = COPY[lang] || COPY.uz;
  const list = CAMPAIGNS[lang] || CAMPAIGNS.uz;
  const [selectedDocsChild, setSelectedDocsChild] = useState(null);

  return (
    <div className="bg-cream text-ink-primary">
      {/* 1. YORDAM KUTAYOTGAN BOLALAR BO'LIMI */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emeraldBrand">
              {c.eyebrow1}
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-ink-primary sm:text-4xl">
              {c.h2_1}
            </h2>
          </div>
          <div className="space-y-2">
            <p className="max-w-md text-sm leading-relaxed text-ink-secondary">{c.sub1}</p>
            <Link href={`/${lang}/children`} className="inline-block text-xs font-bold text-emeraldBrand hover:underline">
              {c.allKids}
            </Link>
          </div>
        </div>

        {/* Kartochkalar setkasi */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {list.map((child) => {
            const percent = Math.min(100, Math.round((child.raisedAmount / child.goalAmount) * 100));
            const remaining = Math.max(0, child.goalAmount - child.raisedAmount);

            return (
              <article
                key={child.id}
                className="group flex flex-col overflow-hidden rounded-card border border-line-subtle bg-surface shadow-editorial transition duration-300 hover:-translate-y-1 hover:shadow-editorial-hover"
              >
                <div className="relative h-60 w-full overflow-hidden bg-cream-sand">
                  <img
                    src={child.imageUrl}
                    alt={`${child.name}, ${child.age}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                    <span className="rounded-full bg-surface/95 px-3 py-1 text-xs font-semibold text-ink-primary backdrop-blur-sm">
                      {child.age} · {child.city}
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emeraldBrand px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm">
                      {c.verifiedBadge}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between space-y-5 p-5 sm:p-6">
                  <div className="space-y-2.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-xl font-bold text-ink-primary">{child.name}</h3>
                      <span className="tabular-nums text-xs font-bold text-emeraldBrand">
                        {c.collectedPct(percent)}
                      </span>
                    </div>

                    <p className="inline-block rounded-lg bg-coral-soft px-2.5 py-1 text-xs font-semibold text-coral">
                      {child.diagnosis}
                    </p>

                    <p className="text-sm leading-relaxed text-ink-secondary">{child.story}</p>
                  </div>

                  <div className="space-y-4 pt-2">
                    <div className="space-y-2">
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-cream-sand">
                        <div
                          className="h-full rounded-full bg-emeraldBrand transition-all duration-500"
                          style={{ width: `${percent}%` }}
                        />
                      </div>

                      <div className="flex items-end justify-between text-xs">
                        <div>
                          <span className="block text-ink-muted">{c.raised}</span>
                          <span className="tabular-nums text-sm font-bold text-ink-primary">
                            {formatUzs(child.raisedAmount, lang)} {c.cur}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="block text-ink-muted">{c.remaining}</span>
                          <span className="tabular-nums text-sm font-semibold text-ink-secondary">
                            {formatUzs(remaining, lang)} {c.cur}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-5 gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => setSelectedDocsChild(child)}
                        className="col-span-2 rounded-control border border-line-subtle bg-surface-subtle px-3 py-2.5 text-xs font-semibold text-ink-primary transition hover:border-emeraldBrand hover:text-emeraldBrand"
                      >
                        {c.docsBtn(child.verifiedDocs.length)}
                      </button>

                      <a
                        href="#donate"
                        className="col-span-3 flex items-center justify-center rounded-control bg-coral px-4 py-2.5 text-xs font-bold text-white transition hover:bg-coral-hover"
                      >
                        {c.helpBtn}
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 2. SHAFFOFLIKNI ISBOTLOVCHI BENTO GRID */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-emeraldBrand">
            {c.eyebrow2}
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-ink-primary sm:text-4xl">
            {c.h2_2}
          </h2>
          <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">{c.sub2}</p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Blok 1 */}
          <div className="flex flex-col justify-between rounded-card border border-line-subtle bg-emeraldBrand p-6 text-white shadow-editorial sm:p-8 md:col-span-7">
            <div className="space-y-3">
              <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white">
                {c.zeroFee}
              </span>
              <h3 className="text-2xl font-bold leading-snug sm:text-3xl">{c.bentoTitle}</h3>
              <p className="max-w-lg text-sm leading-relaxed text-white/85">{c.bentoDesc}</p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-2 rounded-2xl bg-emeraldBrand-dark/70 p-4 text-xs">
              <div className="space-y-1">
                <span className="text-white/60">{c.s1}</span>
                <p className="font-semibold text-white">{c.s1t}</p>
              </div>
              <div className="space-y-1 border-x border-white/15 px-2.5">
                <span className="text-white/60">{c.s2}</span>
                <p className="font-semibold text-white">{c.s2t}</p>
              </div>
              <div className="space-y-1 pl-1">
                <span className="text-white/60">{c.s3}</span>
                <p className="font-semibold text-coral-soft">{c.s3t}</p>
              </div>
            </div>
          </div>

          {/* Blok 2 */}
          <div id="public-ledger" className="flex flex-col justify-between rounded-card border border-line-subtle bg-surface p-6 shadow-editorial sm:p-8 md:col-span-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                  {c.ledgerTag}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emeraldBrand">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emeraldBrand" />
                  {c.liveTag}
                </span>
              </div>
              <h3 className="text-xl font-bold text-ink-primary">{c.ledgerTitle}</h3>
            </div>

            <div className="my-5 divide-y divide-line-subtle rounded-2xl border border-line-subtle bg-cream px-4">
              {c.txs.map((tx) => (
                <div key={tx.via} className="flex items-center justify-between py-3 text-xs">
                  <div>
                    <p className="font-semibold text-ink-primary">{tx.to}</p>
                    <p className="text-ink-muted">{tx.via}</p>
                  </div>
                  <span className="tabular-nums font-bold text-emeraldBrand">{tx.amt}</span>
                </div>
              ))}
            </div>

            <Link href={`/${lang}#articles`} className="text-xs font-bold text-emeraldBrand hover:underline">
              {c.ledgerLink}
            </Link>
          </div>

          {/* Blok 3, 4, 5 */}
          {c.pillars.map((p, i) => (
            <div
              key={p.n}
              className={`space-y-3 rounded-card border border-line-subtle p-6 md:col-span-4 ${
                i === 0 ? 'bg-cream-sand' : 'bg-surface shadow-editorial'
              }`}
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg font-bold ${
                  i === 0
                    ? 'bg-surface text-emeraldBrand shadow-sm'
                    : i === 1
                    ? 'bg-coral-soft text-coral'
                    : 'bg-emeraldBrand-soft text-emeraldBrand'
                }`}
              >
                {p.n}
              </div>
              <h3 className="text-lg font-bold text-ink-primary">{p.t}</h3>
              <p className="text-sm leading-relaxed text-ink-secondary">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TIBBIY HUJJATLARNI KO'RISH MODALI */}
      {selectedDocsChild && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-primary/50 p-4 backdrop-blur-sm"
          onClick={() => setSelectedDocsChild(null)}
        >
          <div
            className="w-full max-w-lg space-y-5 rounded-card border border-line-subtle bg-surface p-6 shadow-floating"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wide text-emeraldBrand">
                  {c.modalEyebrow}
                </span>
                <h3 className="mt-1 text-xl font-bold text-ink-primary">
                  {selectedDocsChild.name} ({selectedDocsChild.age})
                </h3>
                <p className="text-xs text-ink-secondary">{selectedDocsChild.clinic}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDocsChild(null)}
                className="rounded-lg bg-cream-sand px-2.5 py-1.5 text-xs font-bold text-ink-secondary hover:text-ink-primary"
              >
                {c.close}
              </button>
            </div>

            <div className="space-y-3">
              {selectedDocsChild.verifiedDocs.map((doc) => (
                <div
                  key={doc.docNumber}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-line-subtle bg-cream p-4"
                >
                  <div className="space-y-0.5">
                    <p className="text-sm font-bold text-ink-primary">{doc.title}</p>
                    <p className="text-xs text-ink-secondary">{doc.issuer}</p>
                    <p className="tabular-nums text-[11px] text-ink-muted">
                      {c.dateLabel}: {doc.date} · ID: {doc.docNumber}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-emeraldBrand-soft px-3 py-1 text-xs font-semibold text-emeraldBrand">
                    PDF ✓
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
