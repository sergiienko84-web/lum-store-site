// Testi del sito in tre lingue. Per modificare un testo, cambiarlo qui (tutte e tre le lingue).
// Тексти сайту трьома мовами. Щоб змінити текст, змініть його тут (у всіх трьох мовах).

export const SITE = {
  url: 'https://lum-store.com',
  name: 'Level Up Marketplaces',
  legalName: 'SERGIIENKO VIACHESLAV',
  vat: 'IT04756120160',
  city: 'Bergamo',
  region: 'Lombardia',
  country: 'IT',
  founded: '2024',
  founder: 'Viacheslav Sergiienko',
  links: {
    amazon: 'https://www.amazon.it/sp?ie=UTF8&seller=A2T1A3MR2259DA',
    linkedin: 'https://www.linkedin.com/in/viacheslav-sergiienko-935b44122/',
    youtube: 'https://www.youtube.com/@sergiienkoviacheslav',
  },
};

export const LANGS = ['it', 'en', 'uk'];
export const DEFAULT_LANG = 'it';

// Indirizzi delle pagine per lingua
export const ROUTES = {
  home:     { it: '/', en: '/en/', uk: '/uk/' },
  about:    { it: '/chi-siamo/', en: '/en/about/', uk: '/uk/pro-nas/' },
  activity: { it: '/la-nostra-attivita/', en: '/en/what-we-do/', uk: '/uk/nasha-diialnist/' },
  vision:   { it: '/la-nostra-visione/', en: '/en/vision/', uk: '/uk/nashe-bachennia/' },
  articles: { it: '/approfondimenti/', en: '/en/insights/', uk: '/uk/statti/' },
  contact:  { it: '/contatti/', en: '/en/contact/', uk: '/uk/kontakty/' },
  privacy:  { it: '/privacy/', en: '/en/privacy/', uk: '/uk/konfidentsiinist/' },
  cookies:  { it: '/cookie/', en: '/en/cookies/', uk: '/uk/cookie/' },
};

export const NAV = ['about', 'activity', 'vision', 'articles', 'contact'];

export const UI = {
  it: {
    locale: 'it_IT', langName: 'Italiano', short: 'IT',
    nav: { home: 'Home', about: 'Chi siamo', activity: 'La nostra attività', vision: 'La nostra visione', articles: 'Approfondimenti', contact: 'Contatti', privacy: 'Privacy', cookies: 'Cookie' },
    menu: 'Menu', skip: 'Vai al contenuto', langLabel: 'Lingua',
    readMore: 'Leggi di più', readArticle: 'Leggi l’articolo', allArticles: 'Tutti gli approfondimenti',
    latest: 'Ultimi approfondimenti', noArticles: 'I primi articoli saranno pubblicati a breve.',
    by: 'di', published: 'Pubblicato il', updated: 'Aggiornato il', backToArticles: 'Torna agli approfondimenti',
    otherLangs: 'Questo articolo è disponibile anche in:',
    vatLabel: 'P.IVA', footerNote: 'Attività indipendente di commercio elettronico.',
    emailSoon: 'Indirizzo email in arrivo', notFound: 'Pagina non trovata', notFoundText: 'La pagina cercata non esiste o è stata spostata.', backHome: 'Torna alla home',
    dateFmt: 'it-IT',
  },
  en: {
    locale: 'en_GB', langName: 'English', short: 'EN',
    nav: { home: 'Home', about: 'About', activity: 'What we do', vision: 'Our vision', articles: 'Insights', contact: 'Contact', privacy: 'Privacy', cookies: 'Cookies' },
    menu: 'Menu', skip: 'Skip to content', langLabel: 'Language',
    readMore: 'Read more', readArticle: 'Read the article', allArticles: 'All insights',
    latest: 'Latest insights', noArticles: 'The first articles will be published soon.',
    by: 'by', published: 'Published on', updated: 'Updated on', backToArticles: 'Back to insights',
    otherLangs: 'This article is also available in:',
    vatLabel: 'VAT no.', footerNote: 'An independent e-commerce business.',
    emailSoon: 'Email address coming soon', notFound: 'Page not found', notFoundText: 'The page you are looking for does not exist or has been moved.', backHome: 'Back to home',
    dateFmt: 'en-GB',
  },
  uk: {
    locale: 'uk_UA', langName: 'Українська', short: 'UK',
    nav: { home: 'Головна', about: 'Про нас', activity: 'Наша діяльність', vision: 'Наше бачення', articles: 'Статті', contact: 'Контакти', privacy: 'Конфіденційність', cookies: 'Cookie' },
    menu: 'Меню', skip: 'Перейти до змісту', langLabel: 'Мова',
    readMore: 'Детальніше', readArticle: 'Читати статтю', allArticles: 'Усі статті',
    latest: 'Останні статті', noArticles: 'Перші статті зʼявляться найближчим часом.',
    by: 'автор', published: 'Опубліковано', updated: 'Оновлено', backToArticles: 'До всіх статей',
    otherLangs: 'Ця стаття також доступна:',
    vatLabel: 'P.IVA', footerNote: 'Незалежний бізнес у сфері електронної комерції.',
    emailSoon: 'Електронна адреса зʼявиться найближчим часом', notFound: 'Сторінку не знайдено', notFoundText: 'Сторінка не існує або була переміщена.', backHome: 'На головну',
    dateFmt: 'uk-UA',
  },
};

// Le sei aree della nostra attività
export const ACTIVITY = {
  it: [
    ['Vendita sui marketplace', 'Vendiamo prodotti attraverso i marketplace online, dove oggi i consumatori cercano, confrontano e acquistano.'],
    ['Amazon e logistica FBA', 'Lavoriamo con Amazon e con la sua infrastruttura logistica FBA: i prodotti vengono immagazzinati nei centri Amazon e spediti da lì ai clienti.'],
    ['Analisi del mercato e della domanda', 'Prima di ogni decisione studiamo il mercato, la domanda e il comportamento dei consumatori.'],
    ['Gestione delle scorte', 'Pianifichiamo le quantità in magazzino per mantenere i prodotti disponibili senza immobilizzare risorse inutili.'],
    ['Organizzazione delle forniture', 'Coordiniamo approvvigionamenti e spedizioni verso i magazzini, curando tempi, imballaggi e documentazione.'],
    ['Sviluppo in Europa', 'L’Italia è il nostro mercato principale. Guardiamo con gradualità agli altri mercati e marketplace europei.'],
  ],
  en: [
    ['Selling on marketplaces', 'We sell products through online marketplaces, where consumers now search, compare and buy.'],
    ['Amazon and FBA logistics', 'We work with Amazon and its FBA logistics infrastructure: products are stored in Amazon fulfilment centres and shipped to customers from there.'],
    ['Market and demand analysis', 'Before every decision we study the market, demand and consumer behaviour.'],
    ['Inventory management', 'We plan stock levels to keep products available without tying up resources unnecessarily.'],
    ['Supply organisation', 'We coordinate purchasing and shipments to warehouses, taking care of timing, packaging and paperwork.'],
    ['Growth in Europe', 'Italy is our main market. We are gradually looking at other European markets and marketplaces.'],
  ],
  uk: [
    ['Продаж через маркетплейси', 'Ми продаємо товари через онлайн-маркетплейси, де сьогодні споживачі шукають, порівнюють і купують.'],
    ['Amazon і логістика FBA', 'Ми працюємо з Amazon та його логістичною інфраструктурою FBA: товари зберігаються на складах Amazon і звідти відправляються покупцям.'],
    ['Аналіз ринку та попиту', 'Перед кожним рішенням ми вивчаємо ринок, попит і поведінку споживачів.'],
    ['Управління товарними запасами', 'Ми плануємо залишки на складі, щоб товари були в наявності без зайвого замороження ресурсів.'],
    ['Організація поставок', 'Ми координуємо закупівлі та відправлення на склади, стежимо за термінами, пакуванням і документами.'],
    ['Розвиток у Європі', 'Італія — наш основний ринок. Ми поступово розглядаємо інші європейські ринки та маркетплейси.'],
  ],
};

// I principi del commercio professionale
export const PRINCIPLES = {
  it: [
    ['Presentazione di qualità', 'Fotografie chiare, testi comprensibili e schede ordinate aiutano il cliente a capire che cosa sta acquistando.'],
    ['Informazioni affidabili', 'Dati corretti su prodotto, dimensioni e caratteristiche sono la base della fiducia, e di una logistica efficiente.'],
    ['Gestione efficace delle scorte', 'Né rotture di stock né magazzino fermo: l’equilibrio delle scorte è parte della qualità del servizio.'],
    ['Comprensione del cliente', 'Ascoltiamo recensioni, domande e abitudini d’acquisto per capire che cosa serve davvero.'],
    ['Sviluppo nel lungo periodo', 'Preferiamo una crescita sostenibile e graduale ai risultati rapidi e fragili.'],
  ],
  en: [
    ['Quality presentation', 'Clear photos, understandable copy and well-organised listings help customers understand what they are buying.'],
    ['Reliable information', 'Accurate product data, dimensions and specifications are the basis of trust, and of efficient logistics.'],
    ['Effective inventory management', 'Neither stock-outs nor idle stock: balanced inventory is part of service quality.'],
    ['Understanding customers', 'We pay attention to reviews, questions and buying habits to understand what people really need.'],
    ['Long-term development', 'We prefer sustainable, gradual growth to quick but fragile results.'],
  ],
  uk: [
    ['Якісна презентація продукції', 'Чіткі фотографії, зрозумілі тексти та впорядковані картки товарів допомагають покупцеві зрозуміти, що він купує.'],
    ['Достовірна інформація', 'Правильні дані про товар, розміри та характеристики — основа довіри та ефективної логістики.'],
    ['Ефективне управління запасами', 'Ні дефіциту, ні залежаного товару: баланс запасів — частина якості.'],
    ['Розуміння потреб споживачів', 'Ми уважні до відгуків, запитань і звичок покупців, щоб розуміти, що їм справді потрібно.'],
    ['Довгостроковий розвиток', 'Ми обираємо стабільне поступове зростання, а не швидкі, але крихкі результати.'],
  ],
};

export const TOPICS = {
  it: ['E-commerce', 'Amazon e marketplace', 'Logistica', 'Comportamento dei consumatori', 'Sviluppo del commercio online', 'Intelligenza artificiale nel business', 'Il futuro dell’e-commerce europeo', 'Esperienza imprenditoriale'],
  en: ['E-commerce', 'Amazon and marketplaces', 'Logistics', 'Consumer behaviour', 'The growth of online retail', 'AI in business', 'The future of European e-commerce', 'Entrepreneurial experience'],
  uk: ['Електронна комерція', 'Amazon та маркетплейси', 'Логістика', 'Поведінка споживачів', 'Розвиток онлайн-торгівлі', 'Штучний інтелект у бізнесі', 'Майбутнє європейського e-commerce', 'Підприємницький досвід'],
};

// Testi delle pagine
export const PAGES = {
  it: {
    home: {
      title: 'Level Up Marketplaces · Commercio digitale a Bergamo, dal 2024',
      description: 'Level Up Marketplaces è un’attività indipendente di e-commerce fondata nel 2024 a Bergamo da Viacheslav Sergiienko. Vendita sui marketplace, Amazon e logistica FBA.',
      h1: 'Commercio digitale. Esperienza. Visione.',
      lead: 'Operiamo nel settore dell’e-commerce dal 2024, con un approccio orientato alla qualità, all’efficienza e alla crescita sostenibile.',
      introTitle: 'Un’attività indipendente di commercio elettronico',
      intro: 'Level Up Marketplaces è un’attività indipendente fondata nel 2024 a Bergamo da Viacheslav Sergiienko. Vendiamo prodotti attraverso i marketplace online, con Amazon come canale principale e l’Italia come mercato di riferimento.',
      facts: [['Fondazione', '2024'], ['Sede', 'Bergamo, Italia'], ['Mercato principale', 'Italia'], ['Canale principale', 'Amazon · FBA']],
      activityTitle: 'Di che cosa ci occupiamo',
      visionTitle: 'La nostra visione',
      visionQuote: 'Il futuro del commercio è strettamente legato alle tecnologie digitali e allo sviluppo dei marketplace.',
      founderTitle: 'Il fondatore',
      founderText: 'Viacheslav Sergiienko ha fondato Level Up Marketplaces nel 2024 e ne segue personalmente l’attività quotidiana.',
    },
    about: {
      title: 'Chi siamo · Level Up Marketplaces',
      description: 'Level Up Marketplaces è un’attività indipendente di e-commerce fondata nel 2024 a Bergamo, in Italia, da Viacheslav Sergiienko.',
      h1: 'Chi siamo',
      lead: 'Un’attività indipendente di commercio elettronico, fondata nel 2024 in Italia.',
      body: `<p>Level Up Marketplaces è un’attività indipendente che opera nel commercio elettronico. È nata nel 2024 a Bergamo ed è registrata come impresa individuale a nome di Sergiienko Viacheslav.</p>
<p>Vendiamo prodotti attraverso i marketplace online. Il nostro canale principale è Amazon, dove utilizziamo la logistica FBA; il mercato di riferimento oggi è l’Italia, e nel tempo guardiamo agli altri paesi europei.</p>
<p>Siamo una realtà piccola e diretta: le decisioni vengono prese da chi lavora ogni giorno sui prodotti, sulle scorte e sulle spedizioni.</p>`,
      founderTitle: 'Il fondatore',
      founderName: 'Viacheslav Sergiienko',
      founderRole: 'Fondatore di Level Up Marketplaces',
      founderText: `<p>Viacheslav Sergiienko ha fondato Level Up Marketplaces nel 2024 a Bergamo e segue personalmente l’attività: dalla scelta dei prodotti alla gestione delle scorte, fino all’organizzazione delle forniture.</p>
<p>Negli approfondimenti di questo sito condivide osservazioni ed esperienze sul commercio online e sui marketplace.</p>`,
      factsTitle: 'In sintesi',
    },
    activity: {
      title: 'La nostra attività · Level Up Marketplaces',
      description: 'Vendita sui marketplace, Amazon e logistica FBA, analisi della domanda, gestione delle scorte e organizzazione delle forniture: l’attività di Level Up Marketplaces.',
      h1: 'La nostra attività',
      lead: 'Vendiamo prodotti attraverso i marketplace online. Ecco come lavoriamo ogni giorno.',
      note: 'Tutto ciò che descriviamo qui è la nostra attività imprenditoriale, svolta in prima persona: non si tratta di servizi offerti a terzi.',
    },
    vision: {
      title: 'La nostra visione · Level Up Marketplaces',
      description: 'Il commercio sta cambiando: gli acquisti online crescono e i marketplace diventano centrali. La visione di Level Up Marketplaces sul commercio professionale.',
      h1: 'La nostra visione',
      lead: 'Il mondo del commercio sta cambiando.',
      body: `<p>I consumatori scelgono sempre più spesso di acquistare online, e il commercio elettronico è diventato una parte importante dell’economia moderna.</p>
<p>Siamo convinti che il futuro del commercio sia strettamente legato alle tecnologie digitali e allo sviluppo dei marketplace.</p>
<p>Essere presenti nello spazio online sta diventando una componente essenziale per lo sviluppo di qualsiasi impresa moderna.</p>`,
      principlesTitle: 'Come intendiamo il commercio professionale',
    },
    articles: {
      title: 'Approfondimenti · Level Up Marketplaces',
      description: 'Articoli di Level Up Marketplaces su e-commerce, Amazon e marketplace, logistica, comportamento dei consumatori e intelligenza artificiale nel business.',
      h1: 'Approfondimenti',
      lead: 'Articoli e osservazioni sul commercio elettronico, scritti a partire dalla nostra esperienza.',
      topicsTitle: 'Gli argomenti',
    },
    contact: {
      title: 'Contatti · Level Up Marketplaces',
      description: 'Contatti e profili ufficiali di Level Up Marketplaces: Amazon, LinkedIn e YouTube. Bergamo, Italia.',
      h1: 'Contatti',
      lead: 'I nostri recapiti e i profili ufficiali.',
      emailLabel: 'Email', pecLabel: 'PEC', locationLabel: 'Sede', profilesTitle: 'Profili ufficiali',
      amazon: 'Negozio su Amazon.it', linkedin: 'Viacheslav Sergiienko su LinkedIn', youtube: 'Canale YouTube',
      legalTitle: 'Dati dell’impresa', legalNameLabel: 'Ragione sociale',
    },
  },
  en: {
    home: {
      title: 'Level Up Marketplaces · Digital commerce from Bergamo, since 2024',
      description: 'Level Up Marketplaces is an independent e-commerce business founded in 2024 in Bergamo, Italy, by Viacheslav Sergiienko. Marketplace selling, Amazon and FBA logistics.',
      h1: 'Digital commerce. Experience. Vision.',
      lead: 'We have been working in e-commerce since 2024, with an approach focused on quality, efficiency and sustainable growth.',
      introTitle: 'An independent e-commerce business',
      intro: 'Level Up Marketplaces is an independent business founded in 2024 in Bergamo, Italy, by Viacheslav Sergiienko. We sell products through online marketplaces, with Amazon as our main channel and Italy as our main market.',
      facts: [['Founded', '2024'], ['Based in', 'Bergamo, Italy'], ['Main market', 'Italy'], ['Main channel', 'Amazon · FBA']],
      activityTitle: 'What we do',
      visionTitle: 'Our vision',
      visionQuote: 'The future of commerce is closely tied to digital technology and the growth of marketplaces.',
      founderTitle: 'The founder',
      founderText: 'Viacheslav Sergiienko founded Level Up Marketplaces in 2024 and runs its day-to-day work personally.',
    },
    about: {
      title: 'About · Level Up Marketplaces',
      description: 'Level Up Marketplaces is an independent e-commerce business founded in 2024 in Bergamo, Italy, by Viacheslav Sergiienko.',
      h1: 'About us',
      lead: 'An independent e-commerce business, founded in 2024 in Italy.',
      body: `<p>Level Up Marketplaces is an independent business working in e-commerce. It was founded in 2024 in Bergamo and is registered as a sole proprietorship in the name of Sergiienko Viacheslav.</p>
<p>We sell products through online marketplaces. Our main channel is Amazon, where we use FBA logistics; our main market today is Italy, and over time we are looking at other European countries.</p>
<p>We are a small, hands-on business: decisions are made by the person who works every day on products, inventory and shipments.</p>`,
      founderTitle: 'The founder',
      founderName: 'Viacheslav Sergiienko',
      founderRole: 'Founder of Level Up Marketplaces',
      founderText: `<p>Viacheslav Sergiienko founded Level Up Marketplaces in 2024 in Bergamo and runs the business personally: from choosing products to managing inventory and organising supplies.</p>
<p>In the insights section of this site he shares observations and experience on online retail and marketplaces.</p>`,
      factsTitle: 'At a glance',
    },
    activity: {
      title: 'What we do · Level Up Marketplaces',
      description: 'Marketplace selling, Amazon and FBA logistics, demand analysis, inventory management and supply organisation: the work of Level Up Marketplaces.',
      h1: 'What we do',
      lead: 'We sell products through online marketplaces. This is how we work every day.',
      note: 'Everything described here is our own business activity, carried out first-hand: these are not services offered to third parties.',
    },
    vision: {
      title: 'Our vision · Level Up Marketplaces',
      description: 'Commerce is changing: online shopping keeps growing and marketplaces are becoming central. Level Up Marketplaces’ view of professional commerce.',
      h1: 'Our vision',
      lead: 'The world of commerce is changing.',
      body: `<p>Consumers increasingly choose to shop online, and e-commerce has become an important part of the modern economy.</p>
<p>We believe the future of commerce is closely tied to digital technology and the growth of marketplaces.</p>
<p>An online presence is becoming an essential part of how any modern business develops.</p>`,
      principlesTitle: 'How we see professional commerce',
    },
    articles: {
      title: 'Insights · Level Up Marketplaces',
      description: 'Articles by Level Up Marketplaces on e-commerce, Amazon and marketplaces, logistics, consumer behaviour and AI in business.',
      h1: 'Insights',
      lead: 'Articles and observations on e-commerce, written from our own experience.',
      topicsTitle: 'Topics',
    },
    contact: {
      title: 'Contact · Level Up Marketplaces',
      description: 'Contact details and official profiles of Level Up Marketplaces: Amazon, LinkedIn and YouTube. Bergamo, Italy.',
      h1: 'Contact',
      lead: 'Our contact details and official profiles.',
      emailLabel: 'Email', pecLabel: 'Certified email (PEC)', locationLabel: 'Based in', profilesTitle: 'Official profiles',
      amazon: 'Store on Amazon.it', linkedin: 'Viacheslav Sergiienko on LinkedIn', youtube: 'YouTube channel',
      legalTitle: 'Business details', legalNameLabel: 'Legal name',
    },
  },
  uk: {
    home: {
      title: 'Level Up Marketplaces · Цифрова торгівля з Бергамо, з 2024 року',
      description: 'Level Up Marketplaces — незалежний бізнес у сфері електронної комерції, заснований у 2024 році в Бергамо (Італія) Вʼячеславом Сергієнком. Продаж через маркетплейси, Amazon і FBA.',
      h1: 'Цифрова торгівля. Досвід. Бачення.',
      lead: 'Ми працюємо у сфері електронної комерції з 2024 року з підходом, орієнтованим на якість, ефективність і сталий розвиток.',
      introTitle: 'Незалежний бізнес у сфері електронної комерції',
      intro: 'Level Up Marketplaces — незалежний бізнес, заснований у 2024 році в Бергамо (Італія) Вʼячеславом Сергієнком. Ми продаємо товари через онлайн-маркетплейси; основний канал — Amazon, основний ринок — Італія.',
      facts: [['Рік заснування', '2024'], ['Місцезнаходження', 'Бергамо, Італія'], ['Основний ринок', 'Італія'], ['Основний канал', 'Amazon · FBA']],
      activityTitle: 'Чим ми займаємося',
      visionTitle: 'Наше бачення',
      visionQuote: 'Майбутнє торгівлі тісно повʼязане з цифровими технологіями та розвитком маркетплейсів.',
      founderTitle: 'Засновник',
      founderText: 'Вʼячеслав Сергієнко заснував Level Up Marketplaces у 2024 році й особисто веде щоденну роботу бізнесу.',
    },
    about: {
      title: 'Про нас · Level Up Marketplaces',
      description: 'Level Up Marketplaces — незалежний бізнес у сфері електронної комерції, заснований у 2024 році в Бергамо (Італія) Вʼячеславом Сергієнком.',
      h1: 'Про нас',
      lead: 'Незалежний бізнес у сфері електронної комерції, заснований у 2024 році в Італії.',
      body: `<p>Level Up Marketplaces — незалежний бізнес у сфері електронної комерції. Його засновано у 2024 році в Бергамо; він зареєстрований як індивідуальне підприємство (impresa individuale) на імʼя Sergiienko Viacheslav.</p>
<p>Ми продаємо товари через онлайн-маркетплейси. Наш основний канал — Amazon, де ми використовуємо логістику FBA. Основний ринок сьогодні — Італія, а з часом ми розглядаємо й інші європейські країни.</p>
<p>Ми невеликий бізнес із прямим підходом: рішення ухвалює той, хто щодня працює з товарами, запасами та поставками.</p>`,
      founderTitle: 'Засновник',
      founderName: 'Вʼячеслав Сергієнко (Viacheslav Sergiienko)',
      founderRole: 'Засновник Level Up Marketplaces',
      founderText: `<p>Вʼячеслав Сергієнко заснував Level Up Marketplaces у 2024 році в Бергамо й особисто веде бізнес: від вибору товарів до управління запасами та організації поставок.</p>
<p>У розділі статей на цьому сайті він ділиться спостереженнями та досвідом щодо онлайн-торгівлі й маркетплейсів.</p>`,
      factsTitle: 'Коротко',
    },
    activity: {
      title: 'Наша діяльність · Level Up Marketplaces',
      description: 'Продаж через маркетплейси, Amazon і логістика FBA, аналіз попиту, управління запасами та організація поставок: діяльність Level Up Marketplaces.',
      h1: 'Наша діяльність',
      lead: 'Ми продаємо товари через онлайн-маркетплейси. Ось як ми працюємо щодня.',
      note: 'Усе описане тут — наша власна підприємницька діяльність, яку ми ведемо самостійно, а не послуги для третіх осіб.',
    },
    vision: {
      title: 'Наше бачення · Level Up Marketplaces',
      description: 'Торгівля змінюється: онлайн-покупки зростають, а маркетплейси стають центральними. Бачення професійної торгівлі від Level Up Marketplaces.',
      h1: 'Наше бачення',
      lead: 'Світ торгівлі змінюється.',
      body: `<p>Споживачі дедалі частіше обирають онлайн-покупки, а електронна комерція стає важливою частиною сучасної економіки.</p>
<p>Ми переконані, що майбутнє торгівлі тісно повʼязане з цифровими технологіями та розвитком маркетплейсів.</p>
<p>Присутність в онлайн-просторі стає важливою складовою розвитку сучасного бізнесу.</p>`,
      principlesTitle: 'Як ми розуміємо професійну торгівлю',
    },
    articles: {
      title: 'Статті · Level Up Marketplaces',
      description: 'Статті Level Up Marketplaces про електронну комерцію, Amazon і маркетплейси, логістику, поведінку споживачів і штучний інтелект у бізнесі.',
      h1: 'Статті',
      lead: 'Статті та спостереження про електронну комерцію, засновані на нашому власному досвіді.',
      topicsTitle: 'Теми',
    },
    contact: {
      title: 'Контакти · Level Up Marketplaces',
      description: 'Контакти та офіційні профілі Level Up Marketplaces: Amazon, LinkedIn і YouTube. Бергамо, Італія.',
      h1: 'Контакти',
      lead: 'Наші контакти та офіційні профілі.',
      emailLabel: 'Email', pecLabel: 'PEC (сертифікована пошта)', locationLabel: 'Місцезнаходження', profilesTitle: 'Офіційні профілі',
      amazon: 'Магазин на Amazon.it', linkedin: 'Вʼячеслав Сергієнко в LinkedIn', youtube: 'YouTube-канал',
      legalTitle: 'Реквізити', legalNameLabel: 'Юридична назва',
    },
  },
};
