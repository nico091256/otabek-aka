'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LANGS, t } from '../lib/i18n';

export default function LayoutChrome({ lang, children }) {
  const pathname = usePathname();
  const isHome = pathname === `/${lang}` || pathname === `/${lang}/`;
  if (isHome) return children;

  const d = t[lang] || t.uz;
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line-subtle/80 bg-cream/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link href={`/${lang}`} className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emeraldBrand text-base font-bold text-white">EA</span>
            <span className="text-base font-bold tracking-tight text-ink-primary">Ezgu Amal</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href={`/${lang}/children`} className="hidden text-sm font-medium text-ink-secondary hover:text-emeraldBrand sm:inline">{d.navChildren}</Link>
            <Link href={`/${lang}/ask`} className="hidden text-sm font-medium text-ink-secondary hover:text-emeraldBrand sm:inline">{d.ask}</Link>
            <span className="inline-flex items-center gap-1 rounded-control border border-line-subtle bg-surface p-0.5">
              {LANGS.map((l) => (
                <Link key={l} href={`/${l}`} className={`rounded-lg px-2 py-1 text-xs font-bold ${l === lang ? 'bg-emeraldBrand text-white' : 'text-ink-secondary'}`}>
                  {l.toUpperCase()}
                </Link>
              ))}
            </span>
            <Link href={`/${lang}`} className="rounded-control bg-coral px-4 py-2 text-sm font-bold text-white hover:bg-coral-hover">{d.navDonate}</Link>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="border-t border-line-subtle bg-cream-sand/70 py-6 text-center text-xs text-ink-muted">
        © {new Date().getFullYear()} Ezgu Amal Fondi · <Link href="/admin" className="hover:underline">Admin</Link>
      </footer>
    </>
  );
}
