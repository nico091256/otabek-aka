import { getArticles } from '../lib/api';
import { SITE_URL } from '../lib/i18n';

export default async function sitemap() {
  const arts = await getArticles('uz');
  const pages = ['', '/ask'];
  return ['uz', 'ru'].flatMap((l) => [
    ...pages.map((p) => ({ url: `${SITE_URL}/${l}${p}`, changeFrequency: 'weekly', priority: p ? 0.6 : 1 })),
    ...arts.map((a) => ({ url: `${SITE_URL}/${l}/articles/${a.slug}`, lastModified: a.updated_at, priority: 0.8 }))
  ]);
}


