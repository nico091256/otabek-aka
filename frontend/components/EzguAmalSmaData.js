export const DATA = {
  uz: {
    brand: 'Ezgu Amal',
    brandSub: 'Bolalarga yordam fondi',
    donateBtn: 'YORDAM BERISH',
    nav: [
      { label: 'Fond haqida', href: '#mission', items: ['Missiya va maqsad', 'Jamoa va ekspertlar', 'Moliyaviy hisobotlar', 'Rasmiy hujjatlar'] },
      { label: 'Loyihalar', href: '#urgent', items: ['Shoshilinch yordam', 'Ezgu Amal Klinikasi', 'Reabilitatsiya dasturi', 'Tibbiy jihozlar'] },
      { label: 'Bemorlarga', href: '#knowledge', items: ['Yordam olish tartibi', 'Huquqiy maslahat', 'Dori-darmonlar', 'Ishonch telefoni'] },
      { label: 'Bizning oilalar', href: '#stories', items: ['Bemor bolalar tarixi', 'Ota-onalar klubi', 'Sog‘aygan bolalar'] },
      { label: 'Bilimlar markazi', href: '#knowledge', items: ['Diagnostika', 'Reabilitatsiya', 'Kutubxona'] }
    ],
    slides: [
      {
        tag: 'Shoshilinch tibbiy yordam',
        title: 'Har bir bola sog‘lom bolalikka haqli',
        sub: 'Og‘ir kasallikka chalingan bolalarning operatsiya, dori-darmon va reabilitatsiya xarajatlarini 100% shaffof tarzda qoplaymiz.',
        cta: 'Hoziroq yordam berish',
        action: 'donate',
        img: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1400&q=80'
      },
      {
        tag: 'Yillik xayriya forumi 2026',
        title: 'Shifokorlar, oilalar va xayrixohlar birlashuvi',
        sub: 'Respublika bo‘ylab pediatrlar va bolalar jarrohlari ishtirokidagi yillik ilmiy-amaliy anjuman va oilalar uchrashuvi.',
        cta: 'Dastur bilan tanishish',
        href: '#news',
        img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1400&q=80'
      },
      {
        tag: 'Bepul maslahat liniyasi',
        title: 'Ota-onalar uchun huquqiy va tibbiy ko‘mak',
        sub: 'Tibbiy kvota olish, xorijiy klinika bilan bog‘lanish va hujjatlarni rasmiylashtirishda bepul yordam ko‘rsatamiz.',
        cta: 'Murojaat yuborish',
        href: '/uz/ask',
        img: 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1400&q=80'
      },
      {
        tag: 'Ochiq bemorlar reestri',
        title: 'Har bir ariza va to‘lov ochiq nazoratda',
        sub: 'Yig‘ilgan mablag‘lar to‘g‘ridan-to‘g‘ri klinika hisobiga o‘tkaziladi va to‘lov topshiriqnomalari e’lon qilinadi.',
        cta: 'Kartochkalarni ko‘rish',
        href: '#urgent',
        img: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=1400&q=80'
      }
    ],
    quick: [
      { id: 'news', title: 'Yangiliklar', sub: 'Fond faoliyati va hisobotlar', href: '#news' },
      { id: 'meds', title: 'Dori-darmonlar', sub: 'Zarur preparatlar ro‘yxati', href: '#knowledge' },
      { id: 'reg', title: 'Bemorlar reestri', sub: 'Tasdiqlangan arizalar', href: '#urgent' }
    ],
    searchPh: 'Sayt bo‘ylab qidirish (ism, tashxis, yangilik)...',
    searchBtn: 'Qidirish',
    missionEyebrow: 'Fond haqida va missiya',
    missionTitle: 'Biz oilalarga og‘ir kunda yolg‘iz qolmaslikka yordam beramiz',
    missionP1: '«Ezgu Amal» jamoat fondi tug‘ma va og‘ir kasalliklarga chalingan bolalarga tizimli tibbiy, moliyaviy hamda ijtimoiy ko‘mak ko‘rsatadi. Biz davlat klinikalari va xalqaro mutaxassislar bilan hamkorlikda bolalarni hayotga qaytaramiz.',
    missionP2: 'Har bir murojaat ikki bosqichli tibbiy ekspertizadan o‘tadi. Xayriya mablag‘lari naqd ko‘rinishda berilmaydi — shartnoma asosida to‘g‘ridan-to‘g‘ri davolash muassasasiga o‘tkaziladi.',
    missionTypesTitle: 'Asosiy yordam yo‘nalishlari:',
    missionTypes: [
      { n: '1-yo‘nalish', t: 'Shoshilinch jarrohlik amaliyotlari', d: 'Yurak nuqsoni, neyroxirurgiya va koxlear implantatsiya operatsiyalari.' },
      { n: '2-yo‘nalish', t: 'Noyob dori-darmon va uskunalar', d: 'Hayotiy zarur preparatlar, nafas olish apparatlari va okklyuderlar.' },
      { n: '3-yo‘nalish', t: 'Kompleks reabilitatsiya', d: 'Bolalar serebral falaji va operatsiyadan keyingi tiklanish kurslari.' }
    ],
    urgentTitle: 'Ularga yordam kerak',
    urgentSub: 'Tasdiqlangan tibbiy hujjatlar va ochiq hisob-fakturalar asosidagi faol yig‘imlar.',
    raisedLbl: 'Yig‘ildi',
    goalLbl: 'Maqsad',
    cur: 'so‘m',
    detailsBtn: 'Batafsil',
    helpCardBtn: 'Yordam berish',
    campaigns: [
      {
        id: 'amirxon-01',
        name: 'Amirxon, 4 yosh · Toshkent',
        tag: 'Shoshilinch operatsiya',
        desc: 'Tug‘ma yurak nuqsoni (DMPP). Endovaskulyar operatsiya va maxsus okklyuder qurilmasi zarur.',
        clinic: 'Respublika ixtisoslashtirilgan xirurgiya markazi',
        raised: 28400000,
        goal: 42000000,
        img: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=800&q=80',
        docs: [
          { title: 'Tibbiy konsilium xulosasi №418', issuer: 'RIIX markazi kardiologiya bo‘limi', date: '04.12.2026', id: 'UZ-MED-2026-418' },
          { title: 'Okklyuder qurilmasi hisob-fakturasi', issuer: 'MedTech Supply Tashkent', date: '06.12.2026', id: 'INV-00942' }
        ]
      },
      {
        id: 'madina-02',
        name: 'Madina, 6 yosh · Samarqand',
        tag: 'Koxlear implant',
        desc: 'Eshitish qobiliyatining og‘ir pasayishi. Maktabga chiqishi uchun koxlear implant o‘rnatish kerak.',
        clinic: 'ToshPTI Otorinolaringologiya markazi',
        raised: 51000000,
        goal: 65000000,
        img: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&q=80',
        docs: [
          { title: 'Audiogramma va LOR xulosasi', issuer: 'ToshPTI klinikasi', date: '28.11.2026', id: 'UZ-LOR-883' }
        ]
      },
      {
        id: 'breath-03',
        name: '«Kutilmagan nafas» loyihasi',
        tag: 'Tibbiy uskunalar',
        desc: 'Uyda parvarishlanayotgan bolalar uchun portativ kislorod konsentratorlari va nafas olish moslamalari.',
        clinic: 'Ezgu Amal Tibbiy Jihozlar Banki',
        raised: 19600000,
        goal: 35000000,
        img: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
        docs: [
          { title: 'Uskunalar xaridi smetasi', issuer: 'Ezgu Amal Tibbiy Kengashi', date: '10.12.2026', id: 'EQ-2026-19' }
        ]
      }
    ],
    newsTitle: 'Yangiliklar',
    newsAll: 'Barcha yangiliklar',
    news: [
      { date: '11.12.2026', cat: 'Hisobot', title: 'Noyabr oyi moliyaviy hisoboti: 14 nafar bolaga to‘liq yordam ko‘rsatildi', desc: 'Barcha kirim-chiqim cheklari va klinika dalolatnomalari ochiq reestrga joylandi.' },
      { date: '08.12.2026', cat: 'Tadbir', title: 'Toshkentda bolalar reabilitatsiyasi bo‘yicha xalqaro seminar bo‘lib o‘tdi', desc: 'Mahalliy shifokorlar va ota-onalar uchun yangi zamonaviy metodikalar taqdim etildi.' },
      { date: '04.12.2026', cat: 'Hamkorlik', title: 'Respublika xirurgiya markazi bilan to‘g‘ridan-to‘g‘ri shartnoma uzaytirildi', desc: 'Endi shoshilinch operatsiyalar navbatsiz va imtiyozli narxlarda amalga oshiriladi.' },
      { date: '29.11.2026', cat: 'Tarix', title: 'Kichkina Sabina operatsiyadan keyin ilk qadamlarini tashladi', desc: 'Xayrixohlar ko‘magi bilan 3 oylik reabilitatsiya kursi muvaffaqiyatli yakunlandi.' },
      { date: '21.11.2026', cat: 'Loyiha', title: '«Ezgu Amal Klinikasi» loyihasi doirasida bepul ko‘riklar boshlandi', desc: 'Hududlardan kelgan 60 dan ortiq bola tor doiradagi mutaxassislar ko‘rigidan o‘tdi.' },
      { date: '14.11.2026', cat: 'E’lon', title: 'Yangi volontyorlar jamoasiga qabul ochildi', desc: 'Tadbirlar, tarjima va oilalarni qo‘llab-quvvatlashda bizga qo‘shiling.' }
    ],
    knowTitle: 'Bilimlar markazi va yordam turlari',
    knowSub: 'Ota-onalar va mutaxassislar uchun tasdiqlangan tibbiy hamda huquqiy ma’lumotlar.',
    knowledge: [
      { title: 'Fond haqida', desc: 'Ustav, litsenziya, ekspertlar kengashi va shaffoflik tamoyillari.' },
      { title: 'Dori-darmonlar', desc: 'Sertifikatlangan preparatlar va ularni davlat dasturi orqali olish.' },
      { title: 'Tibbiyot', desc: 'Hamkor klinikalar, bolalar kardiologiyasi va neyroxirurgiya markazlari.' },
      { title: 'Bolalar hayoti', desc: 'Uyda parvarish, maxsus ovqatlanish va psixologik qo‘llab-quvvatlash.' },
      { title: 'Ilm-fan yangiliklari', desc: 'Jahon tibbiyotida bolalar kasalliklarini davolashdagi yangi yutuqlar.' },
      { title: 'Kutubxona', desc: 'Ota-onalar uchun qo‘llanmalar, namunaviy arizalar va videodarslar.' }
    ],
    howTitle: 'Qanday yordam berish mumkin',
    howSub: 'Har bir ishtirok muhim — o‘zingizga qulay usulni tanlang.',
    ways: [
      { title: 'Pul o‘tkazish', desc: 'Click, Payme yoki bank kartasi orqali 10 soniyada xavfsiz onlayn xayriya qiling.', cta: 'Onlayn o‘tkazish', action: 'donate' },
      { title: 'Tibbiy buyumlar buyurtma qilish', desc: 'Maxsus ozuqa, tagliklar va parvarish vositalarini fond omboriga yuboring. Aloqa: info@ezguamal.uz', cta: 'Bog‘lanish', href: '/uz/ask' },
      { title: 'Ekologik xayriya (Qayta ishlash)', desc: 'Qog‘oz va plastik chiqindilarni hamkor punktlarga topshiring — mablag‘ fondga o‘tadi. Tel: +998 (71) 200-00-00', cta: 'Batafsil', href: '#footer' }
    ],
    storiesTitle: 'Ilhomlantiruvchi hikoyalar',
    storiesSub: 'Sizning mehringiz va ko‘magingiz tufayli sog‘ayib, orzulari sari intilayotgan bolalar.',
    storiesBtn: 'Barcha hikoyalar',
    stories: [
      { name: 'Laylo, 7 yosh', quote: '«Yurak operatsiyasidan so‘ng Laylo bu yil birinchi sinfga bordi va raqs to‘garagiga qatnayapti.»', img: 'https://images.unsplash.com/photo-1518826778770-a729fb53327c?auto=format&fit=crop&w=400&q=80' },
      { name: 'Boburjon, 5 yosh', quote: '«Reabilitatsiya kursidan keyin o‘g‘lim mustaqil yura boshladi. Yordam bergan barchaga rahmat!»', img: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=400&q=80' },
      { name: 'Soliha, 9 yosh', quote: '«Koxlear implant tufayli qizim endi musiqa tovushlarini va mening ovozimni aniq eshitadi.»', img: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=400&q=80' },
      { name: 'Temur, 3 yosh', quote: '«Vaqtidagi dori-darmon yordami bizga eng og‘ir bosqichdan omon-eson o‘tishga kuch berdi.»', img: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=400&q=80' }
    ],
    footerPhone: '+998 (71) 200-00-00',
    footerEmail: 'info@ezguamal.uz',
    footerAddr: 'Toshkent sh., Chilonzor tumani, Bunyodkor ko‘chasi, 12-uy',
    footerLegal: 'STIR: 207 000 000 · NNT guvohnomasi №412',
    disclaimer: 'Saytdagi ma’lumotlar tanishuv xarakteriga ega va shifokor maslahatini almashtirmaydi. 100% xayriya mablag‘i bolalarning davolanishiga sarflanadi.',
    privacy: 'Maxfiylik siyosati',
    offer: 'Ommaviy oferta',
    cookieText: 'Sayt qulay ishlashi va statistika uchun cookie-fayllardan foydalanamiz.',
    cookieOk: 'Tushunarli',
    donateModalTitle: 'Bolalarni davolashga xayriya',
    donateModalSub: 'Summani tanlang va Click yoki Payme orqali o‘tkazing.',
    once: 'Bir martalik',
    monthly: 'Har oylik',
    customAmt: 'Boshqa summa (so‘m)',
    payBtn: (a) => (a ? `${a} so‘m o‘tkazish` : 'Xayriya qilish'),
    docsModalTitle: 'Tasdiqlangan tibbiy hujjatlar',
    close: 'Yopish'
  },
  ru: {
    brand: 'Эзгу Амал',
    brandSub: 'Фонд помощи детям',
    donateBtn: 'ПОМОЧЬ',
    nav: [
      { label: 'О фонде', href: '#mission', items: ['Миссия и цели', 'Команда и эксперты', 'Финансовые отчёты', 'Документы'] },
      { label: 'Проекты', href: '#urgent', items: ['Адресная помощь', 'Клиника «Эзгу Амал»', 'Реабилитация', 'Медоборудование'] },
      { label: 'Пациентам', href: '#knowledge', items: ['Как получить помощь', 'Юридическая линия', 'Лекарства', 'Горячая линия'] },
      { label: 'Наши семьи', href: '#stories', items: ['Истории детей', 'Клуб родителей', 'Выздоровевшие дети'] },
      { label: 'Всё о лечении', href: '#knowledge', items: ['Диагностика', 'Реабилитация', 'Библиотека'] }
    ],
    slides: [
      {
        tag: 'Экстренная медицинская помощь',
        title: 'Каждый ребёнок имеет право на здоровое детство',
        sub: 'Оплачиваем операции, лекарства и реабилитацию тяжелобольных детей со 100% прозрачностью и отчётами.',
        cta: 'Помочь сейчас',
        action: 'donate',
        img: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1400&q=80'
      },
      {
        tag: 'Ежегодный форум 2026',
        title: 'Объединяем врачей, семьи и благотворителей',
        sub: 'Ежегодная научно-практическая конференция педиатров и встреча подопечных семей со всей страны.',
        cta: 'Подробнее о форуме',
        href: '#news',
        img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1400&q=80'
      },
      {
        tag: 'Бесплатная горячая линия',
        title: 'Юридическая и медицинская поддержка семей',
        sub: 'Помогаем получить квоты, связаться с профильными клиниками и правильно оформить документы.',
        cta: 'Оставить обращение',
        href: '/ru/ask',
        img: 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1400&q=80'
      },
      {
        tag: 'Открытый реестр пациентов',
        title: 'Каждая заявка и платёж под открытым контролем',
        sub: 'Средства переводятся напрямую на счёт клиники, а платёжные поручения публикуются на сайте.',
        cta: 'Смотреть карточки',
        href: '#urgent',
        img: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=1400&q=80'
      }
    ],
    quick: [
      { id: 'news', title: 'Новости', sub: 'События и отчёты фонда', href: '#news' },
      { id: 'meds', title: 'Лекарства', sub: 'Список препаратов', href: '#knowledge' },
      { id: 'reg', title: 'Реестр', sub: 'Проверенные заявки', href: '#urgent' }
    ],
    searchPh: 'Поиск по сайту (имя, диагноз, новость)...',
    searchBtn: 'Найти',
    missionEyebrow: 'О фонде и миссия',
    missionTitle: 'Мы помогаем семьям не оставаться один на один с болезнью',
    missionP1: 'Благотворительный фонд «Эзгу Амал» оказывает системную медицинскую, финансовую и социальную помощь детям с тяжёлыми заболеваниями. Мы работаем с ведущими клиниками и врачами-экспертами.',
    missionP2: 'Каждое обращение проходит двухэтапную медицинскую проверку. Пожертвования не выдаются наличными — по договору переводятся напрямую лечебному учреждению.',
    missionTypesTitle: 'Три основных направления помощи:',
    missionTypes: [
      { n: 'Направление 1', t: 'Срочные хирургические операции', d: 'Пороки сердца, нейрохирургия и кохлеарная имплантация.' },
      { n: 'Направление 2', t: 'Редкие лекарства и приборы', d: 'Жизненно важные препараты, кислородное оборудование и окклюдеры.' },
      { n: 'Направление 3', t: 'Комплексная реабилитация', d: 'Курсы восстановления при ДЦП и после сложных операций.' }
    ],
    urgentTitle: 'Им нужна помощь',
    urgentSub: 'Активные сборы на основе подтверждённых медзаключений и счетов клиник.',
    raisedLbl: 'Собрано',
    goalLbl: 'Цель',
    cur: 'сум',
    detailsBtn: 'Подробнее',
    helpCardBtn: 'Помочь',
    campaigns: [
      {
        id: 'amirxon-01',
        name: 'Амирхон, 4 года · Ташкент',
        tag: 'Срочная операция',
        desc: 'Врождённый порок сердца (ДМПП). Необходима эндоваскулярная операция и специальный окклюдер.',
        clinic: 'Республиканский центр хирургии',
        raised: 28400000,
        goal: 42000000,
        img: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=800&q=80',
        docs: [
          { title: 'Заключение консилиума №418', issuer: 'Отделение кардиологии РСЦХ', date: '04.12.2026', id: 'UZ-MED-2026-418' },
          { title: 'Счёт-фактура на окклюдер', issuer: 'MedTech Supply Tashkent', date: '06.12.2026', id: 'INV-00942' }
        ]
      },
      {
        id: 'madina-02',
        name: 'Мадина, 6 лет · Самарканд',
        tag: 'Кохлеарный имплант',
        desc: 'Тяжёлая тугоухость. Чтобы пойти в школу, девочке необходим кохлеарный имплант.',
        clinic: 'Центр оториноларингологии ТашПМИ',
        raised: 51000000,
        goal: 65000000,
        img: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&q=80',
        docs: [
          { title: 'Аудиограмма и заключение ЛОР', issuer: 'Клиника ТашПМИ', date: '28.11.2026', id: 'UZ-LOR-883' }
        ]
      },
      {
        id: 'breath-03',
        name: 'Проект «Дышать без ожидания»',
        tag: 'Медоборудование',
        desc: 'Портативные кислородные концентраторы и дыхательные аппараты для детей на домашнем лечении.',
        clinic: 'Банк оборудования «Эзгу Амал»',
        raised: 19600000,
        goal: 35000000,
        img: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
        docs: [
          { title: 'Смета на закупку оборудования', issuer: 'Медсовет фонда', date: '10.12.2026', id: 'EQ-2026-19' }
        ]
      }
    ],
    newsTitle: 'Новости',
    newsAll: 'Все новости',
    news: [
      { date: '11.12.2026', cat: 'Отчёт', title: 'Финансовый отчёт за ноябрь: помощь получили 14 детей', desc: 'Все платёжные поручения и акты клиник опубликованы в открытом реестре.' },
      { date: '08.12.2026', cat: 'Событие', title: 'В Ташкенте прошёл международный семинар по детской реабилитации', desc: 'Представлены современные методики восстановления для врачей и родителей.' },
      { date: '04.12.2026', cat: 'Партнёрство', title: 'Продлён прямой договор с Республиканским центром хирургии', desc: 'Срочные операции для подопечных фонда проводятся без очереди.' },
      { date: '29.11.2026', cat: 'История', title: 'Маленькая Сабина сделала первые шаги после операции', desc: 'Трёхмесячный курс реабилитации успешно завершён при поддержке благотворителей.' },
      { date: '21.11.2026', cat: 'Проект', title: 'В рамках «Клиники Эзгу Амал» начались бесплатные осмотры', desc: 'Более 60 детей из регионов прошли обследование у профильных специалистов.' },
      { date: '14.11.2026', cat: 'Анонс', title: 'Открыт набор в команду волонтёров фонда', desc: 'Присоединяйтесь к помощи в мероприятиях, переводах и сопровождении семей.' }
    ],
    knowTitle: 'Всё о лечении и поддержке',
    knowSub: 'Проверенная медицинская и правовая база знаний для родителей и врачей.',
    knowledge: [
      { title: 'О фонде', desc: 'Устав, лицензия, экспертный совет и стандарты прозрачности.' },
      { title: 'Лекарства', desc: 'Сертифицированные препараты и порядок получения по госпрограммам.' },
      { title: 'Медицина', desc: 'Клиники-партнёры, детская кардиология и нейрохирургия.' },
      { title: 'Жизнь и уход', desc: 'Домашний уход, специализированное питание и психология.' },
      { title: 'Новости науки', desc: 'Новые достижения мировой педиатрии и протоколы лечения.' },
      { title: 'Библиотека', desc: 'Памятки для родителей, образцы заявлений и видеолекции.' }
    ],
    howTitle: 'Как помочь',
    howSub: 'Важен каждый вклад — выберите удобный способ поддержки.',
    ways: [
      { title: 'Перевести деньги', desc: 'Быстрое и безопасное пожертвование онлайн через Click или Payme за 10 секунд.', cta: 'Перевести онлайн', action: 'donate' },
      { title: 'Привезти, заказать вещи', desc: 'Передайте специализированное питание и средства ухода на склад фонда: info@ezguamal.uz', cta: 'Связаться', href: '/ru/ask' },
      { title: 'Сдать макулатуру', desc: 'Эко-благотворительность с партнёрами по переработке — средства идут на лечение. Тел: +998 (71) 200-00-00', cta: 'Подробнее', href: '#footer' }
    ],
    storiesTitle: 'Истории, которые вдохновляют',
    storiesSub: 'Дети, которые победили болезнь благодаря вашей доброте и поддержке.',
    storiesBtn: 'Все истории',
    stories: [
      { name: 'Лайло, 7 лет', quote: '«После операции на сердце Лайло пошла в первый класс и занимается танцами.»', img: 'https://images.unsplash.com/photo-1518826778770-a729fb53327c?auto=format&fit=crop&w=400&q=80' },
      { name: 'Бобуржон, 5 лет', quote: '«После курса реабилитации сын начал ходить самостоятельно. Спасибо каждому!»', img: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=400&q=80' },
      { name: 'Солиха, 9 лет', quote: '«Благодаря кохлеарному импланту дочка слышит музыку и мой голос.»', img: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=400&q=80' },
      { name: 'Темур, 3 года', quote: '«Вовремя доставленные лекарства помогли нам преодолеть самый сложный этап.»', img: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=400&q=80' }
    ],
    footerPhone: '+998 (71) 200-00-00',
    footerEmail: 'info@ezguamal.uz',
    footerAddr: 'г. Ташкент, Чиланзарский район, ул. Бунёдкор, 12',
    footerLegal: 'ИНН: 207 000 000 · Свидетельство ННО №412',
    disclaimer: 'Информация на сайте носит ознакомительный характер и не заменяет консультацию врача. 100% пожертвований направляется на лечение детей.',
    privacy: 'Политика конфиденциальности',
    offer: 'Публичная оферта',
    cookieText: 'Мы используем файлы cookie для удобной работы сайта и статистики.',
    cookieOk: 'Понятно',
    donateModalTitle: 'Пожертвование на лечение детей',
    donateModalSub: 'Выберите сумму и перейдите к оплате через Click или Payme.',
    once: 'Разовая',
    monthly: 'Ежемесячная',
    customAmt: 'Другая сумма (сум)',
    payBtn: (a) => (a ? `Перевести ${a} сум` : 'Пожертвовать'),
    docsModalTitle: 'Подтверждённые меддокументы',
    close: 'Закрыть'
  }
};
