import Link from 'next/link';
import { notFound } from 'next/navigation';
import { t, SITE_URL } from '../../../../lib/i18n';
import { money, pct } from '../../../../lib/format';
import { getChild, getSettings } from '../../../../lib/api';
import DonateBox from '../../../../components/DonateBox';
import DocsViewer from '../../../../components/DocsViewer';

export async function generateMetadata({ params }) {
  const c = await getChild(params.slug, params.lang);
  if (!c) return {};
  return {
    title: `${c.name} — ${c.diagnosis}`,
    description: c.story.slice(0, 160),
    openGraph: { title: c.name, description: c.diagnosis, images: c.image ? [c.image] : undefined }
  };
}

export default async function ChildPage({ params }) {
  const { lang, slug } = params;
  const d = t[lang];
  const [c, settings] = await Promise.all([getChild(slug, lang), getSettings()]);
  if (!c) notFound();
  const p = pct(c.raised, c.goal);
  const done = c.status === 'funded';
  const url = encodeURIComponent(`${SITE_URL}/${lang}/children/${slug}`);

  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <Link href={`/${lang}/children`} className="text-sm font-semibold text-emeraldBrand hover:underline">{d.childBack}</Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          {c.image ? (
            <img src={c.image} alt={c.name} className="max-h-[480px] w-full rounded-card border border-line-subtle object-cover shadow-editorial" />
          ) : (
            <div className="flex h-72 w-full items-center justify-center rounded-card border border-line-subtle bg-gradient-to-br from-emeraldBrand-soft to-coral-soft font-editorial text-8xl font-bold text-emeraldBrand/60">
              {c.name.trim().charAt(0).toUpperCase()}
            </div>
          )}
          <div className="mt-6 flex flex-wrap gap-2">
            {c.urgent && !done && <span className="rounded-full bg-coral px-3 py-1 text-xs font-semibold text-white">⚡ {d.urgent}</span>}
            {done && <span className="rounded-full bg-emeraldBrand px-3 py-1 text-xs font-semibold text-white">✓ {d.funded}</span>}
            {c.demo && <span className="rounded-full bg-ink-primary px-3 py-1 text-xs font-semibold text-white">{d.demo}</span>}
          </div>
          <h1 className="mt-3 text-4xl font-bold text-ink-primary">{c.name}</h1>
          <p className="tabular-nums text-ink-secondary">{c.age} {d.yearsOld}{c.city ? ` · ${c.city}` : ''}</p>
          <p className="mt-3 text-lg font-bold text-coral">{c.diagnosis}</p>

          <h2 className="mt-8 text-2xl font-bold text-ink-primary">{d.story}</h2>
          <div className="mt-2 max-w-prose whitespace-pre-line text-lg leading-[1.8] text-ink-secondary">{c.story}</div>
          <DocsViewer docs={c.docs} lang={lang} />
        </div>

        <aside className="lg:col-span-2">
          <div className="sticky top-24 space-y-5">
            <div className="rounded-card border border-line-subtle bg-surface p-6 shadow-editorial">
              <div className="tabular-nums text-3xl font-bold text-ink-primary">{money(c.raised, lang)} <span className="text-base font-medium text-ink-secondary">{d.cur}</span></div>
              <div className="tabular-nums text-sm text-ink-muted">{d.ofGoal}: {money(c.goal, lang)} {d.cur}</div>
              <div className={`progress mt-4 ${done ? 'done' : ''}`}><i style={{ width: `${p}%` }} /></div>
              <div className="tabular-nums mt-2 flex justify-between text-sm font-semibold">
                <span className="text-emeraldBrand">{p}% {d.raised}</span>
                {!done && <span className="text-ink-secondary">{money(Math.max(0, c.goal - c.raised), lang)} {d.cur} {d.left}</span>}
              </div>
              {!done && <a href="#donate" className="donate-btn mt-5 w-full justify-center">💛 {d.help}</a>}
              <a target="_blank" rel="noreferrer" href={`https://t.me/share/url?url=${url}&text=${encodeURIComponent(c.name)}`} className="mt-3 block text-center text-sm font-semibold text-emeraldBrand hover:underline">✈️ {d.share} — Telegram</a>
            </div>
          </div>
        </aside>
      </div>

      {!done && (
        <div className="mx-auto mt-14 max-w-2xl">
          <DonateBox lang={lang} settings={settings} childName={c.name} />
        </div>
      )}
    </div>
  );
}
