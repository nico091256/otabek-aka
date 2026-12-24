'use client';
import { useState } from 'react';
import Link from 'next/link';
import SmaShell from './SmaShell';
import {
  AWAITING_HELP,
  CLOSED_CASES,
  EZGU_BOXES,
  EZGU_FAQ,
  EZGU_LIBRARY,
  EZGU_MEDIA,
  EZGU_NEWS,
  EZGU_ORG,
  EZGU_PARTNERS,
  EZGU_PROGRAMS,
  EZGU_PROJECTS,
  EZGU_RECEIPTS,
  EZGU_REPORTS,
  EZGU_STRUCTURE,
  EZGU_TASKIN_EVENTS,
  EZGU_VIDEOS
} from '../config/ezguAmalRealData';

const fmt = (n) => new Intl.NumberFormat('en-US').format(n);

const PAGE_META = {
  'about-us': {
    title: 'About the foundation',
    crumb: 'About us',
    badge: 'Since 2017 · Tashkent, Uzbekistan',
    lead: 'The «EZGU AMAL» Public Foundation helps children in Uzbekistan with oncological and haematological illnesses — providing treatment, medication, diagnostics, and support for their families.'
  },
  'about-us/structure': {
    title: 'Foundation structure',
    crumb: 'Foundation structure',
    badge: 'Governance & Team',
    lead: 'Board of Trustees, Executive Directorate, Medical Application Reception, and Volunteer & Hospice Corps of «EZGU AMAL».'
  },
  partners: {
    title: 'Our partners',
    crumb: 'Our partners',
    badge: 'Ecosystem & Supporters',
    lead: 'Payment systems, banks, universities, and international communities partnering with Ezgu Amal to save children’s lives.'
  },
  'partners/support': {
    title: 'Become a partner',
    crumb: 'Become a partner',
    badge: 'Corporate & Institutional',
    lead: 'Help us give children hope. Choose a partnership format or send us a collaboration inquiry.'
  },
  'documents/reports': {
    title: 'Reports',
    crumb: 'Reports',
    badge: '100% Transparency',
    lead: 'Monthly and annual financial reports detailing funds collected and transferred directly to clinics and pharmacies.'
  },
  receipts: {
    title: 'Receipts',
    crumb: 'Receipts',
    badge: 'Verified Transfers',
    lead: 'Searchable registry of verified bank and pharmacy payment receipts for targeted beneficiary assistance.'
  },
  volunteering: {
    title: 'Volunteers are the heart of our foundation',
    crumb: 'Volunteering',
    badge: 'Community Impact',
    lead: 'In every project we carry out, there is a piece of our volunteers’ soul — from organizing charity fairs to supporting children and their families.'
  },
  contacts: {
    title: 'Contacts',
    crumb: 'Contacts',
    badge: 'Tashkent · Mon–Fri, 09:00–18:00',
    lead: 'Got a question? Use the form below or reach out directly to our application reception or head office.'
  },
  help: {
    title: 'Need help',
    crumb: 'Need help',
    badge: '10-Day Urgent Review',
    lead: 'In urgent cases, the Foundation provides necessary assistance within 10 business days after submitting a complete set of medical documents.'
  },
  charity: {
    title: 'Charity cases',
    crumb: 'Charity',
    badge: 'Direct Medical Aid',
    lead: 'Active fundraising cases awaiting help and closed cases where treatment support has already been delivered.'
  },
  projects: {
    title: 'Our projects',
    crumb: 'Projects',
    badge: 'Community Initiatives',
    lead: 'Charity fairs, cycling expeditions, creative campaigns, and community evenings raising funds for children.'
  },
  programs: {
    title: 'Our programs',
    crumb: 'Programs',
    badge: '4 Core Programs',
    lead: 'Systematic support programs covering treatment, palliative care, clinic equipment, and targeted family aid.'
  },
  boxes: {
    title: 'Donation boxes',
    crumb: 'Donation boxes',
    badge: 'Tashkent Locations',
    lead: 'You can drop cash donations into our official sealed donation boxes at partner locations across Tashkent.'
  },
  taskin: {
    title: 'Taskin children’s hospice',
    crumb: 'Taskin hospice',
    badge: 'Pediatric Palliative Care',
    lead: 'Initiated by the Ezgu Amal Foundation, Taskin provides compassionate palliative care, pain management, and family respite.'
  },
  'events-in-taskin': {
    title: 'Hospice events',
    crumb: 'Hospice events',
    badge: 'Taskin Community',
    lead: 'Art therapy evenings, parent support circles, and nursing workshops at Taskin Children’s Hospice.'
  },
  news: {
    title: 'News',
    crumb: 'News',
    badge: 'Latest Updates',
    lead: 'Latest foundation updates, payment integrations, and community charity events.'
  },
  'mass-media': {
    title: 'Mass media',
    crumb: 'Mass media',
    badge: 'Press & Interviews',
    lead: 'Publications, interviews, and special reports about Ezgu Amal’s work in national and international media.'
  },
  'video/mass-media': {
    title: 'Video',
    crumb: 'Video',
    badge: 'Stories & Reports',
    lead: 'Video stories about our beneficiaries, volunteers, Taskin Hospice, and charity expeditions.'
  },
  library: {
    title: 'Library',
    crumb: 'Library',
    badge: 'Parent Guides',
    lead: 'Practical medical handbooks, nutrition guides, and application checklists for parents and caregivers.'
  },
  faq: {
    title: 'Frequently asked questions',
    crumb: 'FAQ',
    badge: 'Help Guide',
    lead: 'A short guide to how the «EZGU AMAL» Public Foundation’s help works.'
  },
  donate: {
    title: 'Donate',
    crumb: 'Donate',
    badge: '3-D Secure Protected',
    lead: '100% of targeted donations go directly toward children’s treatment, diagnostics, and medication.'
  },
  'public-offer': {
    title: 'Public offer',
    crumb: 'Public offer',
    badge: 'Legal Document',
    lead: 'Official public offer agreement for voluntary charitable donations to «EZGU AMAL» Public Foundation.'
  },
  'payment-and-refund': {
    title: 'Payment and refunds',
    crumb: 'Payment and refunds',
    badge: 'Legal Document',
    lead: 'Terms of online donations via Click, Payme, Visa/MasterCard and refund procedures.'
  },
  'privacy-policy': {
    title: 'Privacy policy',
    crumb: 'Privacy policy',
    badge: 'Legal Document',
    lead: 'Policy on processing and protecting personal data of donors and applicants.'
  }
};

function DonateWidget({ lang, initialRecipient = 'general' }) {
  const [amount, setAmount] = useState(100000);
  const [custom, setCustom] = useState('');
  const [provider, setProvider] = useState('payme');
  const [recipient, setRecipient] = useState(initialRecipient || 'general');
  const [msg, setMsg] = useState('');

  const active = amount !== null ? amount : Number(custom.replace(/\D/g, '')) || 0;

  const submit = async (e) => {
    e.preventDefault();
    if (active < 5000) {
      setMsg('Minimum donation amount is 5,000 UZS.');
      return;
    }
    try {
      const r = await fetch('/api/donations/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: active, provider, frequency: 'once', recipientId: recipient })
      });
      const d = await r.json();
      if (!r.ok || !d.checkoutUrl) {
        setMsg(d.error || 'Could not initialize payment.');
        return;
      }
      window.location.href = d.checkoutUrl;
    } catch {
      setMsg('Payment gateway is temporarily unavailable.');
    }
  };

  return (
    <form onSubmit={submit} className="max-w-xl space-y-5 rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8">
      <div>
        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-indigoBrand">Recipient</label>
        <select
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
          className="m-0 w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-slateDark outline-none focus:border-indigoBrand"
        >
          <option value="general">General Foundation Program</option>
          {AWAITING_HELP.map((c) => (
            <option key={c.code} value={c.code}>
              {c.code} — {c.name} ({c.diagnosis})
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {[25000, 50000, 100000, 250000].map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => { setAmount(p); setCustom(''); setMsg(''); }}
            className={`tabular-nums rounded-xl border py-2.5 text-xs font-bold transition sm:text-sm ${
              amount === p ? 'border-indigoBrand bg-indigoBrand-soft text-indigoBrand' : 'border-gray-200 text-slateDark hover:border-indigoBrand'
            }`}
          >
            {fmt(p)} UZS
          </button>
        ))}
      </div>

      <input
        type="text"
        inputMode="numeric"
        value={custom}
        onChange={(e) => { setAmount(null); setCustom(e.target.value.replace(/\D/g, '')); setMsg(''); }}
        placeholder="Other amount (UZS)"
        className="tabular-nums m-0 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold outline-none focus:border-indigoBrand"
      />

      <div className="grid grid-cols-3 gap-2">
        {[
          ['payme', 'Payme'],
          ['click', 'Click'],
          ['card', 'Visa / MC']
        ].map(([id, lbl]) => (
          <button
            key={id}
            type="button"
            onClick={() => setProvider(id)}
            className={`rounded-xl border py-2.5 text-xs font-bold transition sm:text-sm ${
              provider === id ? 'border-amberCta bg-amberCta-soft text-slateDark' : 'border-gray-200 text-slateMuted'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      <button
        type="submit"
        className="tabular-nums w-full rounded-full bg-amberCta py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-amberCta-hover"
      >
        Donate {active > 0 ? `${fmt(active)} UZS` : ''}
      </button>

      {msg && <p className="rounded-xl bg-softGray px-4 py-2.5 text-xs font-semibold text-indigoBrand">{msg}</p>}
      <p className="text-xs text-slateMuted">
        By donating, you agree to the <Link href={`/${lang}/public-offer`} className="text-indigoBrand underline">Public offer</Link>.
      </p>
    </form>
  );
}

export default function EzguSubpageClient({ lang = 'en', slugParts = [], statusFilter = '', charityParam = '' }) {
  const key = slugParts.join('/') || 'about-us';
  const childSlug = key.startsWith('charity/') ? key.replace('charity/', '') : '';
  const childDetail = childSlug
    ? AWAITING_HELP.find((c) => c.slug === childSlug || c.code.toLowerCase().replace('/', '-') === childSlug)
    : null;

  const meta = childDetail
    ? {
        title: `${childDetail.name} (${childDetail.code})`,
        crumb: childDetail.name,
        badge: `${childDetail.region} · ${childDetail.category}`,
        lead: `${childDetail.age} · ${childDetail.diagnosis}`
      }
    : PAGE_META[key] || {
        title: 'Ezgu Amal Foundation',
        crumb: key,
        badge: 'Public Foundation',
        lead: EZGU_ORG.tagline
      };

  const [formSent, setFormSent] = useState(false);
  const [reportYear, setReportYear] = useState('ALL');
  const [receiptQuery, setReceiptQuery] = useState('');
  const [activeGuide, setActiveGuide] = useState(null);

  const filteredReports = reportYear === 'ALL' ? EZGU_REPORTS : EZGU_REPORTS.filter((r) => r.year === reportYear);
  const rq = receiptQuery.trim().toLowerCase();
  const filteredReceipts = !rq
    ? EZGU_RECEIPTS
    : EZGU_RECEIPTS.filter((r) => `${r.id} ${r.caseCode} ${r.vendor} ${r.purpose}`.toLowerCase().includes(rq));

  return (
    <SmaShell>
      {/* Premium Page Hero */}
      <section className="border-b border-gray-200 bg-gradient-to-br from-softGray via-white to-indigoBrand-soft/40 py-10 sm:py-12">
        <div className="mx-auto max-w-7xl space-y-3 px-4 sm:px-6 lg:px-8">
          <nav className="text-xs font-medium text-slateMuted" aria-label="Breadcrumb">
            <Link href={`/${lang}`} className="hover:text-indigoBrand">Home</Link>
            <span className="mx-2">/</span>
            {childDetail && (
              <>
                <Link href={`/${lang}/charity`} className="hover:text-indigoBrand">Charity</Link>
                <span className="mx-2">/</span>
              </>
            )}
            <span className="font-semibold text-indigoBrand">{meta.crumb}</span>
          </nav>
          <span className="inline-flex rounded-full bg-indigoBrand-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-indigoBrand">
            {meta.badge}
          </span>
          <h1 className="text-3xl font-extrabold text-indigoBrand sm:text-4xl">{meta.title}</h1>
          <p className="max-w-3xl text-sm leading-relaxed text-slateMuted sm:text-base">{meta.lead}</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* CHILD DETAIL PAGE */}
        {childDetail && (() => {
          const remaining = Math.max(0, childDetail.goal - childDetail.collected);
          const pct = Math.min(100, Math.round((childDetail.collected / childDetail.goal) * 100));
          return (
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="space-y-6 rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full bg-indigoBrand px-3 py-1 font-bold text-white">{childDetail.code}</span>
                  <span className="rounded-full bg-softGray px-3 py-1 font-semibold text-slateDark">{childDetail.region}</span>
                  <span className="rounded-full bg-amberCta-soft px-3 py-1 font-bold text-amberCta-hover">{childDetail.category}</span>
                </div>
                <h2 className="text-2xl font-extrabold text-indigoBrand">{childDetail.name}</h2>
                <p className="text-sm leading-relaxed text-slateMuted">
                  <strong>Age &amp; Diagnosis:</strong> {childDetail.age} · {childDetail.diagnosis}. Funds raised are transferred directly to verified pharmacies and clinics in Uzbekistan within 10 business days of urgent document verification.
                </p>
                <div className="space-y-2 rounded-2xl bg-softGray p-5">
                  <div className="flex justify-between text-xs font-bold text-slateDark">
                    <span>Fundraising progress</span>
                    <span className="tabular-nums text-indigoBrand">{pct}%</span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full bg-gray-200">
                    <div className="h-full rounded-full bg-amberCta" style={{ width: `${Math.max(pct, 3)}%` }} />
                  </div>
                  <div className="tabular-nums flex flex-wrap justify-between gap-2 pt-1 text-xs">
                    <span className="font-bold text-slateDark">Collected: {fmt(childDetail.collected)} UZS</span>
                    <span className="font-semibold text-slateMuted">Goal: {fmt(childDetail.goal)} UZS</span>
                    <span className="font-bold text-amberCta-hover">Remaining: {fmt(remaining)} UZS</span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5">
                <DonateWidget lang={lang} initialRecipient={childDetail.code} />
              </div>
            </div>
          );
        })()}

        {/* DONATE */}
        {!childDetail && key === 'donate' && <DonateWidget lang={lang} initialRecipient={charityParam || 'general'} />}

        {/* ABOUT US */}
        {key === 'about-us' && (
          <div className="space-y-10">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { num: '2017', lbl: 'Year Founded in Tashkent' },
                { num: '100%', lbl: 'Direct Clinic & Pharmacy Payments' },
                { num: '10 Days', lbl: 'Urgent Request Turnaround' },
                { num: '0%', lbl: 'Hidden Commission on Donations' }
              ].map((s) => (
                <div key={s.lbl} className="rounded-card border border-gray-200 bg-white p-6 shadow-editorial">
                  <div className="tabular-nums text-3xl font-extrabold text-indigoBrand">{s.num}</div>
                  <div className="mt-1 text-xs font-semibold text-slateMuted">{s.lbl}</div>
                </div>
              ))}
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {EZGU_PROGRAMS.map((p) => (
                <div key={p.title} className="rounded-card border border-gray-200 bg-softGray p-6">
                  <h2 className="text-lg font-extrabold text-indigoBrand">{p.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slateMuted">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FOUNDATION STRUCTURE */}
        {key === 'about-us/structure' && (
          <div className="grid gap-6 md:grid-cols-2">
            {EZGU_STRUCTURE.map((s) => (
              <div key={s.group} className="rounded-card border border-gray-200 bg-white p-6 shadow-editorial">
                <span className="text-xs font-bold uppercase tracking-wider text-amberCta">{s.role}</span>
                <h2 className="mt-1.5 text-xl font-extrabold text-indigoBrand">{s.group}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slateMuted">{s.desc}</p>
              </div>
            ))}
          </div>
        )}

        {/* PARTNERS */}
        {key === 'partners' && (
          <div className="space-y-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {EZGU_PARTNERS.map((p) => (
                <div key={p.name} className="rounded-card border border-gray-200 bg-white p-6 shadow-editorial">
                  <span className="rounded-full bg-indigoBrand-soft px-2.5 py-1 text-[11px] font-bold text-indigoBrand">{p.category}</span>
                  <h2 className="mt-3 text-lg font-extrabold text-indigoBrand">{p.name}</h2>
                  <p className="mt-2 text-sm text-slateMuted">{p.desc}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-card bg-indigoBrand p-6 text-white sm:p-8">
              <div>
                <h3 className="text-xl font-extrabold">Want to become a partner?</h3>
                <p className="mt-1 text-sm text-white/80">Help us give children hope through corporate or community collaboration.</p>
              </div>
              <Link href={`/${lang}/partners/support`} className="rounded-full bg-amberCta px-6 py-3 text-xs font-extrabold text-white hover:bg-amberCta-hover">
                Become a partner →
              </Link>
            </div>
          </div>
        )}

        {/* BECOME A PARTNER */}
        {key === 'partners/support' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              {[
                { title: 'Medication & Diagnostics Sponsor', desc: 'Fund targeted chemotherapy courses, PET scans, or immunohistochemical testing.' },
                { title: 'Clinic Equipment Partner', desc: 'Equip pediatric oncology wards across Uzbekistan with modern medical devices.' },
                { title: 'Event & Fair Co-Host', desc: 'Host a charity bazaar, sports marathon, or university campaign with our volunteers.' }
              ].map((tier) => (
                <div key={tier.title} className="rounded-card border border-gray-200 bg-softGray p-5">
                  <h2 className="text-base font-extrabold text-indigoBrand">{tier.title}</h2>
                  <p className="mt-1 text-sm text-slateMuted">{tier.desc}</p>
                </div>
              ))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); setFormSent(true); }} className="space-y-4 rounded-card border border-gray-200 bg-white p-6 shadow-editorial lg:col-span-6">
              <h2 className="text-xl font-extrabold text-indigoBrand">Partnership inquiry</h2>
              <input type="text" required placeholder="Company or organization name" className="m-0 w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm" />
              <input type="email" required placeholder="Contact email or phone" className="m-0 w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm" />
              <textarea rows={4} required placeholder="How would you like to collaborate?" className="m-0 w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm" />
              <button type="submit" className="rounded-full bg-indigoBrand px-6 py-3 text-xs font-extrabold text-white hover:bg-indigoBrand-dark">
                Submit proposal
              </button>
              {formSent && <p className="text-xs font-bold text-emerald-700">Thank you! Our partnership coordinator will contact you shortly.</p>}
            </form>
          </div>
        )}

        {/* REPORTS */}
        {key === 'documents/reports' && (
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              {['ALL', '2026', '2025', '2024'].map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setReportYear(yr)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                    reportYear === yr ? 'bg-indigoBrand text-white' : 'bg-softGray text-slateDark hover:bg-indigoBrand-soft'
                  }`}
                >
                  {yr === 'ALL' ? 'All years' : yr}
                </button>
              ))}
            </div>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredReports.map((rep) => (
                <div key={rep.id} className="rounded-card border border-gray-200 bg-white p-6 shadow-editorial">
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-full bg-indigoBrand-soft px-2.5 py-0.5 font-bold text-indigoBrand">{rep.id}</span>
                    <span className="font-bold text-amberCta">{rep.year}</span>
                  </div>
                  <h2 className="mt-3 text-lg font-extrabold text-indigoBrand">{rep.month}</h2>
                  <dl className="tabular-nums mt-4 space-y-1.5 border-t border-gray-100 pt-3 text-xs">
                    <div className="flex justify-between"><dt className="text-slateMuted">Collected:</dt><dd className="font-bold text-slateDark">{fmt(rep.collected)} UZS</dd></div>
                    <div className="flex justify-between"><dt className="text-slateMuted">Transferred:</dt><dd className="font-bold text-emerald-700">{fmt(rep.spent)} UZS</dd></div>
                    <div className="flex justify-between"><dt className="text-slateMuted">Children assisted:</dt><dd className="font-bold text-indigoBrand">{rep.children}</dd></div>
                  </dl>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* RECEIPTS */}
        {key === 'receipts' && (
          <div className="space-y-6">
            <input
              type="search"
              value={receiptQuery}
              onChange={(e) => setReceiptQuery(e.target.value)}
              placeholder="Search by receipt ID, case code, or pharmacy..."
              className="m-0 max-w-md rounded-full border border-gray-300 bg-white px-5 py-2.5 text-sm outline-none focus:border-indigoBrand"
            />
            <div className="overflow-x-auto rounded-card border border-gray-200 bg-white shadow-editorial">
              <table className="m-0 w-full text-left text-xs sm:text-sm">
                <thead className="bg-softGray text-indigoBrand">
                  <tr>
                    <th className="px-4 py-3 font-bold">Receipt</th>
                    <th className="px-4 py-3 font-bold">Date</th>
                    <th className="px-4 py-3 font-bold">Case</th>
                    <th className="px-4 py-3 font-bold">Clinic / Pharmacy</th>
                    <th className="px-4 py-3 font-bold">Purpose</th>
                    <th className="px-4 py-3 font-bold text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredReceipts.map((r) => (
                    <tr key={r.id} className="hover:bg-softGray/60">
                      <td className="px-4 py-3 font-bold text-indigoBrand">{r.id}</td>
                      <td className="tabular-nums px-4 py-3 text-slateMuted">{r.date}</td>
                      <td className="px-4 py-3 font-semibold">{r.caseCode}</td>
                      <td className="px-4 py-3">{r.vendor}</td>
                      <td className="px-4 py-3 text-slateMuted">{r.purpose}</td>
                      <td className="tabular-nums px-4 py-3 text-right font-bold text-emerald-700">{fmt(r.amount)} UZS</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* VOLUNTEERING */}
        {key === 'volunteering' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              {[
                { title: 'Event & Fair Organization', desc: 'Help organize charity fairs, concerts, and community evenings across Tashkent.' },
                { title: 'Taskin Hospice & Hospital Visits', desc: 'Lead art therapy, games, and creative workshops for children undergoing treatment.' },
                { title: 'Professional Skills & Logistics', desc: 'Contribute design, translation, legal, medical, or delivery support.' }
              ].map((v) => (
                <div key={v.title} className="rounded-card border border-gray-200 bg-softGray p-5">
                  <h2 className="text-base font-extrabold text-indigoBrand">{v.title}</h2>
                  <p className="mt-1 text-sm text-slateMuted">{v.desc}</p>
                </div>
              ))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); setFormSent(true); }} className="space-y-4 rounded-card border border-gray-200 bg-white p-6 shadow-editorial lg:col-span-6">
              <h2 className="text-xl font-extrabold text-indigoBrand">Become a volunteer</h2>
              <input type="text" required placeholder="Full name" className="m-0 w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm" />
              <input type="tel" required placeholder="Phone (+998 ...)" className="m-0 w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm" />
              <textarea rows={3} required placeholder="How would you like to help?" className="m-0 w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm" />
              <button type="submit" className="rounded-full bg-amberCta px-6 py-3 text-xs font-extrabold text-white hover:bg-amberCta-hover">
                Join volunteer team
              </button>
              {formSent && <p className="text-xs font-bold text-emerald-700">Welcome! Our volunteer coordinator will reach out soon.</p>}
            </form>
          </div>
        )}

        {/* NEED HELP */}
        {key === 'help' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <div className="rounded-card border border-gray-200 bg-white p-6 shadow-editorial">
                <h2 className="text-lg font-extrabold text-indigoBrand">Required documents</h2>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slateMuted">
                  <li>Child’s birth certificate and parent/guardian passport</li>
                  <li>Official medical epicrisis confirming oncological or haematological diagnosis</li>
                  <li>Doctor’s prescription or referral for diagnostics (PET, MRI, IHC)</li>
                  <li>Official invoice from a pharmacy or medical institution in Uzbekistan</li>
                </ul>
              </div>
              <div className="rounded-card border border-gray-200 bg-softGray p-6">
                <h2 className="text-lg font-extrabold text-indigoBrand">Where to submit</h2>
                <p className="mt-2 text-sm text-slateDark">{EZGU_ORG.receptionAddress} · {EZGU_ORG.workingHours}</p>
                <p className="mt-1 text-sm font-bold text-indigoBrand">{EZGU_ORG.phone}</p>
              </div>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); setFormSent(true); }} className="space-y-4 rounded-card border border-gray-200 bg-white p-6 shadow-editorial lg:col-span-5">
              <h2 className="text-xl font-extrabold text-indigoBrand">Pre-application inquiry</h2>
              <input type="text" required placeholder="Parent / guardian name" className="m-0 w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm" />
              <input type="tel" required placeholder="Phone number" className="m-0 w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm" />
              <textarea rows={4} required placeholder="Child’s age, region, and diagnosis" className="m-0 w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm" />
              <button type="submit" className="w-full rounded-full bg-indigoBrand py-3 text-xs font-extrabold text-white hover:bg-indigoBrand-dark">
                Request callback
              </button>
              {formSent && <p className="text-xs font-bold text-emerald-700">Inquiry received. Our reception team will call you within 1 business day.</p>}
            </form>
          </div>
        )}

        {/* CHARITY LIST */}
        {key === 'charity' && (
          <div className="space-y-8">
            <div className="flex flex-wrap gap-2">
              <Link href={`/${lang}/charity`} className={`rounded-full px-4 py-2 text-xs font-bold ${!statusFilter ? 'bg-indigoBrand text-white' : 'bg-softGray text-slateDark'}`}>
                Awaiting help ({AWAITING_HELP.length})
              </Link>
              <Link href={`/${lang}/charity?status=closed`} className={`rounded-full px-4 py-2 text-xs font-bold ${statusFilter === 'closed' ? 'bg-indigoBrand text-white' : 'bg-softGray text-slateDark'}`}>
                You helped ({CLOSED_CASES.length})
              </Link>
              <Link href={`/${lang}/charity?status=all`} className={`rounded-full px-4 py-2 text-xs font-bold ${statusFilter === 'all' ? 'bg-indigoBrand text-white' : 'bg-softGray text-slateDark'}`}>
                All cases
              </Link>
            </div>

            {statusFilter !== 'closed' && (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {AWAITING_HELP.map((child) => {
                  const remaining = Math.max(0, child.goal - child.collected);
                  const pct = Math.min(100, Math.round((child.collected / child.goal) * 100));
                  return (
                    <article key={child.code} className="flex flex-col justify-between rounded-card border border-gray-200 bg-white p-5 shadow-editorial">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="rounded-full bg-indigoBrand-soft px-2.5 py-0.5 font-bold text-indigoBrand">{child.code}</span>
                          <span className="text-slateMuted">{child.region}</span>
                        </div>
                        <h2 className="text-base font-extrabold text-indigoBrand">{child.name}</h2>
                        <p className="text-xs text-slateMuted">{child.age} · {child.diagnosis}</p>
                      </div>
                      <div className="mt-4 space-y-2 border-t border-gray-100 pt-3">
                        <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
                          <div className="h-full rounded-full bg-amberCta" style={{ width: `${Math.max(pct, 3)}%` }} />
                        </div>
                        <div className="tabular-nums text-xs font-bold text-slateDark">{fmt(child.collected)} / {fmt(child.goal)} UZS</div>
                        <div className="tabular-nums text-xs text-slateMuted">Remaining: {fmt(remaining)} UZS</div>
                        <div className="flex gap-2">
                          <Link href={`/${lang}/donate?charity=${encodeURIComponent(child.code)}`} className="flex-1 rounded-full bg-amberCta py-2 text-center text-xs font-extrabold text-white hover:bg-amberCta-hover">
                            Donate now
                          </Link>
                          <Link href={`/${lang}/charity/${child.slug}`} className="rounded-full border border-gray-200 px-3 py-2 text-xs font-bold text-indigoBrand hover:border-indigoBrand">
                            Details
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {(statusFilter === 'closed' || statusFilter === 'all') && (
              <div className="space-y-4">
                <h2 className="text-xl font-extrabold text-indigoBrand">Help delivered</h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {CLOSED_CASES.map((item) => (
                    <div key={item.code} className="rounded-card border border-gray-200 bg-softGray p-5">
                      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">Help delivered</span>
                      <h3 className="mt-2 font-extrabold text-indigoBrand">{item.name}</h3>
                      <p className="text-xs text-slateMuted">{item.code} · {item.region}</p>
                      <p className="mt-1 text-xs text-slateMuted">{item.info}</p>
                      <p className="tabular-nums mt-2 text-xs font-bold text-amberCta">Collected: {fmt(item.collected)} UZS</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* PROJECTS */}
        {key === 'projects' && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {EZGU_PROJECTS.map((p) => (
              <article key={p.code} className="flex flex-col justify-between rounded-card border border-gray-200 bg-white p-6 shadow-editorial">
                <div>
                  <span className="text-xs font-bold text-amberCta">{p.code}</span>
                  <h2 className="mt-1 text-lg font-extrabold text-indigoBrand">{p.title}</h2>
                  <p className="mt-2 text-sm text-slateMuted">{p.desc}</p>
                </div>
                <div className="tabular-nums mt-4 border-t border-gray-100 pt-3 text-xs font-bold text-slateDark">
                  Collected: {fmt(p.collected)} UZS
                </div>
              </article>
            ))}
          </div>
        )}

        {/* PROGRAMS */}
        {key === 'programs' && (
          <div className="grid gap-6 md:grid-cols-2">
            {EZGU_PROGRAMS.map((prog) => (
              <div key={prog.title} className="rounded-card border border-gray-200 bg-softGray p-6">
                <h2 className="text-lg font-extrabold text-indigoBrand">{prog.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slateMuted">{prog.desc}</p>
              </div>
            ))}
          </div>
        )}

        {/* DONATION BOXES */}
        {key === 'boxes' && (
          <div className="grid gap-6 sm:grid-cols-2">
            {EZGU_BOXES.map((b) => (
              <div key={b.place} className="rounded-card border border-gray-200 bg-white p-6 shadow-editorial">
                <span className="rounded-full bg-amberCta-soft px-2.5 py-0.5 text-xs font-bold text-amberCta-hover">{b.district}</span>
                <h2 className="mt-2 text-lg font-extrabold text-indigoBrand">{b.place}</h2>
                <p className="mt-1 text-sm text-slateDark">{b.address}</p>
                <p className="mt-1 text-xs text-slateMuted">{b.hours}</p>
              </div>
            ))}
          </div>
        )}

        {/* TASKIN HOSPICE & EVENTS */}
        {(key === 'taskin' || key === 'events-in-taskin') && (
          <div className="space-y-8">
            <div className="rounded-card bg-indigoBrand p-6 text-white sm:p-8">
              <h2 className="text-2xl font-extrabold">Taskin Children’s Hospice</h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/85">
                Initiated by the Ezgu Amal Public Foundation, Taskin provides holistic palliative care, symptom relief, psychological counseling, and dignity-centered family support in Uzbekistan.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {EZGU_TASKIN_EVENTS.map((ev) => (
                <div key={ev.title} className="rounded-card border border-gray-200 bg-white p-6 shadow-editorial">
                  <div className="text-xs font-bold text-amberCta">{ev.date}</div>
                  <h3 className="mt-1.5 text-base font-extrabold text-indigoBrand">{ev.title}</h3>
                  <div className="mt-1 text-xs font-semibold text-slateMuted">{ev.place}</div>
                  <p className="mt-2 text-sm text-slateMuted">{ev.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* NEWS */}
        {key === 'news' && (
          <div className="grid gap-6 md:grid-cols-3">
            {EZGU_NEWS.map((n) => (
              <article key={n.title} className="rounded-card border border-gray-200 bg-white p-6 shadow-editorial">
                <div className="text-xs font-bold text-amberCta">{n.date}</div>
                <h2 className="mt-2 text-base font-extrabold text-indigoBrand">{n.title}</h2>
                <p className="mt-2 text-sm text-slateMuted">{n.summary}</p>
              </article>
            ))}
          </div>
        )}

        {/* MASS MEDIA */}
        {key === 'mass-media' && (
          <div className="grid gap-6 md:grid-cols-3">
            {EZGU_MEDIA.map((m) => (
              <article key={m.title} className="rounded-card border border-gray-200 bg-white p-6 shadow-editorial">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-indigoBrand">{m.outlet}</span>
                  <span className="rounded-full bg-softGray px-2.5 py-0.5 font-semibold text-amberCta">{m.type}</span>
                </div>
                <h2 className="mt-3 text-base font-extrabold text-indigoBrand">{m.title}</h2>
                <div className="mt-2 text-xs text-slateMuted">{m.date}</div>
              </article>
            ))}
          </div>
        )}

        {/* VIDEO */}
        {key === 'video/mass-media' && (
          <div className="grid gap-6 md:grid-cols-3">
            {EZGU_VIDEOS.map((v) => (
              <div key={v.title} className="overflow-hidden rounded-card border border-gray-200 bg-white shadow-editorial">
                <div className="flex h-40 items-center justify-center bg-gradient-to-br from-indigoBrand to-indigoBrand-dark text-white">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-amberCta text-lg font-extrabold shadow-md">▶</span>
                </div>
                <div className="p-5">
                  <div className="flex justify-between text-xs text-slateMuted">
                    <span>{v.date}</span>
                    <span className="tabular-nums font-bold text-indigoBrand">{v.duration}</span>
                  </div>
                  <h2 className="mt-2 text-base font-extrabold text-indigoBrand">{v.title}</h2>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* LIBRARY */}
        {key === 'library' && (
          <div className="grid gap-6 md:grid-cols-3">
            {EZGU_LIBRARY.map((g) => (
              <article key={g.title} className="flex flex-col justify-between rounded-card border border-gray-200 bg-white p-6 shadow-editorial">
                <div>
                  <span className="rounded-full bg-indigoBrand-soft px-2.5 py-1 text-[11px] font-bold text-indigoBrand">{g.category}</span>
                  <h2 className="mt-3 text-lg font-extrabold text-indigoBrand">{g.title}</h2>
                  <p className="mt-2 text-sm text-slateMuted">{g.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveGuide(g)}
                  className="mt-4 self-start text-xs font-extrabold uppercase tracking-wide text-amberCta hover:text-indigoBrand"
                >
                  Read guide →
                </button>
              </article>
            ))}
          </div>
        )}

        {/* FAQ */}
        {key === 'faq' && (
          <div className="max-w-3xl space-y-3">
            {EZGU_FAQ.map((item) => (
              <div key={item.q} className="rounded-card border border-gray-200 bg-white p-5 shadow-editorial">
                <h2 className="text-base font-extrabold text-indigoBrand">{item.q}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slateMuted">{item.a}</p>
              </div>
            ))}
          </div>
        )}

        {/* CONTACTS */}
        {key === 'contacts' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 rounded-card border border-gray-200 bg-softGray p-6 lg:col-span-6">
              <h2 className="text-xl font-extrabold text-indigoBrand">Office &amp; Bank Requisites</h2>
              <p className="text-sm"><strong>Phone:</strong> {EZGU_ORG.phone}</p>
              <p className="text-sm"><strong>Email:</strong> {EZGU_ORG.email}</p>
              <p className="text-sm"><strong>Application reception:</strong> {EZGU_ORG.receptionAddress}</p>
              <p className="text-sm"><strong>Head office:</strong> {EZGU_ORG.headOfficeAddress} ({EZGU_ORG.workingHours})</p>
              <div className="border-t border-gray-200 pt-3 text-xs leading-relaxed text-slateDark">
                <p className="font-bold">{EZGU_ORG.requisites.bankName}</p>
                <p className="tabular-nums">INN: {EZGU_ORG.requisites.inn} · MFO: {EZGU_ORG.requisites.mfo}</p>
                <p className="tabular-nums">UZS: {EZGU_ORG.requisites.rsUzs}</p>
                <p className="tabular-nums">USD: {EZGU_ORG.requisites.usdAccount} · SWIFT: {EZGU_ORG.requisites.swift}</p>
              </div>
            </div>

            <form
              onSubmit={(e) => { e.preventDefault(); setFormSent(true); }}
              className="space-y-4 rounded-card border border-gray-200 bg-white p-6 shadow-editorial lg:col-span-6"
            >
              <h2 className="text-xl font-extrabold text-indigoBrand">Send a message</h2>
              <input type="text" required placeholder="Your name" className="m-0 w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm" />
              <input type="email" required placeholder="Email or phone" className="m-0 w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm" />
              <textarea required rows={4} placeholder="Your message" className="m-0 w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm" />
              <button type="submit" className="rounded-full bg-indigoBrand px-6 py-2.5 text-xs font-extrabold text-white hover:bg-indigoBrand-dark">
                Send message
              </button>
              {formSent && <p className="text-xs font-bold text-emerald-700">Thank you! Your message has been received.</p>}
            </form>
          </div>
        )}

        {/* LEGAL PAGES */}
        {(key === 'public-offer' || key === 'payment-and-refund' || key === 'privacy-policy') && (
          <div className="max-w-3xl space-y-5 rounded-card border border-gray-200 bg-white p-6 shadow-editorial sm:p-8">
            <h2 className="text-xl font-extrabold text-indigoBrand">{meta.title}</h2>
            <p className="text-sm leading-relaxed text-slateMuted">
              1. <strong>General Provisions:</strong> «EZGU AMAL» Public Foundation (INN {EZGU_ORG.requisites.inn}, {EZGU_ORG.headOfficeAddress}) operates as a non-profit charitable organization under the laws of the Republic of Uzbekistan.
            </p>
            <p className="text-sm leading-relaxed text-slateMuted">
              2. <strong>Use of Funds &amp; Security:</strong> Online donations via Click, Payme, Visa, and MasterCard are protected by 3-D Secure. Funds are directed strictly to pediatric oncology/haematology treatment, diagnostics, and Taskin Hospice programs.
            </p>
            <p className="text-sm leading-relaxed text-slateMuted">
              3. <strong>Contact for Inquiries:</strong> For any questions regarding payments, refunds, or personal data protection, contact {EZGU_ORG.email} or {EZGU_ORG.phone}.
            </p>
          </div>
        )}
      </section>

      {/* Library Reader Modal */}
      {activeGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveGuide(null)}
        >
          <div className="max-h-[85vh] w-full max-w-xl space-y-4 overflow-y-auto rounded-card bg-white p-6 shadow-floating sm:p-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <span className="rounded-full bg-indigoBrand-soft px-3 py-1 text-xs font-bold text-indigoBrand">{activeGuide.category}</span>
              <button type="button" onClick={() => setActiveGuide(null)} className="rounded-lg border border-gray-200 px-2.5 py-1 text-xs font-bold">✕</button>
            </div>
            <h3 className="text-xl font-extrabold text-indigoBrand">{activeGuide.title}</h3>
            <p className="text-sm leading-relaxed text-slateDark">{activeGuide.body}</p>
          </div>
        </div>
      )}
    </SmaShell>
  );
}
