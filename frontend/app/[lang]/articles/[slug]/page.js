import Link from 'next/link';
import { notFound } from 'next/navigation';
import { t, catMeta, SITE_URL } from '../../../../lib/i18n';
import { getArticle, getArticles } from '../../../../lib/api';

export async function generateMetadata({ params }) {
  const a = await getArticle(params.slug, params.lang);
  if (!a) return {};
  const url = `/${params.lang}/articles/${params.slug}`;
  return {
    title: a.title,
    description: a.summary,
    alternates: { canonical: url, languages: { uz: `/uz/articles/${params.slug}`, ru: `/ru/articles/${params.slug}` } },
    openGraph: { title: a.title, description: a.summary, type: 'article', url, modifiedTime: a.updated_at, locale: params.lang === 'ru' ? 'ru_RU' : 'uz_UZ' },
    twitter: { card: 'summary_large_image', title: a.title, description: a.summary }
  };
}

export default async function ArticlePage({ params }) {
  const { lang, slug } = params;
  const d = t[lang];
  const a = await getArticle(slug, lang);
  if (!a) notFound();
  const m = catMeta(a.category);
  const others = (await getArticles(lang)).filter((x) => x.slug !== slug).slice(0, 3);
  const date = new Date(a.updated_at).toLocaleDateString(lang === 'ru' ? 'ru-RU' : 'uz-UZ', { year: 'numeric', month: 'long', day: 'numeric' });
  const shareUrl = encodeURIComponent(`${SITE_URL}/${lang}/articles/${slug}`);

  const ld = {
    '@context': 'https://schema.org', '@type': 'Article', name: a.title, description: a.summary,
    dateModified: a.updated_at, inLanguage: lang,
    ...(a.reviewer ? { reviewedBy: { '@type': 'Person', name: a.reviewer } } : {})
  };

  return (
    <div className="container article-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Link href={`/${lang}`} className="back">{d.back}</Link>
      <div className="meta" style={{ marginTop: 14 }}>
        <span className={`badge b-${m.color}`}>{m.icon} {m[lang]}</span>
        <span className="read-time">⏱ {a.readMin} {d.minRead}</span>
      </div>
      <h1>{a.title}</h1>
      <p className="lead">{a.summary}</p>

      {a.image && (
        <div className="mb-6 overflow-hidden rounded-2xl border border-slate-200 shadow-sm dark:border-slate-700">
          <img src={a.image} alt={a.imageAlt || a.title} className="max-h-96 w-full object-cover" />
        </div>
      )}

      {Array.isArray(a.points) && a.points.length > 0 && (
        <div className="mb-6 rounded-2xl border border-teal-200 bg-teal-50/70 p-5 dark:border-teal-900/60 dark:bg-teal-950/40">
          <strong className="text-sm font-bold text-teal-900 dark:text-teal-200">
            {lang === 'ru' ? 'Коротко о главном' : 'Asosiy fikrlar (qisqacha)'}
          </strong>
          <ul className="mt-2.5 space-y-1.5 text-sm text-slate-800 dark:text-slate-200">
            {a.points.map((pt, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="font-bold text-teal-700 dark:text-teal-400">•</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="article-body leading-[1.75]">{a.body}</div>

      <div className="mt-6"><a target="_blank" rel="noreferrer" className="donate-btn sm" href={`https://t.me/share/url?url=${shareUrl}&text=${encodeURIComponent(a.title)}`}>✈️ {d.share} — Telegram</a></div>

      <h2>{d.related}</h2>
      <div className="grid">
        {others.map((o) => {
          const om = catMeta(o.category);
          return (
            <Link key={o.id} href={`/${lang}/articles/${o.slug}`} className="card article-card">
              <div className={`ico-circle c-${om.color}`}>{om.icon}</div>
              <h3>{o.title}</h3>
              <span className="read-time">⏱ {o.readMin} {d.minRead}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

