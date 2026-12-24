import Link from 'next/link';
import { t, catMeta } from '../lib/i18n';

export default function NewsList({ articles, lang }) {
  const d = t[lang];
  if (!articles.length) return null;
  return (
    <section id="articles" className="space-y-6">
      <div>
        <h2 className="section-title">{d.articles}</h2>
        <p className="mt-1 text-sm text-ink-secondary">{d.newsSub}</p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {articles.slice(0, 6).map((a) => {
          const m = catMeta(a.category);
          return (
            <Link key={a.id} href={`/${lang}/articles/${a.slug}`} style={{ color: 'inherit' }}
              className="group flex flex-col overflow-hidden rounded-card border border-line-subtle bg-surface shadow-editorial transition duration-300 hover:-translate-y-1 hover:shadow-editorial-hover">
              {a.image ? (
                <img src={a.image} alt={a.imageAlt || a.title} loading="lazy" className="h-44 w-full object-cover" />
              ) : (
                <div className="flex h-32 items-center justify-center bg-gradient-to-br from-emeraldBrand-soft to-coral-soft text-5xl">{m.icon}</div>
              )}
              <div className="flex flex-1 flex-col p-5">
                <span className="text-xs font-bold uppercase tracking-wide text-coral">{m[lang]}</span>
                <h3 className="mt-1 text-lg font-bold leading-snug text-ink-primary">{a.title}</h3>
                <p className="mt-2 line-clamp-3 text-sm text-ink-secondary">{a.summary}</p>
                <span className="mt-auto pt-4 text-sm font-semibold text-emeraldBrand group-hover:underline">{d.read} →</span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
