export const money = (n, lang = 'uz') => new Intl.NumberFormat(lang === 'ru' ? 'ru-RU' : 'uz-UZ').format(Number(n) || 0).replace(/\u00a0/g, ' ');
export const pct = (raised, goal) => (goal > 0 ? Math.min(100, Math.round((raised / goal) * 100)) : 0);
