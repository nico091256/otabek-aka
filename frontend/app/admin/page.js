'use client';
import { useEffect, useState } from 'react';

const FUND = [['card','Karta raqami'],['cardOwner','Qabul qiluvchi'],['bank','Bank rekvizitlari (ixtiyoriy)'],['paymeUrl','Payme havolasi (summa uchun {amount} yozing)'],['clickUrl','Click havolasi (summa uchun {amount} yozing)'],['uzumUrl','Uzum havolasi'],['phone','Telefon'],['telegram','Telegram havolasi'],['instagram','Instagram havolasi'],['address','Manzil'],['helpedCount','Davolangan bolalar soni'],['spentTotal','Davolanishga sarflangan summa (so‘m)']];
const emptyChild = { slug: '', name: '', age: 0, city: '', image: '', goal: 0, raised: 0, urgent: false, demo: false, status: 'active', diagnosis_uz: '', diagnosis_ru: '', story_uz: '', story_ru: '', docs: '' };

const empty = {
  slug: '',
  category: 'yangilik',
  reviewer: '',
  reviewer_title: '',
  image: '',
  imageAlt_uz: '',
  imageAlt_ru: '',
  points_uz: '',
  points_ru: '',
  title_uz: '',
  title_ru: '',
  summary_uz: '',
  summary_ru: '',
  body_uz: '',
  body_ru: ''
};

export default function Admin() {
  const [token, setToken] = useState('');
  const [pw, setPw] = useState('');
  const [articles, setArticles] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [msg, setMsg] = useState('');
  const [banner, setBanner] = useState({ headerImage: '', headerAlt_uz: '', headerAlt_ru: '' });
  const [bannerMsg, setBannerMsg] = useState('');
  const [kids, setKids] = useState([]);
  const [kid, setKid] = useState(emptyChild);
  const [kidId, setKidId] = useState(null);
  const [kidMsg, setKidMsg] = useState('');

  const call = (url, method = 'GET', body) =>
    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: body ? JSON.stringify(body) : undefined
    });

  const load = async () => {
    const [a, s] = await Promise.all([
      fetch('/api/articles?raw=1').then((r) => r.json()),
      fetch('/api/settings').then((r) => r.json())
    ]);
    setArticles(a);
    setKids(await fetch('/api/children?raw=1').then((r) => r.json()));
    setBanner({
      ...Object.fromEntries(FUND.map(([k]) => [k, s[k] || ''])),
      headerImage: s.headerImage || '',
      headerAlt_uz: s.headerAlt_uz || '',
      headerAlt_ru: s.headerAlt_ru || ''
    });
    const q = await call('/api/questions');
    if (q.status === 401) {
      logout();
      return;
    }
    setQuestions(await q.json());
  };

  useEffect(() => {
    setToken(localStorage.getItem('admin_token') || '');
  }, []);
  useEffect(() => {
    if (token) load();
  }, [token]);

  const logout = () => {
    localStorage.removeItem('admin_token');
    setToken('');
  };

  const login = async (e) => {
    e.preventDefault();
    const r = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: pw })
    });
    if (!r.ok) return setMsg('Parol noto‘g‘ri');
    const { token: tk } = await r.json();
    localStorage.setItem('admin_token', tk);
    setToken(tk);
    setMsg('');
  };

  const uploadFile = (file, onDone) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result !== 'string') return;
      const r = await call('/api/upload', 'POST', { dataUrl: reader.result });
      if (r.ok) {
        const { url } = await r.json();
        onDone(url);
      } else {
        alert('Rasm yuklashda xatolik (PNG/JPG/WEBP, max 5MB)');
      }
    };
    reader.readAsDataURL(file);
  };

  const saveBanner = async (e) => {
    e.preventDefault();
    const r = await call('/api/settings', 'PUT', banner);
    setBannerMsg(r.ok ? 'Banner saqlandi!' : 'Xatolik yuz berdi');
  };

  const saveKid = async (e) => {
    e.preventDefault();
    const r = await call(kidId ? `/api/children/${kidId}` : '/api/children', kidId ? 'PUT' : 'POST', kid);
    if (!r.ok) return setKidMsg((await r.json()).error);
    setKid(emptyChild); setKidId(null); setKidMsg('Saqlandi!'); load();
  };

  const save = async (e) => {
    e.preventDefault();
    const r = await call(editId ? `/api/articles/${editId}` : '/api/articles', editId ? 'PUT' : 'POST', form);
    if (!r.ok) return setMsg((await r.json()).error);
    setForm(empty);
    setEditId(null);
    setMsg('Saqlandi!');
    load();
  };

  const del = async (url) => {
    if (confirm('O‘chirilsinmi?')) {
      await call(url, 'DELETE');
      load();
    }
  };

  if (!token) {
    return (
      <div className="mx-auto max-w-sm px-5 py-16">
        <h1 className="mb-4 text-2xl font-bold">Admin panel</h1>
        <form onSubmit={login} className="card">
          <label>Parol</label>
          <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} />
          <button className="btn primary w-full">Kirish</button>
        </form>
        <p className="mt-2 text-sm text-red-600">{msg}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-5 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold">Admin panel</h1>
        <div className="flex gap-2">
          <a href="/uz" className="btn">Saytga qaytish</a>
          <button className="btn danger" onClick={logout}>Chiqish</button>
        </div>
      </div>

      {/* 1. Header / Banner rasmi */}
      <section className="card">
        <h2 className="mb-3 text-lg font-bold">1. Header (Hero) rasmini boshqarish</h2>
        <form onSubmit={saveBanner} className="grid gap-4 md:grid-cols-12">
          <div className="space-y-2 md:col-span-7">
            <label>Fayldan yuklash (PNG / JPG / WEBP)</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => uploadFile(e.target.files?.[0], (url) => setBanner({ ...banner, headerImage: url }))}
            />
            <label>Yoki rasm URL manzili</label>
            <input
              value={banner.headerImage}
              onChange={(e) => setBanner({ ...banner, headerImage: e.target.value })}
              placeholder="https://... yoki /uploads/..."
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label>Alt matn (UZ)</label>
                <input value={banner.headerAlt_uz} onChange={(e) => setBanner({ ...banner, headerAlt_uz: e.target.value })} />
              </div>
              <div>
                <label>Alt текст (RU)</label>
                <input value={banner.headerAlt_ru} onChange={(e) => setBanner({ ...banner, headerAlt_ru: e.target.value })} />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="btn primary" type="submit">Bannerni saqlash</button>
              <span className="text-sm font-semibold text-emerald-700">{bannerMsg}</span>
            </div>
          </div>
          <div className="md:col-span-5">
            <label>Hozirgi ko‘rinish (Preview)</label>
            {banner.headerImage ? (
              <img src={banner.headerImage} alt={banner.headerAlt_uz || 'Banner'} className="h-48 w-full rounded-xl border object-cover" />
            ) : (
              <div className="flex h-48 items-center justify-center rounded-xl border text-sm text-slate-400">Rasm tanlanmagan</div>
            )}
          </div>
        </form>
      </section>

      {/* Fond rekvizitlari va aloqa */}
      <section className="card">
        <h2 className="mb-3 text-lg font-bold">Fond rekvizitlari, aloqa va statistika</h2>
        <form onSubmit={saveBanner} className="grid gap-3 sm:grid-cols-2">
          {FUND.map(([k, label]) => (
            <div key={k}><label>{label}</label><input value={banner[k] || ''} onChange={(e) => setBanner({ ...banner, [k]: e.target.value })} /></div>
          ))}
          <div className="sm:col-span-2 flex items-center gap-3">
            <button className="btn primary" type="submit">Saqlash</button>
            <span className="text-sm font-semibold text-emerald-700">{bannerMsg}</span>
          </div>
        </form>
      </section>

      {/* Bolalar kartochkalari */}
      <section className="card">
        <h2 className="mb-3 text-lg font-bold">{kidId ? 'Bola kartochkasini tahrirlash' : 'Yangi bola kartochkasi'}</h2>
        <form onSubmit={saveKid} className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-3">
            <div><label>Slug (URL, lotin harflarda)</label><input value={kid.slug} onChange={(e) => setKid({ ...kid, slug: e.target.value })} required /></div>
            <div><label>Ismi</label><input value={kid.name} onChange={(e) => setKid({ ...kid, name: e.target.value })} required /></div>
            <div><label>Yoshi</label><input type="number" value={kid.age} onChange={(e) => setKid({ ...kid, age: e.target.value })} /></div>
            <div><label>Shahar</label><input value={kid.city} onChange={(e) => setKid({ ...kid, city: e.target.value })} /></div>
            <div><label>Kerakli summa (so‘m)</label><input type="number" value={kid.goal} onChange={(e) => setKid({ ...kid, goal: e.target.value })} /></div>
            <div><label>Yig‘ilgan summa (so‘m)</label><input type="number" value={kid.raised} onChange={(e) => setKid({ ...kid, raised: e.target.value })} /></div>
          </div>
          <div className="grid gap-3 md:grid-cols-12">
            <div className="md:col-span-8">
              <label>Rasm (fayl) — faqat ota-ona roziligi bilan</label>
              <input type="file" accept="image/*" onChange={(e) => uploadFile(e.target.files?.[0], (url) => setKid({ ...kid, image: url }))} />
              <label>Yoki rasm URL</label>
              <input value={kid.image} onChange={(e) => setKid({ ...kid, image: e.target.value })} />
            </div>
            <div className="md:col-span-4">
              {kid.image ? <img src={kid.image} alt="" className="h-36 w-full rounded-xl border object-cover" /> : <div className="flex h-36 items-center justify-center rounded-xl border text-sm text-slate-400">Rasm yo‘q</div>}
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div><label>Tashxis / kerakli yordam (UZ)</label><input value={kid.diagnosis_uz} onChange={(e) => setKid({ ...kid, diagnosis_uz: e.target.value })} /></div>
            <div><label>Диагноз / нужная помощь (RU)</label><input value={kid.diagnosis_ru} onChange={(e) => setKid({ ...kid, diagnosis_ru: e.target.value })} /></div>
            <div><label>Hikoya (UZ)</label><textarea rows={5} value={kid.story_uz} onChange={(e) => setKid({ ...kid, story_uz: e.target.value })} /></div>
            <div><label>История (RU)</label><textarea rows={5} value={kid.story_ru} onChange={(e) => setKid({ ...kid, story_ru: e.target.value })} /></div>
          </div>
          <div><label>Tibbiy hujjatlar rasmlari (har biri yangi qatorda URL; yuklash uchun pastdagi fayl tanlang)</label><textarea rows={3} value={kid.docs} onChange={(e) => setKid({ ...kid, docs: e.target.value })} /><input type="file" accept="image/*" onChange={(e) => uploadFile(e.target.files?.[0], (url) => setKid({ ...kid, docs: (kid.docs ? kid.docs + '\n' : '') + url }))} /></div>
          <div className="flex flex-wrap items-center gap-5">
            <label className="flex items-center gap-2"><input type="checkbox" style={{ width: 'auto' }} checked={kid.urgent} onChange={(e) => setKid({ ...kid, urgent: e.target.checked })} /> Shoshilinch</label>
            <label className="flex items-center gap-2"><input type="checkbox" style={{ width: 'auto' }} checked={kid.demo} onChange={(e) => setKid({ ...kid, demo: e.target.checked })} /> Namuna (demo) belgisi</label>
            <button className="btn primary" type="submit">Saqlash</button>
            {kidId && <button type="button" className="btn" onClick={() => { setKidId(null); setKid(emptyChild); }}>Bekor qilish</button>}
            <span className="text-sm font-semibold text-emerald-700">{kidMsg}</span>
          </div>
        </form>
        <table className="mt-4">
          <tbody>
            {kids.map((k) => (
              <tr key={k.id}>
                <td className="w-16">{k.image && <img src={k.image} alt="" className="h-12 w-12 rounded object-cover" />}</td>
                <td><b>{k.name}</b> {k.demo && <span className="text-xs text-slate-500">(namuna)</span>}<div className="text-xs text-slate-500">{Number(k.raised).toLocaleString()} / {Number(k.goal).toLocaleString()} so‘m</div></td>
                <td className="whitespace-nowrap">
                  <button className="mr-2 rounded border px-2.5 py-1 text-xs font-semibold" onClick={() => { setKidId(k.id); setKid({ ...emptyChild, ...k, docs: (k.docs || []).join('\n') }); window.scrollTo(0, 600); }}>Tahrirlash</button>
                  <button className="rounded border border-red-200 px-2.5 py-1 text-xs font-semibold text-red-600" onClick={() => del(`/api/children/${k.id}`)}>O‘chirish</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      {/* 2. Yangi maqola / tahrirlash */}
      <section className="card">
        <h2 className="mb-3 text-lg font-bold">{editId ? 'Maqolani tahrirlash' : '2. Yangi rasmli maqola qo‘shish'}</h2>
        <form onSubmit={save} className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <div><label>Slug (URL)</label><input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} required /></div>
            <div><label>Kategoriya (yangilik, hisobot, tarix)</label><input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} /></div>
            <div><label>Muallif (ixtiyoriy)</label><input value={form.reviewer} onChange={(e) => setForm({ ...form, reviewer: e.target.value })} /></div>
            <div><label>Lavozimi (ixtiyoriy)</label><input value={form.reviewer_title} onChange={(e) => setForm({ ...form, reviewer_title: e.target.value })} /></div>
          </div>

          <div className="grid gap-4 rounded-xl border border-slate-200 p-4 md:grid-cols-12 dark:border-slate-700">
            <div className="md:col-span-7">
              <label>Muqova rasmi (fayldan yuklash)</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => uploadFile(e.target.files?.[0], (url) => setForm({ ...form, image: url }))}
              />
              <label>Yoki rasm URL</label>
              <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="https://... yoki /uploads/..." />
              <div className="grid gap-3 sm:grid-cols-2">
                <div><label>Rasm tavsifi / Alt (UZ)</label><input value={form.imageAlt_uz} onChange={(e) => setForm({ ...form, imageAlt_uz: e.target.value })} /></div>
                <div><label>Alt текст (RU)</label><input value={form.imageAlt_ru} onChange={(e) => setForm({ ...form, imageAlt_ru: e.target.value })} /></div>
              </div>
            </div>
            <div className="md:col-span-5">
              <label>Rasm preview</label>
              {form.image ? (
                <img src={form.image} alt={form.imageAlt_uz || 'Preview'} className="h-44 w-full rounded-xl border object-cover" />
              ) : (
                <div className="flex h-44 items-center justify-center rounded-xl border text-sm text-slate-400">Rasm yo‘q</div>
              )}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div><label>Sarlavha (UZ)</label><input value={form.title_uz} onChange={(e) => setForm({ ...form, title_uz: e.target.value })} required /></div>
            <div><label>Заголовок (RU)</label><input value={form.title_ru} onChange={(e) => setForm({ ...form, title_ru: e.target.value })} /></div>
            <div><label>Qisqacha xulosa (UZ)</label><textarea rows={2} value={form.summary_uz} onChange={(e) => setForm({ ...form, summary_uz: e.target.value })} /></div>
            <div><label>Кратко (RU)</label><textarea rows={2} value={form.summary_ru} onChange={(e) => setForm({ ...form, summary_ru: e.target.value })} /></div>
            <div><label>Asosiy nuqtalar (UZ — har biri yangi qatordan)</label><textarea rows={3} value={form.points_uz} onChange={(e) => setForm({ ...form, points_uz: e.target.value })} /></div>
            <div><label>Ключевые пункты (RU — с новой строки)</label><textarea rows={3} value={form.points_ru} onChange={(e) => setForm({ ...form, points_ru: e.target.value })} /></div>
            <div><label>Matn (UZ)</label><textarea rows={6} value={form.body_uz} onChange={(e) => setForm({ ...form, body_uz: e.target.value })} /></div>
            <div><label>Текст (RU)</label><textarea rows={6} value={form.body_ru} onChange={(e) => setForm({ ...form, body_ru: e.target.value })} /></div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button className="btn primary" type="submit">Saqlash</button>
            {editId && (
              <button type="button" className="btn" onClick={() => { setEditId(null); setForm(empty); }}>
                Bekor qilish
              </button>
            )}
            <span className="text-sm font-semibold text-emerald-700">{msg}</span>
          </div>
        </form>
      </section>

      <section className="card">
        <h2 className="mb-3 text-lg font-bold">Maqolalar ({articles.length})</h2>
        <table>
          <tbody>
            {articles.map((a) => (
              <tr key={a.id}>
                <td className="w-20">
                  {a.image && <img src={a.image} alt="" className="h-12 w-16 rounded object-cover" />}
                </td>
                <td><b>{a.title_uz}</b><div className="text-xs text-slate-500">{a.slug}</div></td>
                <td className="whitespace-nowrap">
                  <button
                    className="mr-2 rounded border px-2.5 py-1 text-xs font-semibold"
                    onClick={() => {
                      setEditId(a.id);
                      setForm({
                        ...Object.fromEntries(Object.keys(empty).map((k) => [k, a[k] || ''])),
                        points_uz: Array.isArray(a.points_uz) ? a.points_uz.join('\n') : (a.points_uz || ''),
                        points_ru: Array.isArray(a.points_ru) ? a.points_ru.join('\n') : (a.points_ru || '')
                      });
                      window.scrollTo(0, 320);
                    }}
                  >
                    Tahrirlash
                  </button>
                  <button className="rounded border border-red-200 px-2.5 py-1 text-xs font-semibold text-red-600" onClick={() => del(`/api/articles/${a.id}`)}>
                    O‘chirish
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="card">
        <h2 className="mb-3 text-lg font-bold">Foydalanuvchi savollari ({questions.length})</h2>
        <table>
          <tbody>
            {questions.map((q) => (
              <tr key={q.id}>
                <td>{new Date(q.created_at).toLocaleString()}</td>
                <td>{q.name}<br />{q.contact}</td>
                <td>{q.message}</td>
                <td>
                  <button className="rounded border border-red-200 px-2.5 py-1 text-xs font-semibold text-red-600" onClick={() => del(`/api/questions/${q.id}`)}>
                    O‘chirish
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

