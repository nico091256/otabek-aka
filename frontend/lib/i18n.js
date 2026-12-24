export const LANGS = ['uz', 'ru', 'en'];

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3001';

export const CATEGORIES = {
  yangilik: { icon: '📰', color: 'blue', uz: 'Yangilik', ru: 'Новости' },
  hisobot: { icon: '📊', color: 'green', uz: 'Hisobot', ru: 'Отчёт' },
  tarix: { icon: '💛', color: 'purple', uz: 'Muvaffaqiyat tarixi', ru: 'История успеха' }
};export const catMeta = (c) => CATEGORIES[c] || { icon: '📄', color: 'blue', uz: c, ru: c };

export const t = {
  en: {
    site: 'Ezgu Amal',
    tagline: 'Helping children with oncological and haematological illnesses',
    h2Text: 'The Ezgu Amal public charitable foundation helps children in Uzbekistan with oncological and haematological illnesses — treatment, medication and support for their families.'
  },
  uz: {
    site: 'Gripp.uz', tagline: 'Gripp va ARVI bo\'yicha tibbiy portal',
    home: 'Bosh sahifa', test: 'Xavf testi', ask: 'Savol berish', faqNav: 'Savol-javob',
    badge: 'Mavsumiy gripp 2026',
    heroTitle: 'Gripp va ARVIdan o\'zingizni va yaqinlaringizni asrang',
    heroText: 'Belgilari, yuqish yo\'llari va oldini olish bo\'yicha ishonchli, tushunarli ma\'lumotlar — bir joyda.',
    takeTest: 'Xavf testini topshirish', checkSymptoms: 'Belgilarni tekshirish',
    stat1: 'maqola', stat2: 'til', stat3: 'bepul',
    tipsTitle: 'Tez maslahatlar',
    tips: [
      { i: '🧼', t: 'Qo\'l yuvish', d: 'Sovun bilan kamida 20 soniya' },
      { i: '💉', t: 'Emlanish', d: 'Har yili kuzda gripp vaksinasi' },
      { i: '🪟', t: 'Shamollatish', d: 'Xonani kuniga bir necha marta' },
      { i: '🏡', t: 'Uyda qoling', d: 'Kasal bo\'lsangiz boshqalarga yuqtirmang' }
    ],
    articles: 'Maqolalar', read: 'Batafsil o\'qish', back: '← Orqaga',
    minRead: 'daqiqa o\'qiladi', search: 'Maqola qidirish…', all: 'Barchasi', nothing: 'Hech narsa topilmadi',
    disclaimer: 'Sayt ma\'lumotlari umumiy xarakterga ega va shifokor maslahatini almashtirmaydi.',
    // checker
    scTitle: 'Tezkor simptomlar tekshiruvi', scSub: 'Sizda qaysi belgilar bor? Barchasini belgilang.',
    scResult: 'Ehtimoliy natija', scFlu: 'Gripp', scArvi: 'ARVI (shamollash)', scNone: 'Belgilarni tanlang',
    scNote: 'Bu aniq tashxis emas. Ahvol yomonlashsa, shifokorga murojaat qiling.',
    scReset: 'Tozalash',
    symptoms: {
      fever: 'Yuqori isitma (38°C dan yuqori)', sudden: 'Kasallik birdan boshlandi', aches: 'Mushak va bo\'g\'im og\'rig\'i',
      headache: 'Kuchli bosh og\'rig\'i', drycough: 'Quruq yo\'tal', sore: 'Tomoq og\'rig\'i',
      runny: 'Burun bitishi / oqishi', sneeze: 'Aksirish', fatigue: 'Qattiq holsizlik', breath: 'Nafas qisishi / ko\'krakda og\'riq'
    },
    scEmergency: 'Nafas qisishi xavfli belgi! Darhol 103 ga qo\'ng\'iroq qiling.',
    // red flags
    rfTitle: 'Zudlik bilan 103 (Tez yordam) chaqiring',
    rfList: ['Nafas qisishi yoki nafas olish qiyinligi', 'Harorat 39,5°C dan tushmasligi yoki 3 kundan ortiq davom etishi', 'Ko\'krakda og\'riq yoki bosim', 'Ongning buzilishi, tutqanoq', 'Lab va teri ko\'karishi', 'Suyuqlik icholmaslik, siyishning keskin kamayishi'],
    rfCall: '103 ga qo\'ng\'iroq',
    // sections
    mapTitle: 'Emlash punktlari', mapText: 'Yaqin atrofdagi poliklinika yoki emlash markazini xaritadan qidiring. Emlash jadvalini poliklinikangizdan aniqlashtiring.',
    mapBtn: 'Xaritada qidirish',
    statsTitle: 'Mavsumiy kasallanish', statsNote: 'Namunaviy (demo) ma\'lumot — rasmiy statistika bilan almashtiriladi.',
    months: ['Sen', 'Okt', 'Noy', 'Dek', 'Yan', 'Fev', 'Mar', 'Apr'],
    faqTitle: 'Ko\'p beriladigan savollar',
    faq: [
      { q: 'Gripp va ARVI o\'rtasida qanday farq bor?', a: 'Gripp keskin boshlanadi, yuqori harorat, kuchli holsizlik va mushak og\'rig\'i bilan kechadi. ARVI sekinroq rivojlanadi, asosan burun bitishi va tomoq og\'rig\'i bilan.' },
      { q: 'Gripp vaksinasi qachon olinadi?', a: 'Eng yaxshi vaqt — kuz (sentyabr–noyabr), mavsum boshlanishidan oldin. Vaksina har yili yangilanadi.' },
      { q: 'Antibiotik ichsam bo\'ladimi?', a: 'Yo\'q. Antibiotiklar viruslarga ta\'sir qilmaydi. Faqat shifokor bakterial asorat aniqlasa yozadi.' },
      { q: 'Necha kun kasal odam yuqumli?', a: 'Odatda belgilar boshlanishidan 1 kun oldin va kasallikning dastlabki 5–7 kunida.' },
      { q: 'Qachon ishga/maktabga qaytish mumkin?', a: 'Harorat dori ichmasdan kamida 24 soat normal bo\'lib, ahvol yaxshilangandan keyin.' }
    ],
    // article
    reviewedBy: 'Terapevt shifokor tomonidan tekshirilgan', pending: 'Shifokor tasdig\'i kutilmoqda', updated: 'Yangilangan', share: 'Ulashish',
    related: 'Boshqa maqolalar',
    // test
    testTitle: 'Kasallanish xavfini baholash', yes: 'Ha', no: 'Yo\'q', result: 'Natija', calc: 'Natijani ko\'rish', again: 'Qayta topshirish',
    level: { low: 'Past xavf. Profilaktika qoidalariga rioya qilishda davom eting.', medium: 'O\'rtacha xavf. Gigiyena va emlashga ko\'proq e\'tibor bering.', high: 'Yuqori xavf. Emlanish va profilaktika choralarini zudlik bilan kuchaytiring, kerak bo\'lsa shifokorga murojaat qiling.' },
    askTitle: 'Shifokorga savol', name: 'Ismingiz', contact: 'Telefon yoki email', message: 'Savolingiz', send: 'Yuborish', sent: 'Rahmat! Savolingiz qabul qilindi.', error: 'Xatolik yuz berdi',
    theme: 'Mavzu'
  },
  ru: {
    site: 'Gripp.uz', tagline: 'Медицинский портал о гриппе и ОРВИ',
    home: 'Главная', test: 'Тест на риск', ask: 'Задать вопрос', faqNav: 'Вопросы',
    badge: 'Сезонный грипп 2026',
    heroTitle: 'Защитите себя и близких от гриппа и ОРВИ',
    heroText: 'Достоверная и понятная информация о симптомах, путях заражения и профилактике — в одном месте.',
    takeTest: 'Пройти тест на риск', checkSymptoms: 'Проверить симптомы',
    stat1: 'статей', stat2: 'языка', stat3: 'бесплатно',
    tipsTitle: 'Быстрые советы',
    tips: [
      { i: '🧼', t: 'Мытьё рук', d: 'С мылом не менее 20 секунд' },
      { i: '💉', t: 'Вакцинация', d: 'Прививка от гриппа каждую осень' },
      { i: '🪟', t: 'Проветривание', d: 'Несколько раз в день' },
      { i: '🏡', t: 'Оставайтесь дома', d: 'Не заражайте других при болезни' }
    ],
    articles: 'Статьи', read: 'Читать далее', back: '← Назад',
    minRead: 'мин. чтения', search: 'Поиск статей…', all: 'Все', nothing: 'Ничего не найдено',
    disclaimer: 'Информация на сайте носит общий характер и не заменяет консультацию врача.',
    scTitle: 'Быстрая проверка симптомов', scSub: 'Какие симптомы у вас есть? Отметьте все.',
    scResult: 'Вероятный результат', scFlu: 'Грипп', scArvi: 'ОРВИ (простуда)', scNone: 'Выберите симптомы',
    scNote: 'Это не диагноз. При ухудшении состояния обратитесь к врачу.',
    scReset: 'Сбросить',
    symptoms: {
      fever: 'Высокая температура (выше 38°C)', sudden: 'Болезнь началась внезапно', aches: 'Боль в мышцах и суставах',
      headache: 'Сильная головная боль', drycough: 'Сухой кашель', sore: 'Боль в горле',
      runny: 'Заложенность носа / насморк', sneeze: 'Чихание', fatigue: 'Сильная слабость', breath: 'Одышка / боль в груди'
    },
    scEmergency: 'Одышка — опасный признак! Немедленно звоните 103.',
    rfTitle: 'Срочно вызывайте 103 (Скорая помощь)',
    rfList: ['Одышка или затруднённое дыхание', 'Температура выше 39,5°C не снижается или держится более 3 дней', 'Боль или давление в груди', 'Спутанность сознания, судороги', 'Синюшность губ и кожи', 'Невозможность пить, резкое уменьшение мочи'],
    rfCall: 'Позвонить 103',
    mapTitle: 'Пункты вакцинации', mapText: 'Найдите ближайшую поликлинику или центр вакцинации на карте. График прививок уточняйте в своей поликлинике.',
    mapBtn: 'Искать на карте',
    statsTitle: 'Сезонная заболеваемость', statsNote: 'Примерные (демо) данные — будут заменены официальной статистикой.',
    months: ['Сен', 'Окт', 'Ноя', 'Дек', 'Янв', 'Фев', 'Мар', 'Апр'],
    faqTitle: 'Частые вопросы',
    faq: [
      { q: 'Чем грипп отличается от ОРВИ?', a: 'Грипп начинается остро, с высокой температурой, сильной слабостью и ломотой. ОРВИ развивается медленнее, в основном с заложенностью носа и болью в горле.' },
      { q: 'Когда делать прививку от гриппа?', a: 'Лучшее время — осень (сентябрь–ноябрь), до начала сезона. Вакцина обновляется каждый год.' },
      { q: 'Можно ли пить антибиотики?', a: 'Нет. Антибиотики не действуют на вирусы. Их назначает врач только при бактериальных осложнениях.' },
      { q: 'Сколько дней больной заразен?', a: 'Обычно за 1 день до появления симптомов и в первые 5–7 дней болезни.' },
      { q: 'Когда можно вернуться на работу/в школу?', a: 'Когда температура нормальная без лекарств не менее 24 часов и состояние улучшилось.' }
    ],
    reviewedBy: 'Проверено врачом-терапевтом', pending: 'Ожидает проверки врача', updated: 'Обновлено', share: 'Поделиться',
    related: 'Другие статьи',
    testTitle: 'Оценка риска заболеть', yes: 'Да', no: 'Нет', result: 'Результат', calc: 'Узнать результат', again: 'Пройти заново',
    level: { low: 'Низкий риск. Продолжайте соблюдать профилактику.', medium: 'Средний риск. Уделите больше внимания гигиене и вакцинации.', high: 'Высокий риск. Срочно усильте меры профилактики, при необходимости обратитесь к врачу.' },
    askTitle: 'Вопрос врачу', name: 'Ваше имя', contact: 'Телефон или email', message: 'Ваш вопрос', send: 'Отправить', sent: 'Спасибо! Ваш вопрос принят.', error: 'Произошла ошибка',
    theme: 'Тема'
  }
};

// ===== Xayriya fondi (bolalarni davolash) — matnlar =====
Object.assign(t.uz, {
  site: 'Ezgu Amal Fondi', tagline: 'Bolalarni davolash xayriya fondi',
  home: 'Bosh sahifa', test: 'Fond haqida', ask: 'Murojaat', faqNav: 'Savol-javob',
  badge: 'Har bir bola hayotga haqli',
  heroTitle: 'Og\'ir kasal bolalarni davolashga birga yordam beraylik',
  heroText: 'Fond xayriyalar hisobidan bolalarning operatsiya, dori-darmon va reabilitatsiya xarajatlarini qoplaydi. Har bir hisobot ochiq.',
  takeTest: 'Xayriya qilish', checkSymptoms: 'Yordam so\'rash',
  stat1: 'hisobot / maqola', stat2: 'til', stat3: 'shaffof',
  tipsTitle: 'Qanday yordam berish mumkin',
  tips: [
    { i: '💝', t: 'Pul o\'tkazmasi', d: 'Karta yoki bank orqali xayriya' },
    { i: '🏥', t: 'Davolanish', d: 'Operatsiya va dori xarajatlari' },
    { i: '🤝', t: 'Volontyorlik', d: 'Fond faoliyatida qatnashing' },
    { i: '📢', t: 'Tarqating', d: 'Ijtimoiy tarmoqda ulashing' }
  ],
  articles: 'Yangiliklar va hisobotlar',
  guideTitle: 'Fond bilan 3 qadam',
  guide: [
    { q: 'Yordam bermoqchimisiz?', a: 'Xayriya qilish', href: '#donate' },
    { q: 'Farzandingizga yordam kerakmi?', a: 'Ariza qoldirish', href: 'ASK' },
    { q: 'Mablag\' qayerga ketdi?', a: 'Hisobotlar', href: '#articles' }
  ],
  donateTitle: 'Xayriya rekvizitlari',
  donateText: 'Quyidagi rekvizitlar orqali istalgan summani o\'tkazishingiz mumkin. Rekvizitlar admin panel orqali yangilanadi.',
  donateCard: 'Karta raqami: 0000 0000 0000 0000', donateOwner: 'Qabul qiluvchi: «Ezgu Amal» xayriya fondi',
  statsTitle: 'Yig\'ilgan mablag\'lar (demo)', statsNote: 'Namunaviy ma\'lumot — rasmiy hisobot bilan almashtiriladi.',
  faqTitle: 'Ko\'p beriladigan savollar',
  faq: [
    { q: 'Xayriya qayerga sarflanadi?', a: 'To\'liq bolalarning davolanishiga: operatsiya, dori-darmon, reabilitatsiya. Har oy hisobot e\'lon qilinadi.' },
    { q: 'Yordam so\'rash uchun nima kerak?', a: 'Shifokor xulosasi, shaxsiy hujjatlar va bog\'lanish telefoni. Ariza "Murojaat" bo\'limi orqali yuboriladi.' },
    { q: 'Xayriyani qanday tekshirsam bo\'ladi?', a: 'Har bir bolaga sarflangan mablag\' hisobotlar bo\'limida chek va xulosalar bilan e\'lon qilinadi.' }
  ],
  disclaimer: 'Fond xayriya asosida ishlaydi. Barcha hisobotlar ochiq e\'lon qilinadi.',
  askTitle: 'Yordam so\'rab murojaat', message: 'Murojaat matni (bola holati, tashxis)'
});
Object.assign(t.ru, {
  site: 'Фонд «Эзгу амал»', tagline: 'Благотворительный фонд лечения детей',
  home: 'Главная', test: 'О фонде', ask: 'Обращение', faqNav: 'Вопросы',
  badge: 'Каждый ребёнок имеет право на жизнь',
  heroTitle: 'Давайте вместе поможем лечению тяжелобольных детей',
  heroText: 'Фонд за счёт пожертвований покрывает расходы на операции, лекарства и реабилитацию детей. Все отчёты открыты.',
  takeTest: 'Пожертвовать', checkSymptoms: 'Попросить помощь',
  stat1: 'отчётов / статей', stat2: 'языка', stat3: 'прозрачно',
  tipsTitle: 'Как помочь',
  tips: [
    { i: '💝', t: 'Перевод', d: 'Пожертвование картой или через банк' },
    { i: '🏥', t: 'Лечение', d: 'Операции и лекарства' },
    { i: '🤝', t: 'Волонтёрство', d: 'Участвуйте в работе фонда' },
    { i: '📢', t: 'Расскажите', d: 'Поделитесь в соцсетях' }
  ],
  articles: 'Новости и отчёты',
  guideTitle: '3 шага с фондом',
  guide: [
    { q: 'Хотите помочь?', a: 'Пожертвовать', href: '#donate' },
    { q: 'Нужна помощь ребёнку?', a: 'Оставить заявку', href: 'ASK' },
    { q: 'Куда ушли средства?', a: 'Отчёты', href: '#articles' }
  ],
  donateTitle: 'Реквизиты для пожертвований',
  donateText: 'Вы можете перевести любую сумму по реквизитам ниже. Реквизиты обновляются через админ-панель.',
  donateCard: 'Номер карты: 0000 0000 0000 0000', donateOwner: 'Получатель: благотворительный Фонд «Эзгу амал»',
  statsTitle: 'Собранные средства (демо)', statsNote: 'Примерные данные — будут заменены официальным отчётом.',
  faqTitle: 'Частые вопросы',
  faq: [
    { q: 'На что тратятся пожертвования?', a: 'Полностью на лечение детей: операции, лекарства, реабилитация. Отчёт публикуется каждый месяц.' },
    { q: 'Что нужно для обращения за помощью?', a: 'Заключение врача, документы и телефон. Заявка отправляется через раздел «Обращение».' },
    { q: 'Как проверить пожертвования?', a: 'Расходы на каждого ребёнка публикуются в отчётах с чеками и заключениями.' }
  ],
  disclaimer: 'Фонд работает на благотворительной основе. Все отчёты публикуются открыто.',
  askTitle: 'Обращение за помощью', message: 'Текст обращения (состояние ребёнка, диагноз)'
});




// ===== Ezgu Amal v2: bolalar kartochkalari, ta'sir, ishonch =====
Object.assign(t.uz, {
  navChildren: 'Bolalar', navNews: 'Yangiliklar', navDonate: 'Xayriya qilish',
  cur: 'so‘m', yearsOld: 'yosh',
  h2Title: 'Har bir xayriya — bir bolaning kelajagi',
  h2Text: 'Ezgu Amal fondi og‘ir kasal bolalarni davolash uchun mablag‘ yig‘adi. Siz yordam bergan har bir so‘m shaffof hisobotda ko‘rinadi.',
  seeChildren: 'Bolalarga yordam berish',
  impactTitle: 'Birgalikda erishganlarimiz', impactHelped: 'davolangan bola', impactSpent: 'so‘m davolanishga sarflandi', impactActive: 'bola yordam kutmoqda',
  impactNote: '100% xayriya bolaning davolanishiga yo‘naltiriladi.',
  howTitle: 'Yordamingiz qanday ishlaydi',
  how: [
    { t: 'Ariza va hujjatlar', d: 'Ota-onalar tibbiy xulosalarni topshiradi, fond ularni tekshiradi.' },
    { t: 'Kartochka e’lon qilinadi', d: 'Bolaning tashxisi, klinika va kerakli summa ochiq ko‘rsatiladi.' },
    { t: 'Mablag‘ yig‘iladi', d: 'Siz va boshqa xayrixohlar kartochka orqali yordam beradi.' },
    { t: 'Klinikaga o‘tkaziladi', d: 'Pul to‘g‘ridan-to‘g‘ri klinikaga o‘tkaziladi, chek e’lon qilinadi.' }
  ],
  childrenTitle: 'Yordam kutayotgan bolalar', childrenSub: 'Har bir kartochka — haqiqiy tibbiy hujjatlar bilan tasdiqlangan.',
  allChildren: 'Barcha bolalar →', fAll: 'Barchasi', fActive: 'Yordam kerak', fUrgent: 'Shoshilinch', fFunded: 'Yig‘ildi',
  urgent: 'Shoshilinch', funded: 'Maqsad bajarildi', demo: 'Namuna',
  raised: 'yig‘ildi', ofGoal: 'maqsad', left: 'qoldi', help: 'Yordam berish', readStory: 'Batafsil',
  childBack: '← Barcha bolalar', story: 'Bola haqida', share: 'Ulashish',
  donateFor: 'Shu bolaga yordam berish', donateHint: 'To‘lov izohiga bolaning ismini yozing:',
  copy: 'Nusxalash', copied: 'Nusxalandi ✓', cardL: 'Karta raqami', ownerL: 'Qabul qiluvchi', phoneL: 'Telefon',
  payOnline: 'Onlayn to‘lash',
  trustTitle: 'Nima uchun bizga ishonish mumkin',
  trust: [
    { i: '🧾', t: 'Chek va hisobotlar', d: 'Har bir to‘lov uchun chek e’lon qilinadi.' },
    { i: '🏥', t: 'Klinikaga to‘g‘ridan-to‘g‘ri', d: 'Pul oilaga emas, davolash muassasasiga o‘tkaziladi.' },
    { i: '📄', t: 'Tasdiqlangan hujjatlar', d: 'Faqat shifokor xulosasi bor bolalar kartochkasi joylanadi.' }
  ],
  ctaTitle: 'Bugun bir bolaning hayotini o‘zgartiring', ctaText: 'Kichik xayriya ham katta umid beradi.',
  newsSub: 'Fond faoliyati, hisobotlar va muvaffaqiyat tarixlari.',
  contactTitle: 'Aloqa', footerAbout: 'Og‘ir kasal bolalarni davolashga yordam beruvchi xayriya fondi.',
  askTitle: 'Yordam so‘rab murojaat', askNote: 'Arizangiz ko‘rib chiqiladi va siz bilan bog‘lanamiz.',
  noChildren: 'Hozircha kartochkalar yo‘q'
});
Object.assign(t.ru, {
  navChildren: 'Дети', navNews: 'Новости', navDonate: 'Пожертвовать',
  cur: 'сум', yearsOld: 'лет',
  h2Title: 'Каждое пожертвование — будущее ребёнка',
  h2Text: 'Фонд «Эзгу амал» собирает средства на лечение тяжелобольных детей. Каждый ваш сум виден в открытом отчёте.',
  seeChildren: 'Помочь детям',
  impactTitle: 'Чего мы достигли вместе', impactHelped: 'вылеченных детей', impactSpent: 'сум потрачено на лечение', impactActive: 'детей ждут помощи',
  impactNote: '100% пожертвований направляется на лечение ребёнка.',
  howTitle: 'Как работает ваша помощь',
  how: [
    { t: 'Заявка и документы', d: 'Родители передают медзаключения, фонд их проверяет.' },
    { t: 'Публикация карточки', d: 'Диагноз, клиника и нужная сумма указываются открыто.' },
    { t: 'Сбор средств', d: 'Вы и другие неравнодушные помогаете через карточку.' },
    { t: 'Перевод в клинику', d: 'Деньги переводятся напрямую клинике, чек публикуется.' }
  ],
  childrenTitle: 'Дети, ждущие помощи', childrenSub: 'Каждая карточка подтверждена реальными медицинскими документами.',
  allChildren: 'Все дети →', fAll: 'Все', fActive: 'Нужна помощь', fUrgent: 'Срочно', fFunded: 'Собрано',
  urgent: 'Срочно', funded: 'Цель достигнута', demo: 'Пример',
  raised: 'собрано', ofGoal: 'цель', left: 'осталось', help: 'Помочь', readStory: 'Подробнее',
  childBack: '← Все дети', story: 'О ребёнке', share: 'Поделиться',
  donateFor: 'Помочь этому ребёнку', donateHint: 'В комментарии к платежу укажите имя ребёнка:',
  copy: 'Копировать', copied: 'Скопировано ✓', cardL: 'Номер карты', ownerL: 'Получатель', phoneL: 'Телефон',
  payOnline: 'Оплатить онлайн',
  trustTitle: 'Почему нам можно доверять',
  trust: [
    { i: '🧾', t: 'Чеки и отчёты', d: 'По каждому платежу публикуется чек.' },
    { i: '🏥', t: 'Напрямую в клинику', d: 'Деньги переводятся лечебному учреждению, а не семье.' },
    { i: '📄', t: 'Подтверждённые документы', d: 'Публикуются только дети с заключением врача.' }
  ],
  ctaTitle: 'Измените жизнь ребёнка сегодня', ctaText: 'Даже небольшое пожертвование дарит большую надежду.',
  newsSub: 'Деятельность фонда, отчёты и истории успеха.',
  contactTitle: 'Контакты', footerAbout: 'Благотворительный фонд помощи в лечении тяжелобольных детей.',
  askTitle: 'Обращение за помощью', askNote: 'Заявка будет рассмотрена, мы свяжемся с вами.',
  noChildren: 'Пока нет карточек'
});

// ===== v3: iliq, ishonchli, konversiyaga yo'naltirilgan =====
Object.assign(t.uz, {
  badge: 'Har bir bola hayotga haqli',
  h2Title: 'Bir bolaga hayot sovg‘a qiling',
  h2Text: 'Og‘ir kasal bolalarning davolanishi uchun mablag‘ yig‘amiz. Pul to‘g‘ridan-to‘g‘ri klinikaga o‘tkaziladi, har bir to‘lovga chek e’lon qilinadi.',
  qdTitle: 'Hoziroq yordam bering', qdSub: 'Summani tanlang va qulay to‘lov usulini bosing', qdOther: 'Boshqa summa', qdCard: 'Karta orqali o‘tkazish', qdNoLink: 'Onlayn to‘lov tez orada ulanadi — karta rekvizitlaridan foydalaning.',
  heroPill: 'yig‘ildi', heroPillCta: 'Yordam berish',
  adv: [
    { i: '🔍', t: '100% shaffof tizim', d: 'Har bir to‘lov uchun chek va hisobot ochiq e’lon qilinadi.' },
    { i: '🏥', t: 'Klinika bilan to‘g‘ridan-to‘g‘ri', d: 'Mablag‘ oilaga emas, davolash muassasasi hisobiga o‘tkaziladi.' },
    { i: '📅', t: 'Har oy hisobot', d: 'Yig‘ilgan va sarflangan mablag‘ barchaga ko‘rinadi.' }
  ],
  bento: {
    title: 'Ishonch — bizning asosiy qadriyatimiz',
    docTitle: 'Tibbiy xulosa', docSub: 'Har bir kartochkada shifokor xulosasi va klinika hisobi ochiq ko‘rsatiladi.', docSample: 'Namuna ko‘rinish',
    docLines: ['Bemor: ● ● ● ● ●', 'Tashxis: ● ● ● ● ● ● ●', 'Klinika: ● ● ● ● ●', 'Kerakli summa: ● ● ● ● ●'], verified: 'Tasdiqlangan',
    flowTitle: 'Pul qayerga boradi?', flowYou: 'Siz', flowFund: 'Fond', flowClinic: 'Klinika', flowD: 'Mablag‘ to‘g‘ridan-to‘g‘ri klinika hisobiga o‘tkaziladi — oraliq qo‘llar yo‘q.',
    repTitle: 'Ochiq hisobotlar', repD: 'Oylik hisobotni ko‘ring: yig‘ilgan, sarflangan, yordam olgan bolalar.', repBtn: 'Hisobotlarni ko‘rish',
    big: '100%', bigD: 'xayriya bolaning davolanishiga yo‘naltiriladi'
  },
  viewDocs: 'Hujjatlarni ko‘rish', docsTitle: 'Tibbiy hujjatlar', close: 'Yopish ✕',
  ctaTitle: 'Bugun bir bolaning hayotini o‘zgartiring'
});
Object.assign(t.ru, {
  badge: 'Каждый ребёнок имеет право на жизнь',
  h2Title: 'Подарите ребёнку жизнь',
  h2Text: 'Мы собираем средства на лечение тяжелобольных детей. Деньги переводятся напрямую клинике, по каждому платежу публикуется чек.',
  qdTitle: 'Помогите прямо сейчас', qdSub: 'Выберите сумму и удобный способ оплаты', qdOther: 'Другая сумма', qdCard: 'Перевод на карту', qdNoLink: 'Онлайн-оплата скоро будет подключена — используйте реквизиты карты.',
  heroPill: 'собрано', heroPillCta: 'Помочь',
  adv: [
    { i: '🔍', t: '100% прозрачная система', d: 'По каждому платежу публикуются чек и отчёт.' },
    { i: '🏥', t: 'Напрямую с клиникой', d: 'Средства переводятся на счёт лечебного учреждения, а не семье.' },
    { i: '📅', t: 'Ежемесячный отчёт', d: 'Собранные и потраченные средства видны всем.' }
  ],
  bento: {
    title: 'Доверие — наша главная ценность',
    docTitle: 'Медицинское заключение', docSub: 'В каждой карточке открыто показаны заключение врача и счёт клиники.', docSample: 'Пример отображения',
    docLines: ['Пациент: ● ● ● ● ●', 'Диагноз: ● ● ● ● ● ● ●', 'Клиника: ● ● ● ● ●', 'Нужная сумма: ● ● ● ● ●'], verified: 'Подтверждено',
    flowTitle: 'Куда идут деньги?', flowYou: 'Вы', flowFund: 'Фонд', flowClinic: 'Клиника', flowD: 'Средства переводятся напрямую на счёт клиники — без посредников.',
    repTitle: 'Открытые отчёты', repD: 'Смотрите ежемесячный отчёт: собрано, потрачено, помощь детям.', repBtn: 'Смотреть отчёты',
    big: '100%', bigD: 'пожертвований идёт на лечение ребёнка'
  },
  viewDocs: 'Смотреть документы', docsTitle: 'Медицинские документы', close: 'Закрыть ✕',
  ctaTitle: 'Измените жизнь ребёнка сегодня'
});
