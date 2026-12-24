'use client';
import { useState } from 'react';
import Link from 'next/link';
import SmaShell from './SmaShell';

const COVERED = [
  'Медицинского оборудования и расходных материалов',
  'Технических средств реабилитации (ТСР)',
  'Специализированного питания'
];

const REQUIRED_DOCS = [
  'Заполненную анкету',
  'Копия медицинской выписки, содержащей сведения о диагнозе и состоянии пациента, копия ДНК-теста (если не делали ДНК-тестирование — воспользуйтесь Программой бесплатной молекулярно-генетической диагностики СМА).',
  'Индивидуальную программу реабилитации (ИПРА) (если есть)',
  '5–6 фото (крупный план, неформальный, непаспортный кадр; качественные, актуальные, привлекающие внимание к истории)',
  'Медицинская рекомендация врача (если есть)',
  'Официальные отказы от госорганов (если есть)',
  'Для детей до 18 лет: 1) копия паспорта законного представителя ребёнка (страницы с фото и регистрацией); 2) копия свидетельства о рождении ребёнка (до 14 лет) либо копия паспорта (от 14 до 18 лет)',
  'Для взрослых заявителей (старше 18 лет): копия паспорта (страницы с фото и регистрацией)'
];

const FORMAT_RULES = [
  'Осмысленные названия файлов (например: «выписка невролога июль 2016», «свид. о рождении»).',
  'Все файлы отправляются в одном письме; в теме письма указываются фамилия и имя пациента.',
  'Анкету сохраняйте в формате Word (.doc / .docx), чтобы её можно было редактировать.',
  'Файлы (кроме фотографий) сохраняйте с расширением .pdf.',
  'Многостраничные медицинские выписки сканируйте в один общий PDF-файл, а не отдельными страницами.'
];

const EXCLUSIONS = [
  'Лекарственной терапии',
  'Лечении и реабилитации',
  'Генетической диагностики',
  'Санаторно-курортного лечения',
  'Платформы «Галилео»',
  'Сиделок и личных помощников',
  'Проживания и проезда к месту лечения',
  'Нетрадиционных методов лечения и реабилитации («народные» методы, услуги экстрасенсов, оккультные и парамедицинские практики и пр.)',
  'Дельфино- или иппотерапии',
  'Экстракорпорального оплодотворения (ЭКО)',
  'ЖКХ',
  'Погашения долгов и кредитов',
  'Лечения эмбриональными стволовыми клетками'
];

const ANKETA_URL = 'https://f-sma.ru/wp-content/uploads/2023/02/%D0%90%D0%9F-%D0%90%D0%BD%D0%BA%D0%B5%D1%82%D0%B0.docx';
const DNA_URL = 'https://f-sma.ru/news/diagnistika-sma-mgnc/';

export default function TargetedHelpClient() {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState('');

  const copy = (val) => {
    navigator.clipboard?.writeText(val);
    setCopied(val);
    setTimeout(() => setCopied(''), 1500);
  };

  const q = query.trim().toLowerCase();
  const reqDocs = !q ? REQUIRED_DOCS : REQUIRED_DOCS.filter((d) => d.toLowerCase().includes(q));
  const rules = !q ? FORMAT_RULES : FORMAT_RULES.filter((r) => r.toLowerCase().includes(q));
  const excl = !q ? EXCLUSIONS : EXCLUSIONS.filter((e) => e.toLowerCase().includes(q));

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
            <span className="font-semibold text-indigoBrand">Адресная помощь</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-3">
              <h1 className="text-3xl font-extrabold text-indigoBrand sm:text-5xl">Адресная помощь</h1>
              <p className="text-base leading-relaxed text-slateMuted">
                Благотворительный фонд «Семьи СМА» помогает детям и взрослым со спинальной мышечной атрофией и другими нервно-мышечными заболеваниями по всей России и принимает заявки на адресную помощь от граждан Российской Федерации.
              </p>
            </div>
            <div className="w-full lg:w-80">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск по сайту..."
                aria-label="Поиск по странице"
                className="m-0 w-full rounded-full border border-gray-300 bg-white px-5 py-3 text-sm text-slateDark outline-none focus:border-indigoBrand"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        {/* Eligibility & Warning */}
        <section className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 rounded-card border border-gray-200 bg-white p-6 shadow-editorial lg:col-span-7">
            <h2 className="text-xl font-bold text-indigoBrand">В чём мы помогаем</h2>
            <ul className="space-y-2 text-sm text-slateDark">
              {COVERED.map((c) => (
                <li key={c} className="flex items-start gap-2.5">
                  <span className="font-bold text-amberCta">✓</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            <div className="rounded-xl border border-amberCta/40 bg-amberCta-soft p-4 text-sm font-extrabold text-slateDark">
              ВНИМАНИЕ! Заявки на ТСР свыше 450 000 руб. не принимаются.
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-card bg-indigoBrand p-6 text-white shadow-editorial lg:col-span-5">
            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-amberCta">Подача заявки</div>
              <p className="text-sm leading-relaxed text-white/90">
                Отправьте полный пакет документов одним письмом на адрес:
              </p>
              <div className="flex items-center justify-between gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm">
                <a href="mailto:help@f-sma.ru" className="font-bold text-amberCta underline">help@f-sma.ru</a>
                <button type="button" onClick={() => copy('help@f-sma.ru')} className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                  {copied === 'help@f-sma.ru' ? 'Скопировано ✓' : 'Копировать'}
                </button>
              </div>
              <div className="flex items-center justify-between gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-xs">
                <span>Тема: <b>Заявка на помощь_Фамилия</b></span>
                <button type="button" onClick={() => copy('Заявка на помощь_Фамилия')} className="rounded-full bg-white/15 px-3 py-1 font-semibold">
                  {copied === 'Заявка на помощь_Фамилия' ? 'Скопировано ✓' : 'Копировать'}
                </button>
              </div>
            </div>

            <a
              href={ANKETA_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-6 block rounded-full bg-amberCta px-6 py-3.5 text-center text-sm font-extrabold tracking-wide text-white shadow-floating hover:bg-amberCta-hover"
            >
              СКАЧАТЬ АНКЕТУ
            </a>
          </div>
        </section>

        {/* Required Documents */}
        <section className="space-y-5 rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8">
          <h2 className="border-l-4 border-amberCta pl-4 text-2xl font-extrabold text-indigoBrand">
            Для получения помощи необходимо прислать запрос
          </h2>
          <ul className="space-y-2.5 text-sm leading-relaxed text-slateDark">
            {reqDocs.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="font-bold text-indigoBrand">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-slateMuted">
            Программа бесплатной молекулярно-генетической диагностики СМА:{' '}
            <a href={DNA_URL} target="_blank" rel="noreferrer" className="font-semibold text-indigoBrand underline">
              подробнее по ссылке ↗
            </a>
          </p>
          <div className="rounded-xl bg-softGray p-4 text-xs font-semibold text-slateMuted">
            Все файлы должны быть отправлены в одном письме. Рассматриваются только полностью укомплектованные заявки — неполные заявки не рассматриваются (направляется автоматический отказ).
          </div>
        </section>

        {/* Formatting Rules & Review Schedule */}
        <section className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 rounded-card border border-gray-200 bg-softGray p-6 lg:col-span-8">
            <h2 className="text-xl font-extrabold text-indigoBrand">Требования к присылаемым документам</h2>
            <ul className="space-y-2 text-sm text-slateDark">
              {rules.map((r) => (
                <li key={r} className="flex items-start gap-2">
                  <span className="font-bold text-amberCta">▸</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-card border border-gray-200 bg-white p-6 shadow-editorial lg:col-span-4">
            <div className="space-y-2">
              <h2 className="text-lg font-extrabold text-indigoBrand">Сроки рассмотрения</h2>
              <p className="text-sm leading-relaxed text-slateMuted">
                Заявки рассматриваются <b>1 раз в месяц</b>. Ответ о результатах рассмотрения направляется до <b>10-го числа следующего месяца</b>.
              </p>
            </div>
            <div className="mt-5 border-t border-gray-100 pt-4 text-xs">
              <div className="font-bold text-slateDark">Телефон поддержки (пн–пт, 10:00–17:00 мск):</div>
              <div className="mt-1 flex items-center justify-between gap-2">
                <a href="tel:+79915793938" className="tabular-nums text-sm font-extrabold text-indigoBrand hover:underline">
                  +7 991 579-39-38
                </a>
                <button type="button" onClick={() => copy('+7 991 579-39-38')} className="rounded-full bg-softGray px-3 py-1 font-semibold text-slateMuted">
                  {copied === '+7 991 579-39-38' ? 'Скопировано ✓' : 'Копировать'}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Exclusions */}
        <section className="space-y-5 rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8">
          <h2 className="border-l-4 border-amberCta pl-4 text-2xl font-extrabold text-indigoBrand">
            Мы не оказываем помощь в приобретении и оплате
          </h2>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {excl.map((e) => (
              <div key={e} className="flex items-start gap-2 rounded-xl bg-softGray px-4 py-3 text-xs font-semibold text-slateDark">
                <span className="text-red-500">✕</span>
                <span>{e}</span>
              </div>
            ))}
          </div>
          <div className="space-y-2 pt-2 text-xs leading-relaxed text-slateMuted">
            <p>Фонд оставляет за собой право отказать в оказании помощи без объяснения причин.</p>
            <p>
              Направляя заявку, вы даёте согласие на обработку персональных данных в соответствии с Федеральным законом № 152-ФЗ «О персональных данных». Список документов может корректироваться в зависимости от индивидуальной ситуации — окончательный перечень направляется координатором вместе с письмом о решении.
            </p>
          </div>
        </section>
      </div>
    </SmaShell>
  );
}
