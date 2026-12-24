const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const db = require('./db');
const seed = require('./seed');

const PORT = process.env.PORT || 5000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
const SECRET = process.env.SECRET || 'change-me-secret';
const UPLOAD_DIR = path.join(__dirname, 'uploads');
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const DEFAULT_SETTINGS = {
  headerImage: '',
  headerAlt_uz: 'Ezgu Amal fondi banneri',
  headerAlt_ru: 'Баннер фонда Эзгу амал',
  card: '0000 0000 0000 0000', cardOwner: 'Ezgu Amal xayriya fondi', bank: '',
  paymeUrl: '', clickUrl: '', uzumUrl: '', phone: '+998 00 000 00 00', telegram: '', instagram: '', address: 'Toshkent, O‘zbekiston',
  helpedCount: '0', spentTotal: '0'
};
if (!db.settings.get().card) db.settings.set({ ...DEFAULT_SETTINGS, ...db.settings.get(), headerImage: '' });

// yangi seed maqolalar qo'shiladi; mavjudlarida rasm/nuqtalar bo'sh bo'lsa to'ldiriladi
seed.forEach((a) => {
  const existing = db.articles.find((x) => x.slug === a.slug);
  if (!existing) {
    db.articles.insert({ ...a, reviewer: '', reviewer_title: '', updated_at: new Date().toISOString() });
  } else {
    const patch = {};
    if (!existing.image) patch.image = a.image;
    if (!existing.imageAlt_uz) patch.imageAlt_uz = a.imageAlt_uz;
    if (!existing.imageAlt_ru) patch.imageAlt_ru = a.imageAlt_ru;
    if (!existing.points_uz || !existing.points_uz.length) patch.points_uz = a.points_uz;
    if (!existing.points_ru || !existing.points_ru.length) patch.points_ru = a.points_ru;
    if (Object.keys(patch).length) db.articles.update(existing.id, patch);
  }
});

// --- auth (HMAC token, 12 soat) ---
const sign = (p) => crypto.createHmac('sha256', SECRET).update(p).digest('hex');
const makeToken = () => { const exp = Date.now() + 12 * 3600e3; return `${exp}.${sign(String(exp))}`; };
const auth = (req, res, next) => {
  const t = (req.headers.authorization || '').replace('Bearer ', '');
  const [exp, sig] = t.split('.');
  if (!exp || !sig || Number(exp) < Date.now() || sig !== sign(exp)) return res.status(401).json({ error: 'Unauthorized' });
  next();
};

const app = express();
app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use('/uploads', express.static(UPLOAD_DIR));

const L = (lang) => (lang === 'ru' ? 'ru' : 'uz');
const view = (a, lang) => {
  const body = a[`body_${lang}`] || '';
  const points = Array.isArray(a[`points_${lang}`]) ? a[`points_${lang}`] : [];
  return {
    id: a.id, slug: a.slug, category: a.category, created_at: a.created_at,
    updated_at: a.updated_at || a.created_at,
    reviewer: a.reviewer || '', reviewer_title: a.reviewer_title || '',
    image: a.image || '', imageAlt: a[`imageAlt_${lang}`] || a[`title_${lang}`] || '',
    points,
    readMin: Math.max(1, Math.ceil(body.split(/\s+/).length / 150)),
    title: a[`title_${lang}`], summary: a[`summary_${lang}`], body
  };
};

app.get('/api/articles', (req, res) => {
  const lang = L(req.query.lang);
  const rows = db.articles.all();
  res.json(req.query.raw ? rows : rows.map((a) => view(a, lang)));
});

app.get('/api/articles/:slug', (req, res) => {
  const a = db.articles.find((x) => x.slug === req.params.slug);
  if (!a) return res.status(404).json({ error: 'Not found' });
  res.json(view(a, L(req.query.lang)));
});

const STR_FIELDS = ['reviewer', 'reviewer_title', 'image', 'imageAlt_uz', 'imageAlt_ru', 'slug', 'category', 'title_uz', 'title_ru', 'summary_uz', 'summary_ru', 'body_uz', 'body_ru'];
const toPoints = (v) => (Array.isArray(v) ? v : String(v || '').split('\n')).map((s) => String(s).trim()).filter(Boolean);
const pick = (b) => ({
  ...Object.fromEntries(STR_FIELDS.map((f) => [f, String(b[f] ?? '')])),
  points_uz: toPoints(b.points_uz),
  points_ru: toPoints(b.points_ru)
});

const FUND_KEYS = ['card', 'cardOwner', 'bank', 'paymeUrl', 'clickUrl', 'uzumUrl', 'phone', 'telegram', 'instagram', 'address', 'helpedCount', 'spentTotal'];
app.get('/api/settings', (_req, res) => res.json({ ...DEFAULT_SETTINGS, ...db.settings.get() }));
app.put('/api/settings', auth, (req, res) => {
  const patch = {
    ...Object.fromEntries(FUND_KEYS.map((k) => [k, String(req.body[k] ?? '').slice(0, 300)])),
    headerImage: String(req.body.headerImage || ''),
    headerAlt_uz: String(req.body.headerAlt_uz || DEFAULT_SETTINGS.headerAlt_uz),
    headerAlt_ru: String(req.body.headerAlt_ru || DEFAULT_SETTINGS.headerAlt_ru)
  };
  res.json(db.settings.set(patch));
});

app.post('/api/upload', auth, (req, res) => {
  const dataUrl = String(req.body.dataUrl || '');
  const m = dataUrl.match(/^data:image\/(png|jpeg|jpg|webp|gif);base64,(.+)$/i);
  if (!m) return res.status(400).json({ error: 'Noto‘g‘ri rasm formati (PNG/JPG/WEBP)' });
  const ext = m[1].toLowerCase() === 'jpeg' ? 'jpg' : m[1].toLowerCase();
  const name = `${Date.now()}-${crypto.randomBytes(4).toString('hex')}.${ext}`;
  fs.writeFileSync(path.join(UPLOAD_DIR, name), Buffer.from(m[2], 'base64'));
  res.json({ url: `/uploads/${name}` });
});

app.post('/api/admin/login', (req, res) => {
  if (req.body.password !== ADMIN_PASSWORD) return res.status(401).json({ error: 'Wrong password' });
  res.json({ token: makeToken() });
});

app.post('/api/articles', auth, (req, res) => {
  const a = pick(req.body);
  if (!a.slug || !a.title_uz) return res.status(400).json({ error: 'slug va title_uz kerak' });
  if (db.articles.find((x) => x.slug === a.slug)) return res.status(400).json({ error: 'Bu slug band' });
  res.json({ id: db.articles.insert({ ...a, updated_at: new Date().toISOString() }).id });
});

app.put('/api/articles/:id', auth, (req, res) => {
  const a = pick(req.body);
  if (db.articles.find((x) => x.slug === a.slug && x.id !== Number(req.params.id))) return res.status(400).json({ error: 'Bu slug band' });
  db.articles.update(req.params.id, { ...a, updated_at: new Date().toISOString() });
  res.json({ ok: true });
});

app.delete('/api/articles/:id', auth, (req, res) => {
  db.articles.remove(req.params.id);
  res.json({ ok: true });
});

// --- bolalar (kartochkalar) ---
const CH_STR = ['slug', 'name', 'city', 'image', 'diagnosis_uz', 'diagnosis_ru', 'story_uz', 'story_ru', 'status'];
const num = (v) => Math.max(0, Math.round(Number(v) || 0));
const pickChild = (b) => ({
  ...Object.fromEntries(CH_STR.map((f) => [f, String(b[f] ?? '')])),
  age: num(b.age), goal: num(b.goal), raised: num(b.raised),
  urgent: !!b.urgent, demo: !!b.demo,
  docs: (Array.isArray(b.docs) ? b.docs : String(b.docs || '').split('\n')).map((s) => String(s).trim()).filter(Boolean)
});
const childView = (c, lang) => ({
  id: c.id, slug: c.slug, name: c.name, age: c.age, city: c.city, image: c.image || '',
  goal: c.goal, raised: c.raised, urgent: !!c.urgent, demo: !!c.demo, docs: Array.isArray(c.docs) ? c.docs : [],
  status: c.raised >= c.goal && c.goal > 0 ? 'funded' : (c.status || 'active'),
  diagnosis: c[`diagnosis_${lang}`] || c.diagnosis_uz, story: c[`story_${lang}`] || c.story_uz,
  created_at: c.created_at
});
if (!db.children.all().length) {
  [
    { slug: 'namuna-bola-1', name: 'Namuna Bola 1', age: 5, city: 'Toshkent', goal: 60000000, raised: 38000000, urgent: true, demo: true,
      diagnosis_uz: 'Yurak nuqsoni — operatsiya kerak', diagnosis_ru: 'Порок сердца — нужна операция',
      story_uz: 'Bu namunaviy (demo) kartochka. Admin paneldan o‘chirib, haqiqiy bolalarni qo‘shing.', story_ru: 'Это демо-карточка. Удалите её в админ-панели и добавьте реальных детей.' },
    { slug: 'namuna-bola-2', name: 'Namuna Bola 2', age: 8, city: 'Samarqand', goal: 45000000, raised: 12000000, urgent: false, demo: true,
      diagnosis_uz: 'Reabilitatsiya kursi', diagnosis_ru: 'Курс реабилитации',
      story_uz: 'Bu namunaviy (demo) kartochka.', story_ru: 'Это демо-карточка.' },
    { slug: 'namuna-bola-3', name: 'Namuna Bola 3', age: 3, city: 'Buxoro', goal: 30000000, raised: 30000000, urgent: false, demo: true,
      diagnosis_uz: 'Dori-darmon bilan davolash', diagnosis_ru: 'Лекарственное лечение',
      story_uz: 'Bu namunaviy (demo) kartochka — maqsad bajarilgan.', story_ru: 'Это демо-карточка — цель достигнута.' }
  ].forEach((c) => db.children.insert({ image: '', status: 'active', ...c }));
}
app.get('/api/children', (req, res) => {
  const lang = L(req.query.lang);
  const rows = db.children.all();
  res.json(req.query.raw ? rows : [...rows].reverse().map((c) => childView(c, lang)));
});
app.get('/api/children/:slug', (req, res) => {
  const c = db.children.find((x) => x.slug === req.params.slug);
  if (!c) return res.status(404).json({ error: 'Not found' });
  res.json(childView(c, L(req.query.lang)));
});
app.post('/api/children', auth, (req, res) => {
  const c = pickChild(req.body);
  if (!c.slug || !c.name) return res.status(400).json({ error: 'slug va ism kerak' });
  if (db.children.find((x) => x.slug === c.slug)) return res.status(400).json({ error: 'Bu slug band' });
  res.json({ id: db.children.insert(c).id });
});
app.put('/api/children/:id', auth, (req, res) => {
  const c = pickChild(req.body);
  if (db.children.find((x) => x.slug === c.slug && x.id !== Number(req.params.id))) return res.status(400).json({ error: 'Bu slug band' });
  db.children.update(req.params.id, c);
  res.json({ ok: true });
});
app.delete('/api/children/:id', auth, (req, res) => {
  db.children.remove(req.params.id);
  res.json({ ok: true });
});
// --- savollar ---
app.post('/api/questions', (req, res) => {
  const message = String(req.body.message || '').trim().slice(0, 2000);
  if (message.length < 5) return res.status(400).json({ error: 'Message too short' });
  db.questions.insert({ name: String(req.body.name || '').slice(0, 100), contact: String(req.body.contact || '').slice(0, 100), message });
  res.json({ ok: true });
});
app.get('/api/questions', auth, (_req, res) => res.json([...db.questions.all()].reverse()));
app.delete('/api/questions/:id', auth, (req, res) => {
  db.questions.remove(req.params.id);
  res.json({ ok: true });
});

// --- xavf testi: eng kuchli omillardan boshlab, to'g'ridan-to'g'ri savollar + og'irlik (weight) ---
const QUESTIONS = [
  {
    id: 'chronic', weight: 3, riskWhen: true,
    uz: 'Surunkali kasalligingiz (astma, diabet, yurak kasalliklari) bormi?',
    ru: 'Есть ли у вас хронические заболевания (астма, диабет, болезни сердца)?'
  },
  {
    id: 'sick', weight: 3, riskWhen: true,
    uz: 'So‘nggi kunlarda gripp yoki shamollagan odam bilan yaqin aloqada bo‘ldingizmi?',
    ru: 'Был ли у вас тесный контакт с заболевшим гриппом или ОРВИ в последние дни?'
  },
  {
    id: 'vaccine', weight: 2, riskWhen: false,
    uz: 'Joriy mavsumda grippga qarshi emlanganmisiz?',
    ru: 'Сделали ли вы прививку от гриппа в этом сезоне?'
  },
  {
    id: 'crowd', weight: 2, riskWhen: true,
    uz: 'Gavjum joylarda (transport, bozor, maktab/ishxona) tez-tez bo‘lasizmi?',
    ru: 'Часто ли вы бываете в людных местах (транспорт, рынок, учёба/работа)?'
  },
  {
    id: 'hands', weight: 2, riskWhen: false,
    uz: 'Ko‘chadan qaytgach qo‘lingizni sovun yoki antiseptik bilan yuvib turasizmi?',
    ru: 'Моете ли вы руки с мылом или антисептиком после возвращения с улицы?'
  },
  {
    id: 'air', weight: 1, riskWhen: false,
    uz: 'Xonani kuniga kamida 2–3 marta shamollatib turasizmi?',
    ru: 'Проветриваете ли вы помещение хотя бы 2–3 раза в день?'
  },
  {
    id: 'sleep', weight: 1, riskWhen: false,
    uz: 'Kuniga o‘rtacha 7–8 soat to‘liq uxlaysizmi?',
    ru: 'Спите ли вы в среднем 7–8 часов в сутки?'
  }
];
app.get('/api/risk-test', (req, res) => {
  const lang = L(req.query.lang);
  res.json(QUESTIONS.map((q) => ({ id: q.id, text: q[lang], weight: q.weight, riskWhen: q.riskWhen })));
});
app.post('/api/risk-test', (req, res) => {
  const answers = req.body.answers || {};
  const total = QUESTIONS.reduce((s, q) => s + q.weight, 0);
  const score = QUESTIONS.reduce((s, q) => s + (answers[q.id] === q.riskWhen ? q.weight : 0), 0);
  const level = score <= 4 ? 'low' : score <= 8 ? 'medium' : 'high';
  res.json({ score, total, level });
});


app.post('/api/donations/create', (req, res) => {
  const amount = Math.round(Number(req.body.amount) || 0);
  const frequency = req.body.frequency === 'monthly' ? 'monthly' : 'once';
  const provider = req.body.provider === 'click' ? 'click' : 'payme';
  if (amount < 5000) return res.status(400).json({ error: 'Eng kam xayriya summasi 5 000 so‘m bo‘lishi kerak.' });
  const s = { ...DEFAULT_SETTINGS, ...db.settings.get() };
  const rawUrl = provider === 'payme' ? s.paymeUrl : s.clickUrl;
  const url = rawUrl ? String(rawUrl).replace('{amount}', String(amount)) : null;
  res.json({ ok: true, amount, frequency, provider, url });
});
app.listen(PORT, () => console.log(`API: http://localhost:${PORT}`));

