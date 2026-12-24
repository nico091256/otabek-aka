'use client';
import { useState } from 'react';

const PRESET_AMOUNTS = [25000, 50000, 100000, 250000];

const COPY = {
  uz: {
    badge: '100% shaffof · To‘g‘ridan-to‘g‘ri klinika hisobiga',
    h1a: 'Har bir xayriya — ',
    h1Accent: 'bolaning sog‘lom',
    h1b: ' kelajagi',
    sub: 'Davolanishga muhtoj bolalarga bir necha soniyada yordam bering. Har bir o‘tkazma bo‘yicha tibbiy xulosa va moliyaviy hisobot ochiq taqdim etiladi.',
    once: 'Bir martalik',
    monthly: 'Har oylik yordam',
    cur: 'so‘m',
    customLabel: 'Boshqa summa kiriting (so‘m)',
    customPh: 'Masalan: 150 000',
    cta: (amt) => (amt ? `${amt} so‘m xayriya qilish` : 'Xayriya qilish'),
    minErr: 'Eng kam xayriya summasi 5 000 so‘m bo‘lishi kerak.',
    redirect: (amt, mode, gw) => `${amt} so‘m (${mode}) — ${gw} to‘lov oynasiga yo‘naltirilmoqda...`,
    noGw: (amt, gw) => `${amt} so‘m (${gw}) tanlandi. Onlayn to‘lov havolasi admin panelda hali ulanmagan — pastdagi karta rekvizitlaridan foydalanishingiz mumkin.`,
    mOnce: 'bir martalik',
    mMonthly: 'har oylik',
    imgAlt: 'Tabassum qilayotgan bola',
    lastTx: 'Oxirgi o‘tkazma',
    lastVal: '100 000 so‘m · 3 daqiqa oldin',
    clinicAcc: 'Klinika hisobi'
  },
  ru: {
    badge: '100% прозрачно · Напрямую на счёт клиники',
    h1a: 'Каждое пожертвование — ',
    h1Accent: 'здоровое будущее',
    h1b: ' ребёнка',
    sub: 'Помогите детям, нуждающимся в лечении, за несколько секунд. По каждому переводу открыто публикуются медзаключение и финансовый отчёт.',
    once: 'Разовая помощь',
    monthly: 'Ежемесячно',
    cur: 'сум',
    customLabel: 'Введите другую сумму (сум)',
    customPh: 'Например: 150 000',
    cta: (amt) => (amt ? `Пожертвовать ${amt} сум` : 'Пожертвовать'),
    minErr: 'Минимальная сумма пожертвования — 5 000 сум.',
    redirect: (amt, mode, gw) => `${amt} сум (${mode}) — перенаправление в окно оплаты ${gw}...`,
    noGw: (amt, gw) => `Выбрано ${amt} сум (${gw}). Ссылка онлайн-оплаты ещё не подключена в админ-панели — воспользуйтесь реквизитами карты ниже.`,
    mOnce: 'разовый платёж',
    mMonthly: 'ежемесячно',
    imgAlt: 'Улыбающийся ребёнок',
    lastTx: 'Последний перевод',
    lastVal: '100 000 сум · 3 минуты назад',
    clinicAcc: 'Счёт клиники'
  }
};

function formatUzs(amount, lang) {
  return new Intl.NumberFormat(lang === 'ru' ? 'ru-RU' : 'uz-UZ').format(amount).replace(/\u00a0/g, ' ');
}

export default function HeroDonationSection({ lang = 'uz', settings = {} }) {
  const copy = COPY[lang] || COPY.uz;
  const [frequency, setFrequency] = useState('once');
  const [selectedAmount, setSelectedAmount] = useState(100000);
  const [customInput, setCustomInput] = useState('');
  const [provider, setProvider] = useState('payme');
  const [statusMessage, setStatusMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const activeAmount = selectedAmount !== null ? selectedAmount : Number(customInput.replace(/\D/g, '')) || 0;
  const heroImg = settings.headerImage || 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=80';

  const handlePresetSelect = (amount) => {
    setSelectedAmount(amount);
    setCustomInput('');
    setStatusMessage(null);
  };

  const handleCustomChange = (e) => {
    const digitsOnly = e.target.value.replace(/\D/g, '');
    setSelectedAmount(null);
    setCustomInput(digitsOnly ? formatUzs(Number(digitsOnly), lang) : '');
    setStatusMessage(null);
  };

  const handleDonate = async (e) => {
    e.preventDefault();
    if (activeAmount < 5000) {
      setStatusMessage(copy.minErr);
      return;
    }
    const modeLabel = frequency === 'monthly' ? copy.mMonthly : copy.mOnce;
    const gatewayLabel = provider === 'payme' ? 'Payme' : 'Click';
    setLoading(true);
    try {
      const r = await fetch('/api/donations/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: activeAmount, frequency, provider })
      });
      const data = await r.json();
      if (!r.ok) {
        setStatusMessage(data.error || copy.minErr);
        return;
      }
      if (data.url) {
        setStatusMessage(copy.redirect(formatUzs(activeAmount, lang), modeLabel, gatewayLabel));
        window.open(data.url, '_blank', 'noopener,noreferrer');
      } else {
        setStatusMessage(copy.noGw(formatUzs(activeAmount, lang), gatewayLabel));
      }
    } catch {
      setStatusMessage(copy.redirect(formatUzs(activeAmount, lang), modeLabel, gatewayLabel));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-cream py-12 text-ink-primary md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Chap ustun: Sarlavha + Tezkor xayriya vidjeti */}
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-emeraldBrand-soft px-3.5 py-1.5 text-xs font-semibold text-emeraldBrand">
              <span className="h-2 w-2 rounded-full bg-emeraldBrand" />
              {copy.badge}
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl font-bold tracking-tight text-ink-primary sm:text-5xl sm:leading-[1.12]">
                {copy.h1a}
                <span className="text-emeraldBrand">{copy.h1Accent}</span>
                {copy.h1b}
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                {copy.sub}
              </p>
            </div>

            {/* Tezkor xayriya kartochkasi */}
            <form
              onSubmit={handleDonate}
              className="space-y-5 rounded-card border border-line-subtle bg-surface p-5 shadow-editorial sm:p-6"
            >
              {/* Bir martalik / Har oylik */}
              <div className="grid grid-cols-2 gap-1.5 rounded-control bg-cream-sand p-1">
                <button
                  type="button"
                  onClick={() => setFrequency('once')}
                  className={`rounded-[10px] py-2 text-sm font-semibold transition ${
                    frequency === 'once'
                      ? 'bg-surface text-ink-primary shadow-sm'
                      : 'text-ink-secondary hover:text-ink-primary'
                  }`}
                >
                  {copy.once}
                </button>
                <button
                  type="button"
                  onClick={() => setFrequency('monthly')}
                  className={`rounded-[10px] py-2 text-sm font-semibold transition ${
                    frequency === 'monthly'
                      ? 'bg-surface text-ink-primary shadow-sm'
                      : 'text-ink-secondary hover:text-ink-primary'
                  }`}
                >
                  {copy.monthly}
                </button>
              </div>

              {/* Tayyor summalar */}
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {PRESET_AMOUNTS.map((amount) => {
                  const isActive = selectedAmount === amount;
                  return (
                    <button
                      key={amount}
                      type="button"
                      onClick={() => handlePresetSelect(amount)}
                      className={`tabular-nums rounded-control border px-3 py-3 text-sm font-semibold transition ${
                        isActive
                          ? 'border-emeraldBrand bg-emeraldBrand-soft text-emeraldBrand'
                          : 'border-line-subtle bg-surface-subtle text-ink-primary hover:border-emeraldBrand/50'
                      }`}
                    >
                      {formatUzs(amount, lang)} <span className="text-xs font-normal">{copy.cur}</span>
                    </button>
                  );
                })}
              </div>

              {/* Ixtiyoriy summa kiritish */}
              <div>
                <label
                  htmlFor="custom-donation"
                  className="mb-1.5 block text-xs font-medium text-ink-secondary"
                >
                  {copy.customLabel}
                </label>
                <input
                  id="custom-donation"
                  type="text"
                  inputMode="numeric"
                  value={customInput}
                  onChange={handleCustomChange}
                  placeholder={copy.customPh}
                  className="tabular-nums m-0 w-full rounded-control border border-line-subtle bg-cream px-4 py-3 text-base font-semibold text-ink-primary placeholder:font-normal placeholder:text-ink-muted focus:border-emeraldBrand focus:bg-surface focus:outline-none"
                />
              </div>

              {/* Click / Payme tanlash */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setProvider('click')}
                  className={`flex items-center justify-center gap-2 rounded-control border px-4 py-3 text-sm font-bold transition ${
                    provider === 'click'
                      ? 'border-coral bg-coral-soft text-ink-primary'
                      : 'border-line-subtle bg-surface text-ink-secondary hover:border-line-subtle/80'
                  }`}
                >
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#00AEEF]" />
                  Click
                </button>
                <button
                  type="button"
                  onClick={() => setProvider('payme')}
                  className={`flex items-center justify-center gap-2 rounded-control border px-4 py-3 text-sm font-bold transition ${
                    provider === 'payme'
                      ? 'border-coral bg-coral-soft text-ink-primary'
                      : 'border-line-subtle bg-surface text-ink-secondary hover:border-line-subtle/80'
                  }`}
                >
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#00CCCC]" />
                  Payme
                </button>
              </div>

              {/* Asosiy CTA tugma */}
              <button
                type="submit"
                disabled={loading}
                className="tabular-nums w-full rounded-control bg-coral px-6 py-3.5 text-base font-bold text-white shadow-floating transition hover:bg-coral-hover active:scale-[0.99] disabled:opacity-70"
              >
                {copy.cta(activeAmount > 0 ? formatUzs(activeAmount, lang) : '')}
              </button>

              {statusMessage && (
                <p className="rounded-xl bg-cream-sand px-3.5 py-2.5 text-xs font-medium text-emeraldBrand">
                  {statusMessage}
                </p>
              )}
            </form>
          </div>

          {/* O'ng ustun: Vizual hikoya + Jonli shaffoflik badji */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-card border border-line-subtle bg-surface shadow-editorial">
              <img
                src={heroImg}
                alt={copy.imgAlt}
                className="h-[420px] w-full object-cover sm:h-[480px]"
              />
              {/* Pastki shaffoflik kartochkasi */}
              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/70 bg-surface/95 p-4 shadow-floating backdrop-blur-md">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-emeraldBrand">
                      {copy.lastTx}
                    </p>
                    <p className="tabular-nums mt-0.5 text-sm font-bold text-ink-primary">
                      {copy.lastVal}
                    </p>
                  </div>
                  <span className="rounded-full bg-cream-sand px-3 py-1 text-xs font-semibold text-ink-secondary">
                    {copy.clinicAcc}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
