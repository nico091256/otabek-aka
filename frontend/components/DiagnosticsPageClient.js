'use client';
import { useState } from 'react';
import Link from 'next/link';
import SmaShell from './SmaShell';

const CHILD_SYMPTOMS = [
  'Прогрессирующая мышечная слабость в конечностях и туловище',
  'Неспособность самостоятельно сидеть, стоять или ходить',
  'Задержка моторного развития по сравнению со сверстниками',
  'Утрата ранее приобретённых двигательных навыков',
  'Слабый крик и неэффективный, слабый кашель',
  'Затруднения при глотании, сосании и откашливании мокроты',
  'Нарушения дыхания, поверхностное или парадоксальное дыхание',
  'Ограничение подвижности суставов (контрактуры) или их избыточная подвижность',
  'Развитие сколиоза (искривления позвоночника)',
  'Деформация грудной клетки (колоколообразная или воронкообразная)',
  'Снижение или отсутствие сухожильных рефлексов',
  'Мелкое дрожание (тремор) пальцев рук и конечностей',
  'Подергивания (фасцикуляции) языка'
];

const ADULT_SYMPTOMS = [
  'Медленно прогрессирующая слабость проксимальных мышц ног (трудно вставать со стула, подниматься по лестнице)',
  'Слабость в мышцах плечевого пояса и рук',
  'Быстрая утомляемость при обычной физической нагрузке',
  'Частые падения и неустойчивость походки',
  'Изменение походки («утиная» походка)',
  'Трудности при удержании головы или наклонах туловища',
  'Боли в спине и суставах из-за перегрузки мышц',
  'Снижение или выпадение сухожильных рефлексов',
  'Тремор пальцев вытянутых рук',
  'Постепенное формирование сколиоза',
  'В отдельных случаях — умеренные нарушения дыхания во сне и глотания'
];

const TEST_NAMES = [
  'Анализ на делецию экзонов 7 и 8 гена SMN1',
  'Количественный анализ числа копий генов SMN1 и SMN2 методом MLPA',
  'Молекулярно-генетическая диагностика спинальной мышечной атрофии (5q)',
  'Поиск мутаций в гене SMN1',
  'Секвенирование гена SMN1 (при подозрении на точечную мутацию)'
];

export default function DiagnosticsPageClient() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const childS = !q ? CHILD_SYMPTOMS : CHILD_SYMPTOMS.filter((s) => s.toLowerCase().includes(q));
  const adultS = !q ? ADULT_SYMPTOMS : ADULT_SYMPTOMS.filter((s) => s.toLowerCase().includes(q));
  const tests = !q ? TEST_NAMES : TEST_NAMES.filter((t) => t.toLowerCase().includes(q));

  const showDiag = !q || 'диагностика сма smn1 5q невролог'.includes(q) || tests.length > 0;
  const showWhere = !q || 'мгнц 057у инвитро генетико геномед helix платные бесплатной'.includes(q);
  const showLab = !q || 'лабораторию mlpa smn2 2–3 недели'.includes(q);
  const showScreen = !q || 'неонатальный скрининг 2023 секвенирование smn1'.includes(q);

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
            <span className="font-semibold text-indigoBrand">Диагностика</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-3">
              <h1 className="text-3xl font-extrabold text-indigoBrand sm:text-5xl">Диагностика</h1>
              <p className="text-base leading-relaxed text-slateMuted">
                Спинальная мышечная атрофия (СМА) — генетическое нервно-мышечное заболевание, поражающее двигательные нейроны спинного мозга и вызывающее прогрессирующую мышечную слабость с разной степенью тяжести и возрастом начала.
              </p>
            </div>
            <div className="w-full lg:w-80">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск по сайту..."
                aria-label="Поиск по диагностике"
                className="m-0 w-full rounded-full border border-gray-300 bg-white px-5 py-3 text-sm text-slateDark outline-none focus:border-indigoBrand"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        {!childS.length && !adultS.length && !showDiag && !showWhere && !showLab && !showScreen && (
          <div className="rounded-card border border-gray-200 bg-softGray p-8 text-center">
            <p className="text-sm font-semibold text-slateMuted">По запросу «{query}» ничего не найдено.</p>
            <button type="button" onClick={() => setQuery('')} className="mt-3 rounded-full bg-indigoBrand px-5 py-2 text-xs font-bold text-white">
              Сбросить поиск
            </button>
          </div>
        )}

        {/* Symptoms */}
        {(childS.length > 0 || adultS.length > 0) && (
          <section className="grid gap-6 lg:grid-cols-2">
            {childS.length > 0 && (
              <div className="rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8">
                <h2 className="border-l-4 border-amberCta pl-4 text-xl font-extrabold text-indigoBrand">
                  Симптомы СМА у детей
                </h2>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slateDark">
                  {childS.map((s) => (
                    <li key={s} className="flex items-start gap-2.5">
                      <span className="font-bold text-amberCta">•</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {adultS.length > 0 && (
              <div className="rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8">
                <h2 className="border-l-4 border-amberCta pl-4 text-xl font-extrabold text-indigoBrand">
                  Симптомы СМА у взрослых
                </h2>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slateDark">
                  {adultS.map((s) => (
                    <li key={s} className="flex items-start gap-2.5">
                      <span className="font-bold text-indigoBrand">•</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 rounded-xl bg-softGray p-3.5 text-xs text-slateMuted">
                  Примечание: при более лёгких формах первые симптомы могут проявляться в подростковом возрасте или во взрослом возрасте после 30 лет.
                </p>
              </div>
            )}
          </section>
        )}

        {/* Диагностика СМА */}
        {showDiag && (
          <section className="space-y-4 rounded-card border border-gray-200 bg-softGray p-6 sm:p-8">
            <h2 className="border-l-4 border-amberCta pl-4 text-2xl font-extrabold text-indigoBrand">Диагностика СМА</h2>
            <p className="text-sm leading-relaxed text-slateMuted sm:text-base">
              При подозрении на СМА необходима консультация невролога, оценка клинических признаков и других{' '}
              <a href="https://f-sma.ru/all-sma/genetics/diagnostika-sma/" target="_blank" rel="noreferrer" className="font-semibold text-indigoBrand underline">
                обследований
              </a>. Окончательно диагноз подтверждается исключительно молекулярно-генетическим тестированием на наличие мутаций в гене <b>SMN1</b> на 5q-хромосоме.
            </p>
            {tests.length > 0 && (
              <div className="rounded-2xl bg-white p-5">
                <div className="mb-2 text-xs font-bold uppercase tracking-wider text-amberCta">Возможные названия анализа в лабораториях</div>
                <ul className="space-y-1.5 text-sm text-slateDark">
                  {tests.map((t) => (
                    <li key={t} className="flex items-start gap-2">
                      <span className="font-bold text-indigoBrand">▸</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <p className="text-xs text-slateMuted">
              Подробнее читайте в{' '}
              <a href="https://f-sma.ru/biblioteka/39/" target="_blank" rel="noreferrer" className="font-semibold text-indigoBrand underline">
                брошюре фонда ↗
              </a>.
            </p>
          </section>
        )}

        {/* Где можно сделать генетическое тестирование */}
        {showWhere && (
          <section className="space-y-6">
            <h2 className="text-2xl font-extrabold text-indigoBrand sm:text-3xl">Где можно сделать генетическое тестирование</h2>
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="rounded-card border border-gray-200 bg-white p-6 shadow-editorial">
                <h3 className="text-lg font-bold text-indigoBrand">Государственные бюджетные учреждения</h3>
                <p className="mt-3 text-sm leading-relaxed text-slateMuted">
                  Бесплатно по направлению невролога или генетика (форма <b>057у</b>) либо по прямой записи в Москве в ФГБНУ «Медико-генетический научный центр имени академика Н.П. Бочкова» (МГНЦ).{' '}
                  <a href="https://med-gen.ru/patcientam/besplatnaia-konsul-tatciia-vracha-genetika/" target="_blank" rel="noreferrer" className="font-semibold text-indigoBrand underline">
                    Запись и сдача анализа ↗
                  </a>
                </p>
              </div>

              <div className="rounded-card border border-gray-200 bg-white p-6 shadow-editorial">
                <h3 className="text-lg font-bold text-indigoBrand">Программа бесплатной транспортировки и проведения анализа в МГНЦ</h3>
                <p className="mt-3 text-sm leading-relaxed text-slateMuted">
                  В России{' '}
                  <a href="https://f-sma.ru/all-sma/genetics/kak-sdat-analiz-na-sma-desplatno/" target="_blank" rel="noreferrer" className="font-semibold text-indigoBrand underline">
                    действует программа бесплатной молекулярно-генетической диагностики
                  </a>{' '}
                  с забором образцов в партнёрских медофисах или на дому и бесплатной доставкой в Москву.{' '}
                  <a href="https://f-sma.ru/news/scrinning-sma/" target="_blank" rel="noreferrer" className="font-semibold text-indigoBrand underline">
                    Программа с 1 августа 2026 года
                  </a>{' '}
                  для пациентов с неуточнённой миопатией и сиблингов пациентов со СМА реализуется при участии лаборатории <b>ИНВИТРО</b>.
                </p>
              </div>

              <div className="rounded-card border border-gray-200 bg-white p-6 shadow-editorial">
                <h3 className="text-lg font-bold text-indigoBrand">Платные услуги генетического тестирования</h3>
                <p className="mt-3 text-sm leading-relaxed text-slateMuted">
                  Платные исследования доступны в МГНЦ и коммерческих лабораториях (Генетико, Геномед, Helix, Инвитро и др.).
                </p>
                <div className="mt-4 rounded-xl bg-amberCta-soft p-3 text-xs font-bold text-slateDark">
                  Важно! Диагноз СМА устанавливается только на основании результатов ДНК-тестирования.
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Lab Choice & Neonatal Screening */}
        {(showLab || showScreen) && (
          <section className="grid gap-6 lg:grid-cols-2">
            {showLab && (
              <div className="rounded-card border border-gray-200 bg-softGray p-6 sm:p-8">
                <h2 className="text-xl font-extrabold text-indigoBrand">Как выбрать лабораторию для сдачи анализа</h2>
                <p className="mt-3 text-sm leading-relaxed text-slateMuted">
                  Оптимальный метод — <b>MLPA</b>: он выявляет гомозиготные и гетерозиготные делеции в гене <i>SMN1</i> и определяет точное число копий гена <i>SMN2</i>. Выбирайте специализированные генетические лаборатории. Средний срок выполнения анализа — <b>2–3 недели</b>.
                </p>
              </div>
            )}

            {showScreen && (
              <div className="rounded-card border border-gray-200 bg-softGray p-6 sm:p-8">
                <h2 className="text-xl font-extrabold text-indigoBrand">Неонатальный скрининг на СМА</h2>
                <p className="mt-3 text-sm leading-relaxed text-slateMuted">
                  С января 2023 года в России действует обязательный неонатальный скрининг новорождённых на СМА. Если скрининг показал отрицательный результат, но сохраняются клинические симптомы, необходимо провести полное секвенирование гена <i>SMN1</i> (для исключения редких точечных мутаций).
                </p>
              </div>
            )}
          </section>
        )}

        {/* Что делать, если диагноз СМА подтвердился */}
        <section className="rounded-card bg-indigoBrand p-8 text-white sm:p-10">
          <h2 className="text-2xl font-extrabold sm:text-3xl">Что делать, если диагноз СМА подтвердился</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/90 sm:text-base">
            В первую очередь обратитесь к врачу, направившему на обследование, и свяжитесь со специалистами фонда для получения информационной, юридической и адресной поддержки.
          </p>
          <Link
            href="/u-vas-sma/"
            className="mt-6 inline-block rounded-full bg-amberCta px-7 py-3 text-sm font-extrabold text-white shadow-floating hover:bg-amberCta-hover"
          >
            Получить помощь фонда →
          </Link>
        </section>
      </div>
    </SmaShell>
  );
}
