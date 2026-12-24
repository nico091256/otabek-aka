export const normPath = (p = '/') => {
  const clean = String(p).split('?')[0].split('#')[0].replace(/\/+$/, '');
  return clean || '/';
};

export const ROUTES = [
  // Foundation Home & General Routes (navbarVariant: 'foundation')
  {
    id: 'home',
    path: '/ru',
    title: 'Главная',
    breadcrumb: [{ label: 'Главная' }],
    navbarVariant: 'foundation',
    groupLabel: 'О фонде',
    groupHref: '/fund/'
  },
  {
    id: 'home-uz',
    path: '/uz',
    title: 'Главная',
    breadcrumb: [{ label: 'Главная' }],
    navbarVariant: 'foundation',
    groupLabel: 'О фонде',
    groupHref: '/fund/'
  },
  {
    id: 'home-en',
    path: '/en',
    title: 'Главная',
    breadcrumb: [{ label: 'Главная' }],
    navbarVariant: 'foundation',
    groupLabel: 'О фонде',
    groupHref: '/fund/'
  },
  {
    id: 'fund',
    path: '/fund/',
    title: 'О фонде',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'О фонде' }],
    navbarVariant: 'foundation',
    groupLabel: 'О фонде',
    groupHref: '/fund/'
  },
  {
    id: 'fund-team',
    path: '/fund/komanda/',
    title: 'Наша команда',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'О фонде', href: '/fund/' }, { label: 'Наша команда' }],
    navbarVariant: 'foundation',
    groupLabel: 'О фонде',
    groupHref: '/fund/'
  },
  {
    id: 'fund-help',
    path: '/fund/help/',
    title: 'Помочь',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'О фонде', href: '/fund/' }, { label: 'Помочь' }],
    navbarVariant: 'foundation',
    groupLabel: 'О фонде',
    groupHref: '/fund/'
  },
  {
    id: 'fund-documents',
    path: '/fund/documents/',
    title: 'Документы',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'О фонде', href: '/fund/' }, { label: 'Документы' }],
    navbarVariant: 'foundation',
    groupLabel: 'О фонде',
    groupHref: '/fund/'
  },
  {
    id: 'fund-reports',
    path: '/fund/otchety/',
    title: 'Отчеты',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'О фонде', href: '/fund/' }, { label: 'Отчеты' }],
    navbarVariant: 'foundation',
    groupLabel: 'О фонде',
    groupHref: '/fund/'
  },
  {
    id: 'fund-partners',
    path: '/fund/partnery/',
    title: 'Партнеры',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'О фонде', href: '/fund/' }, { label: 'Партнеры' }],
    navbarVariant: 'foundation',
    groupLabel: 'О фонде',
    groupHref: '/fund/'
  },
  {
    id: 'news',
    path: '/novosti/',
    title: 'Новости',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Новости' }],
    navbarVariant: 'foundation',
    groupLabel: 'О фонде',
    groupHref: '/fund/'
  },
  {
    id: 'fund-contacts',
    path: '/fund/contact/',
    title: 'Контакты и реквизиты',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'О фонде', href: '/fund/' }, { label: 'Контакты' }],
    navbarVariant: 'foundation',
    groupLabel: 'О фонде',
    groupHref: '/fund/'
  },

  // Projects (navbarVariant: 'foundation')
  {
    id: 'projects',
    path: '/proekty/',
    title: 'Проекты',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Проекты' }],
    navbarVariant: 'foundation',
    groupLabel: 'Проекты',
    groupHref: '/proekty/'
  },
  {
    id: 'projects-family-help',
    path: '/proekty/pomoshh-semyam/',
    title: 'Помощь семьям',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Проекты', href: '/proekty/' }, { label: 'Помощь семьям' }],
    navbarVariant: 'foundation',
    groupLabel: 'Проекты',
    groupHref: '/proekty/'
  },
  {
    id: 'projects-clinic',
    path: '/proekty/klinika-sma/',
    title: 'Клиника СМА',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Проекты', href: '/proekty/' }, { label: 'Клиника СМА' }],
    navbarVariant: 'foundation',
    groupLabel: 'Проекты',
    groupHref: '/proekty/'
  },
  {
    id: 'projects-education',
    path: '/proekty/razvitie-i-obuchenie/',
    title: 'Обучение и развитие',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Проекты', href: '/proekty/' }, { label: 'Обучение и развитие' }],
    navbarVariant: 'foundation',
    groupLabel: 'Проекты',
    groupHref: '/proekty/'
  },
  {
    id: 'projects-conference',
    path: '/proekty/konferencija-sma/',
    title: 'Конференция СМА',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Проекты', href: '/proekty/' }, { label: 'Конференция СМА' }],
    navbarVariant: 'foundation',
    groupLabel: 'Проекты',
    groupHref: '/proekty/'
  },
  {
    id: 'projects-registry',
    path: '/proekty/reestr-sma/',
    title: 'Реестр СМА',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Проекты', href: '/proekty/' }, { label: 'Реестр СМА' }],
    navbarVariant: 'foundation',
    groupLabel: 'Проекты',
    groupHref: '/proekty/'
  },

  // Patients (navbarVariant: 'foundation')
  {
    id: 'patients',
    path: '/u-vas-sma/',
    title: 'Пациентам',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Получить помощь' }],
    navbarVariant: 'foundation',
    groupLabel: 'Пациентам',
    groupHref: '/u-vas-sma/'
  },
  {
    id: 'patients-targeted',
    path: '/u-vas-sma/targeted-help/',
    title: 'Адресная помощь',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Получить помощь', href: '/u-vas-sma/' }, { label: 'Адресная помощь' }],
    navbarVariant: 'foundation',
    groupLabel: 'Пациентам',
    groupHref: '/u-vas-sma/'
  },
  {
    id: 'patients-diagnostics',
    path: '/u-vas-sma/diagnostics/',
    title: 'Диагностика',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Получить помощь', href: '/u-vas-sma/' }, { label: 'Диагностика' }],
    navbarVariant: 'foundation',
    groupLabel: 'Пациентам',
    groupHref: '/u-vas-sma/'
  },
  {
    id: 'patients-info',
    path: '/u-vas-sma/information-assistance/',
    title: 'Информационно-консультативная помощь',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Получить помощь', href: '/u-vas-sma/' }, { label: 'Информационно-консультативная помощь' }],
    navbarVariant: 'foundation',
    groupLabel: 'Пациентам',
    groupHref: '/u-vas-sma/'
  },
  {
    id: 'patients-hotline',
    path: '/pomoshh-semjam/hotline/',
    title: 'Юридическая служба по лекарственной терапии',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Новости', href: '/novosti/' }, { label: 'Юридическая служба по лекарственной терапии' }],
    navbarVariant: 'foundation',
    groupLabel: 'Пациентам',
    groupHref: '/u-vas-sma/'
  },
  {
    id: 'patients-legalaid',
    path: '/u-vas-sma/legalaid/',
    title: 'Юридическая помощь',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Получить помощь', href: '/u-vas-sma/' }, { label: 'Юридическая помощь' }],
    navbarVariant: 'foundation',
    groupLabel: 'Пациентам',
    groupHref: '/u-vas-sma/'
  },
  {
    id: 'patients-pulse',
    path: '/pulsoximetriya/',
    title: 'Ночная пульсоксиметрия',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Ночная пульсоксиметрия' }],
    navbarVariant: 'foundation',
    groupLabel: 'Пациентам',
    groupHref: '/u-vas-sma/'
  },
  {
    id: 'patients-reserve',
    path: '/u-vas-sma/reservnoe-oborudovanie/',
    title: 'Резервное респираторное оборудование',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Получить помощь', href: '/u-vas-sma/' }, { label: 'Резервное респираторное оборудование' }],
    navbarVariant: 'foundation',
    groupLabel: 'Пациентам',
    groupHref: '/u-vas-sma/'
  },

  // Families (navbarVariant: 'foundation')
  {
    id: 'families-life',
    path: '/history/zhizn-so-sma/',
    title: 'Жизнь со СМА',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Наши семьи', href: '/nujna-pomosh/' }, { label: 'Жизнь со СМА' }],
    navbarVariant: 'foundation',
    groupLabel: 'Наши семьи',
    groupHref: '/nujna-pomosh/'
  },
  {
    id: 'families-help-needed',
    path: '/nujna-pomosh/',
    title: 'Нужна помощь',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Нужна помощь' }],
    navbarVariant: 'foundation',
    groupLabel: 'Наши семьи',
    groupHref: '/nujna-pomosh/'
  },
  {
    id: 'families-helped',
    path: '/nashi-semi/my-pomogli/',
    title: 'Вы помогли',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Наши семьи', href: '/nujna-pomosh/' }, { label: 'Вы помогли' }],
    navbarVariant: 'foundation',
    groupLabel: 'Наши семьи',
    groupHref: '/nujna-pomosh/'
  },

  // "Все о СМА" Section Routes (navbarVariant: 'all-sma')
  {
    id: 'all-sma-home',
    path: '/all-sma/',
    title: 'Все о СМА',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Все о СМА' }],
    navbarVariant: 'all-sma',
    groupLabel: 'Все о СМА',
    groupHref: '/all-sma/'
  },
  {
    id: 'all-sma-medicines',
    path: '/all-sma/issledovanija/',
    title: 'Лекарства',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Все о СМА', href: '/all-sma/' }, { label: 'Лекарства' }],
    navbarVariant: 'all-sma',
    groupLabel: 'Все о СМА',
    groupHref: '/all-sma/'
  },
  {
    id: 'all-sma-clinical',
    path: '/all-sma/issledovanija/clinical/',
    title: 'Лекарственная терапия',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Все о СМА', href: '/all-sma/' }, { label: 'Исследования', href: '/all-sma/issledovanija/' }, { label: 'Лекарственная терапия' }],
    navbarVariant: 'all-sma',
    groupLabel: 'Все о СМА',
    groupHref: '/all-sma/'
  },
  {
    id: 'all-sma-science-news',
    path: '/all-sma/issledovanija/novosti-nauki-i-mediciny/',
    title: 'Новости науки и медицины',
    breadcrumb: [
      { label: 'Главная', href: '/ru' },
      { label: 'Все о СМА', href: '/all-sma/' },
      { label: 'Исследования', href: '/all-sma/issledovanija/' },
      { label: 'Новости науки и медицины' }
    ],
    navbarVariant: 'all-sma',
    groupLabel: 'Все о СМА',
    groupHref: '/all-sma/'
  },
  {
    id: 'all-sma-what-is',
    path: '/all-sma/chto-takoe-sma/',
    title: 'Что такое СМА',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Все о СМА', href: '/all-sma/' }, { label: 'Что такое СМА' }],
    navbarVariant: 'all-sma',
    groupLabel: 'Все о СМА',
    groupHref: '/all-sma/'
  },
  {
    id: 'all-sma-genetics',
    path: '/all-sma/genetics/genetik/',
    title: 'Генетика',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Все о СМА', href: '/all-sma/' }, { label: 'Генетика' }],
    navbarVariant: 'all-sma',
    groupLabel: 'Все о СМА',
    groupHref: '/all-sma/'
  },
  {
    id: 'all-sma-neurology',
    path: '/all-sma/neurology/nevrologiya/',
    title: 'Неврология',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Все о СМА', href: '/all-sma/' }, { label: 'Неврология' }],
    navbarVariant: 'all-sma',
    groupLabel: 'Все о СМА',
    groupHref: '/all-sma/'
  },
  {
    id: 'all-sma-respiration',
    path: '/all-sma/respiration/poddergka/',
    title: 'Дыхание',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Все о СМА', href: '/all-sma/' }, { label: 'Дыхание' }],
    navbarVariant: 'all-sma',
    groupLabel: 'Все о СМА',
    groupHref: '/all-sma/'
  },
  {
    id: 'all-sma-nutrition',
    path: '/all-sma/nutrition/pitanije/',
    title: 'Питание',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Все о СМА', href: '/all-sma/' }, { label: 'Питание' }],
    navbarVariant: 'all-sma',
    groupLabel: 'Все о СМА',
    groupHref: '/all-sma/'
  },
  {
    id: 'all-sma-pediatrics',
    path: '/all-sma/pediatrija/privivki-sma/',
    title: 'Педиатрия',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Все о СМА', href: '/all-sma/' }, { label: 'Педиатрия' }],
    navbarVariant: 'all-sma',
    groupLabel: 'Все о СМА',
    groupHref: '/all-sma/'
  },
  {
    id: 'all-sma-therapy',
    path: '/all-sma/traffic/therapy/',
    title: 'Ортопедия и физическая терапия',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Все о СМА', href: '/all-sma/' }, { label: 'Ортопедия и физическая терапия' }],
    navbarVariant: 'all-sma',
    groupLabel: 'Все о СМА',
    groupHref: '/all-sma/'
  },
  {
    id: 'all-sma-psychology',
    path: '/all-sma/psychology/life-psychology/',
    title: 'Психологическая помощь',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Все о СМА', href: '/all-sma/' }, { label: 'Психологическая помощь' }],
    navbarVariant: 'all-sma',
    groupLabel: 'Все о СМА',
    groupHref: '/all-sma/'
  },
  {
    id: 'all-sma-ipra',
    path: '/all-sma/ipra/',
    title: 'Юридическая помощь',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Все о СМА', href: '/all-sma/' }, { label: 'Юридическая помощь' }],
    navbarVariant: 'all-sma',
    groupLabel: 'Все о СМА',
    groupHref: '/all-sma/'
  },
  {
    id: 'all-sma-problems',
    path: '/all-sma/problems/urolog-sma/',
    title: 'Сопутствующие проблемы',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Все о СМА', href: '/all-sma/' }, { label: 'Сопутствующие проблемы' }],
    navbarVariant: 'all-sma',
    groupLabel: 'Все о СМА',
    groupHref: '/all-sma/'
  },
  {
    id: 'all-sma-library',
    path: '/all-sma/biblioteka/',
    title: 'Библиотека',
    breadcrumb: [{ label: 'Главная', href: '/ru' }, { label: 'Все о СМА', href: '/all-sma/' }, { label: 'Библиотека' }],
    navbarVariant: 'all-sma',
    groupLabel: 'Все о СМА',
    groupHref: '/all-sma/'
  }
];

export function findRouteConfig(pathname = '/') {
  const target = normPath(pathname);
  const exact = ROUTES.find((r) => normPath(r.path) === target);
  if (exact) return exact;

  const isAllSma = target === '/all-sma' || target.startsWith('/all-sma/');
  return {
    id: 'fallback',
    path: target,
    title: isAllSma ? 'Все о СМА' : 'Страница фонда',
    breadcrumb: isAllSma
      ? [{ label: 'Главная', href: '/ru' }, { label: 'Все о СМА', href: '/all-sma/' }]
      : [{ label: 'Главная', href: '/ru' }, { label: 'О фонде', href: '/fund/' }],
    navbarVariant: isAllSma ? 'all-sma' : 'foundation',
    groupLabel: isAllSma ? 'Все о СМА' : 'О фонде',
    groupHref: isAllSma ? '/all-sma/' : '/fund/'
  };
}
