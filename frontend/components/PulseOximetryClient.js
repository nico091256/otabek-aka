'use client';
import { useState } from 'react';
import Link from 'next/link';
import SmaShell from './SmaShell';

const INDICATIONS = [
  'Для своевременного начала коррекции дыхательной недостаточности',
  'Для оценки эффективности вентиляции и корректировки настроек аппаратов ИВЛ / НИВЛ',
  'Для динамического наблюдения и принятия решения об отмене или сокращении длительности вентиляции'
];

export default function PulseOximetryClient() {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState('');

  const copy = (val) => {
    navigator.clipboard?.writeText(val);
    setCopied(val);
    setTimeout(() => setCopied(''), 1500);
  };

  const q = query.trim().toLowerCase();
  const indList = !q ? INDICATIONS : INDICATIONS.filter((i) => i.toLowerCase().includes(q));
  const showInd = !q || 'кому когда 1 4 раза ивл нивл сатурация'.includes(q) || indList.length > 0;
  const showHow = !q || 'как пройти фонде 649-79-22 fh@f-sma.ru реестр'.includes(q);
  const showProc = !q || 'как проводится палец датчик 6 часов сон предутренние'.includes(q);
  const showAfter = !q || 'куда обращаться пульмонолог реаниматолог респираторную'.includes(q);
  const showAlt = !q || 'где еще сомнолог клиники паллиатив'.includes(q);

  return (
    <SmaShell>
      {/* Header, Breadcrumb, Search */}
      <section className="border-b border-gray-200 bg-softGray py-10">
        <div className="mx-auto max-w-7xl space-y-5 px-4 sm:px-6 lg:px-8">
          <nav className="text-xs font-medium text-slateMuted" aria-label="Breadcrumb">
            <Link href="/ru" className="hover:text-indigoBrand">Главная</Link>
            <span className="mx-2">»</span>
            <span className="font-semibold text-indigoBrand">Ночная пульсоксиметрия</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-3">
              <h1 className="text-3xl font-extrabold text-indigoBrand sm:text-5xl">Ночная пульсоксиметрия</h1>
              <p className="text-base leading-relaxed text-slateMuted">
                Фонд «Семьи СМА» обеспечивает возможность проведения ночной пульсоксиметрии для семей с детьми и взрослыми со СМА во всех регионах страны. Регулярное наблюдение у пульмонолога и контроль дыхания критически важны — подробнее о проблемах с дыханием читайте{' '}
                <a
                  href="https://xn--80aatdbmp3bv.xn--p1ai/materials/problemy-s-dyhaniem-pri-sma/"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-indigoBrand underline"
                >
                  здесь ↗
                </a>.
              </p>
            </div>
            <div className="w-full lg:w-80">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск по сайту..."
                aria-label="Поиск по разделу"
                className="m-0 w-full rounded-full border border-gray-300 bg-white px-5 py-3 text-sm text-slateDark outline-none focus:border-indigoBrand"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        {/* Method overview & warning */}
        <section className="rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8">
          <p className="text-sm leading-relaxed text-slateMuted sm:text-base">
            Ночная пульсоксиметрия — простой и доступный базовый метод обследования с использованием специализированного прибора для многочасовой записи с высокой точностью измерений и программного обеспечения для расшифровки результатов.
          </p>
          <div className="mt-4 rounded-xl border border-amberCta/40 bg-amberCta-soft p-4 text-sm font-bold text-slateDark">
            Важно: обычные бытовые напалечные пульсоксиметры для такого мониторинга не подходят.
          </div>
        </section>

        {/* Кому и когда нужно проводить диагностику */}
        {showInd && (
          <section className="space-y-4 rounded-card border border-gray-200 bg-softGray p-6 sm:p-8">
            <h2 className="border-l-4 border-amberCta pl-4 text-2xl font-extrabold text-indigoBrand">
              Кому и когда нужно проводить диагностику
            </h2>
            <p className="text-sm leading-relaxed text-slateMuted sm:text-base">
              Исследование рекомендуется проводить <b>от 1 до 4 раз в год</b> всем людям со СМА (или чаще по назначению врача):
            </p>
            <ul className="space-y-2.5 text-sm text-slateDark">
              {indList.map((i) => (
                <li key={i} className="flex items-start gap-2.5 rounded-xl bg-white px-4 py-3 shadow-sm">
                  <span className="font-bold text-amberCta">✓</span>
                  <span>{i}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm leading-relaxed text-slateMuted">
              Исследование проводится ночью во время сна, когда мышцы максимально расслаблены и именно в предутренние часы проявляются скрытые нарушения — даже если дневная сатурация остаётся в норме.
            </p>
          </section>
        )}

        {/* Как пройти в фонде & Как проводится */}
        {(showHow || showProc) && (
          <section className="grid gap-6 lg:grid-cols-12">
            {showHow && (
              <div className="flex flex-col justify-between rounded-card bg-indigoBrand p-6 text-white shadow-editorial sm:p-8 lg:col-span-6">
                <div className="space-y-4">
                  <h2 className="text-2xl font-extrabold">Как пройти диагностику в фонде</h2>
                  <p className="text-sm leading-relaxed text-white/90">
                    В фонде есть специализированные приборы, которые предоставляются семьям по запросу. При планировании поездки в Москву прибор можно забронировать заранее; для других регионов возможна доставка на дом (а также координация передачи с другими семьями в регионе).
                  </p>
                  <div className="space-y-2.5 rounded-2xl bg-white/10 p-4 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <a href="tel:+79916497922" className="tabular-nums text-sm font-extrabold text-amberCta underline">
                        📞 +7 991 649-79-22
                      </a>
                      <button type="button" onClick={() => copy('+7 991 649-79-22')} className="rounded-full bg-white/15 px-3 py-1 font-semibold">
                        {copied === '+7 991 649-79-22' ? 'Скопировано ✓' : 'Копировать'}
                      </button>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <a href="mailto:fh@f-sma.ru" className="text-sm font-bold text-white underline">
                        ✉ fh@f-sma.ru
                      </a>
                      <button type="button" onClick={() => copy('fh@f-sma.ru')} className="rounded-full bg-white/15 px-3 py-1 font-semibold">
                        {copied === 'fh@f-sma.ru' ? 'Скопировано ✓' : 'Копировать'}
                      </button>
                    </div>
                    <p className="text-white/80">Понедельник–пятница, с 10:00 до 19:00 (мск).</p>
                  </div>
                  <p className="text-xs text-white/90">
                    Просим предварительно{' '}
                    <Link href="/proekty/reestr-sma/" className="font-bold text-amberCta underline">
                      заполнить анкету реестра СМА
                    </Link>.
                  </p>
                </div>
              </div>
            )}

            {showProc && (
              <div className="space-y-4 rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8 lg:col-span-6">
                <h2 className="border-l-4 border-amberCta pl-4 text-2xl font-extrabold text-indigoBrand">
                  Как проводится диагностика
                </h2>
                <ol className="list-decimal space-y-3 pl-5 text-sm leading-relaxed text-slateDark">
                  <li>Наденьте датчик на палец пациента и аккуратно зафиксируйте его.</li>
                  <li>Включите прибор непосредственно перед сном и оставьте запись на всю ночь.</li>
                  <li>Минимальная длительность записи — <b>6 часов</b>, чтобы зафиксировать полную ночь, включая предутренние часы.</li>
                </ol>
              </div>
            )}
          </section>
        )}

        {/* После исследования & Где еще пройти */}
        {(showAfter || showAlt) && (
          <section className="grid gap-6 lg:grid-cols-2">
            {showAfter && (
              <div className="space-y-3 rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8">
                <h2 className="text-xl font-extrabold text-indigoBrand">Куда обращаться после проведения исследования</h2>
                <p className="text-sm leading-relaxed text-slateMuted">
                  После возврата прибора в фонд координатор направит вам документ с расшифровкой результатов. С ним необходимо обратиться к специалисту по респираторной поддержке (пульмонологу или реаниматологу) для оценки состояния, назначения дополнительных обследований и подбора респираторной поддержки.{' '}
                  <a
                    href="https://xn--80aatdbmp3bv.xn--p1ai/materials/kak-organizovat-respiratornuyu-podderzhku-doma/"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-indigoBrand underline"
                  >
                    Как организовать респираторную поддержку дома ↗
                  </a>
                </p>
              </div>
            )}

            {showAlt && (
              <div className="space-y-3 rounded-card border border-gray-200 bg-softGray p-6 sm:p-8">
                <h2 className="text-xl font-extrabold text-indigoBrand">Где еще можно пройти диагностику</h2>
                <p className="text-sm leading-relaxed text-slateMuted">
                  Вы также можете уточнить наличие услуги в региональных государственных и частных клиниках, отделениях паллиативной помощи, сомнологических центрах, клиниках сна, институтах сомнологии и пульмонологических отделениях.
                </p>
              </div>
            )}
          </section>
        )}
      </div>
    </SmaShell>
  );
}
