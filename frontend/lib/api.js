export const API = process.env.API_URL || 'http://localhost:5000';

export async function getArticles(lang) {
  try {
    const r = await fetch(`${API}/api/articles?lang=${lang}`, { cache: 'no-store' });
    return r.ok ? await r.json() : [];
  } catch { return []; }
}

export async function getArticle(slug, lang) {
  try {
    const r = await fetch(`${API}/api/articles/${slug}?lang=${lang}`, { cache: 'no-store' });
    return r.ok ? await r.json() : null;
  } catch { return null; }
}

export async function getSettings() {
  try {
    const r = await fetch(`${API}/api/settings`, { cache: 'no-store' });
    return r.ok ? await r.json() : {};
  } catch { return {}; }
}

export async function getChildren(lang) {
  try {
    const r = await fetch(`${API}/api/children?lang=${lang}`, { cache: 'no-store' });
    return r.ok ? await r.json() : [];
  } catch { return []; }
}

export async function getChild(slug, lang) {
  try {
    const r = await fetch(`${API}/api/children/${slug}?lang=${lang}`, { cache: 'no-store' });
    return r.ok ? await r.json() : null;
  } catch { return null; }
}
