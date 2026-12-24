import { findRouteConfig, normPath } from './routes';

export { findRouteConfig, normPath };

export const NAV_GROUPS_BY_LANG = {
  en: [
    {
      label: 'Foundation',
      href: '/en/about-us',
      items: [
        { label: 'About us', href: '/en/about-us' },
        { label: 'Foundation structure', href: '/en/about-us/structure' },
        { label: 'Our partners', href: '/en/partners' },
        { label: 'Become a partner', href: '/en/partners/support' },
        { label: 'Reports', href: '/en/documents/reports' },
        { label: 'Receipts', href: '/en/receipts' },
        { label: 'Volunteering', href: '/en/volunteering' },
        { label: 'Contacts', href: '/en/contacts' }
      ]
    },
    {
      label: 'Charity',
      href: '/en/charity',
      items: [
        { label: 'Need help', href: '/en/help' },
        { label: 'You helped', href: '/en/charity?status=closed' },
        { label: 'All cases', href: '/en/charity?status=all' },
        { label: 'Monthly reports', href: '/en/documents/reports' }
      ]
    },
    {
      label: 'Our work',
      href: '/en/projects',
      items: [
        { label: 'Projects', href: '/en/projects' },
        { label: 'Programs', href: '/en/programs' },
        { label: 'Donation boxes', href: '/en/boxes' }
      ]
    },
    {
      label: 'Taskin hospice',
      href: '/en/taskin',
      items: [
        { label: 'About the hospice', href: '/en/taskin' },
        { label: 'Hospice events', href: '/en/events-in-taskin' }
      ]
    },
    {
      label: 'News',
      href: '/en/news',
      items: [
        { label: 'News', href: '/en/news' },
        { label: 'Mass media', href: '/en/mass-media' },
        { label: 'Video', href: '/en/video/mass-media' },
        { label: 'Library', href: '/en/library' }
      ]
    }
  ],
  ru: [
    {
      label: 'О фонде',
      href: '/ru/about-us',
      items: [
        { label: 'О нас', href: '/ru/about-us' },
        { label: 'Структура фонда', href: '/ru/about-us/structure' },
        { label: 'Наши партнёры', href: '/ru/partners' },
        { label: 'Стать партнёром', href: '/ru/partners/support' },
        { label: 'Отчёты', href: '/ru/documents/reports' },
        { label: 'Поступления', href: '/ru/receipts' },
        { label: 'Волонтёрство', href: '/ru/volunteering' },
        { label: 'Контакты', href: '/ru/contacts' }
      ]
    },
    {
      label: 'Благотворительность',
      href: '/ru/charity',
      items: [
        { label: 'Нужна помощь', href: '/ru/help' },
        { label: 'Вы помогли', href: '/ru/charity?status=closed' },
        { label: 'Все подопечные', href: '/ru/charity?status=all' },
        { label: 'Ежемесячные отчёты', href: '/ru/documents/reports' }
      ]
    },
    {
      label: 'Наша работа',
      href: '/ru/projects',
      items: [
        { label: 'Проекты', href: '/ru/projects' },
        { label: 'Программы', href: '/ru/programs' },
        { label: 'Боксы для пожертвований', href: '/ru/boxes' }
      ]
    },
    {
      label: 'Хоспис Таскин',
      href: '/ru/taskin',
      items: [
        { label: 'О хосписе', href: '/ru/taskin' },
        { label: 'Мероприятия хосписа', href: '/ru/events-in-taskin' }
      ]
    },
    {
      label: 'Новости',
      href: '/ru/news',
      items: [
        { label: 'Новости', href: '/ru/news' },
        { label: 'СМИ о нас', href: '/ru/mass-media' },
        { label: 'Видео', href: '/ru/video/mass-media' },
        { label: 'Библиотека', href: '/ru/library' }
      ]
    }
  ],
  uz: [
    {
      label: 'Fond haqida',
      href: '/uz/about-us',
      items: [
        { label: 'Biz haqimizda', href: '/uz/about-us' },
        { label: 'Fond tuzilmasi', href: '/uz/about-us/structure' },
        { label: 'Hamkorlarimiz', href: '/uz/partners' },
        { label: 'Hamkor bo‘lish', href: '/uz/partners/support' },
        { label: 'Hisobotlar', href: '/uz/documents/reports' },
        { label: 'Tushumlar', href: '/uz/receipts' },
        { label: 'Volontyorlik', href: '/uz/volunteering' },
        { label: 'Kontaktlar', href: '/uz/contacts' }
      ]
    },
    {
      label: 'Xayriya',
      href: '/uz/charity',
      items: [
        { label: 'Yordam kerak', href: '/uz/help' },
        { label: 'Siz yordam berdingiz', href: '/uz/charity?status=closed' },
        { label: 'Barcha bolalar', href: '/uz/charity?status=all' },
        { label: 'Oylik hisobotlar', href: '/uz/documents/reports' }
      ]
    },
    {
      label: 'Faoliyatimiz',
      href: '/uz/projects',
      items: [
        { label: 'Loyihalar', href: '/uz/projects' },
        { label: 'Dasturlar', href: '/uz/programs' },
        { label: 'Xayriya qutilari', href: '/uz/boxes' }
      ]
    },
    {
      label: 'Taskin xospisi',
      href: '/uz/taskin',
      items: [
        { label: 'Xospis haqida', href: '/uz/taskin' },
        { label: 'Xospis tadbirlari', href: '/uz/events-in-taskin' }
      ]
    },
    {
      label: 'Yangiliklar',
      href: '/uz/news',
      items: [
        { label: 'Yangiliklar', href: '/uz/news' },
        { label: 'OAV biz haqimizda', href: '/uz/mass-media' },
        { label: 'Video', href: '/uz/video/mass-media' },
        { label: 'Kutubxona', href: '/uz/library' }
      ]
    }
  ]
};

export const TOP_UTIL_LINKS = {
  en: [
    { label: 'FAQ', href: '/en/faq' },
    { label: 'Reports', href: '/en/documents/reports' },
    { label: 'Receipts', href: '/en/receipts' },
    { label: 'Contacts', href: '/en/contacts' }
  ],
  ru: [
    { label: 'FAQ', href: '/ru/faq' },
    { label: 'Отчёты', href: '/ru/documents/reports' },
    { label: 'Поступления', href: '/ru/receipts' },
    { label: 'Контакты', href: '/ru/contacts' }
  ],
  uz: [
    { label: 'FAQ', href: '/uz/faq' },
    { label: 'Hisobotlar', href: '/uz/documents/reports' },
    { label: 'Tushumlar', href: '/uz/receipts' },
    { label: 'Kontaktlar', href: '/uz/contacts' }
  ]
};

export const NAV_GROUPS = NAV_GROUPS_BY_LANG.en;

export const CTA_ITEM = { label: 'Donate', href: '/en/donate' };

export const VSE_O_SMA_NAV_GROUPS = [
  { label: 'На сайт фонда', href: '/ru', items: [] },
  {
    label: 'Медицина',
    href: '/all-sma/',
    items: [
      { label: 'Дыхание', href: '/all-sma/respiration/poddergka/' },
      { label: 'Питание', href: '/all-sma/nutrition/pitanije/' },
      { label: 'Лекарственная терапия', href: '/all-sma/issledovanija/clinical/' },
      { label: 'Неврология', href: '/all-sma/neurology/nevrologiya/' },
      { label: 'Генетика', href: '/all-sma/genetics/genetik/' },
      { label: 'Физическая терапия', href: '/all-sma/traffic/therapy/' },
      { label: 'Педиатрия', href: '/all-sma/pediatrija/privivki-sma/' },
      { label: 'Ортопедия и физическая терапия', href: '/all-sma/traffic/therapy/' },
      { label: 'Психологическая помощь', href: '/all-sma/psychology/life-psychology/' },
      { label: 'Юридическая помощь', href: '/all-sma/ipra/' },
      { label: 'Сопутствующие проблемы', href: '/all-sma/problems/urolog-sma/' }
    ]
  },
  { label: 'Лекарства', href: '/all-sma/issledovanija/', items: [] },
  { label: 'Библиотека', href: '/all-sma/biblioteka/', items: [] },
  {
    label: 'О СМА',
    href: '/all-sma/',
    items: [
      { label: 'Что такое СМА', href: '/all-sma/chto-takoe-sma/' },
      { label: 'Юридическая помощь', href: '/all-sma/ipra/' },
      { label: 'Все материалы о СМА', href: '/all-sma/' }
    ]
  }
];

export const ALL_SMA_QUICK_NAV = [
  { label: 'На главную', href: '/ru', icon: 'home' },
  { label: 'Библиотека', href: '/all-sma/biblioteka/', icon: 'book' },
  { label: 'Лекарства', href: '/all-sma/issledovanija/', icon: 'pill' }
];

export function detectLang(pathname = '/') {
  const p = normPath(pathname);
  if (p === '/uz' || p.startsWith('/uz/')) return 'uz';
  if (p === '/ru' || p.startsWith('/ru/')) return 'ru';
  return 'en';
}

export function getNavSection(pathname = '/', explicitVariant) {
  if (explicitVariant === 'foundation' || explicitVariant === 'all-sma') {
    return explicitVariant;
  }
  if (explicitVariant === 'default') return 'foundation';
  if (explicitVariant === 'vse-o-sma') return 'all-sma';
  return findRouteConfig(pathname).navbarVariant;
}

export function getNavGroups(variant = 'foundation', lang = 'en') {
  if (variant === 'all-sma' || variant === 'vse-o-sma') return VSE_O_SMA_NAV_GROUPS;
  return NAV_GROUPS_BY_LANG[lang] || NAV_GROUPS_BY_LANG.en;
}

export const FOOTER_INFO = {
  phone: '+998 95 888 87 47',
  email: 'info@ezgu-amal.uz',
  factualAddress: 'Tashkent, Arnasoy street 17/1',
  legalAddress: 'Tashkent, Shaykhantakhur district, Labzak massiv, house 1, apt. 47',
  workingHours: 'Mon–Fri, 09:00–18:00',
  socials: [
    { label: 'Telegram', href: 'https://t.me/ezguamalfond' }
  ],
  legalLinks: [
    { label: 'Public offer', path: '/public-offer' },
    { label: 'Payment and refunds', path: '/payment-and-refund' },
    { label: 'Privacy policy', path: '/privacy-policy' }
  ],
  copyright: '© 2017–2026 «EZGU AMAL» Public Foundation. All rights reserved.',
  disclaimer: 'Payments protected by 3-D Secure. A public foundation helping children with oncological and haematological illnesses.'
};

export function findRouteMeta(pathname) {
  const cfg = findRouteConfig(pathname);
  const lang = detectLang(pathname);
  const groups = NAV_GROUPS_BY_LANG[lang] || NAV_GROUPS_BY_LANG.en;
  const group = groups.find((g) => g.label === cfg.groupLabel) || groups[0];
  return {
    title: cfg.title,
    breadcrumb: cfg.breadcrumb,
    navbarVariant: cfg.navbarVariant,
    groupLabel: cfg.groupLabel,
    groupHref: cfg.groupHref,
    siblings: group.items
  };
}
