// Static RO/RU/EN landing content for the London market hub. No external or user-supplied HTML.
// Wording stays within /reinsurance: placement through Gallagher Specialty, no claim of direct Lloyd's access.
type Lang = 'ro' | 'ru' | 'en';

const svg = {
  scale: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 28h24M8 28V12M16 28V6M24 28v-9"></path></svg>',
  bank: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12 16 4l13 8M5 12h22M7 12v12M13 12v12M19 12v12M25 12v12M3 28h26"></path></svg>',
  globe: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="16" cy="16" r="12"></circle><path d="M4 16h24M16 4c4 4 4 20 0 24M16 4c-4 4-4 20 0 24"></path></svg>',
  lock: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="14" width="20" height="14" rx="2"></rect><path d="M10 14V9a6 6 0 0 1 12 0v5M16 20v3"></path></svg>',
  crane: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 28V4h3v24M4 28h12M11 6h17l-3 4H11M25 10v8M22 18h6v4h-6z"></path></svg>',
  phone: '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.56 2.81.69A2 2 0 0 1 22 16.92z"></path></svg>',
  mail: '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m2 6 10 7 10-7"></path></svg>',
};

type Item = { name: string; desc: string; href?: string };
type Card = { title: string; sub: string; p: string; list: string[]; href?: string; link: string };
type Copy = {
  title: string; description: string; h1: string;
  eyebrow: string; h1Html: string; lead: string; ctaPrimary: string; ctaSecondary: string; micro: string;
  strip: [string, string, string][];
  whenEyebrow: string; whenH2: string; whenP: string;
  when: { code: string; title: string; sub: string; p: string; list: string[]; icon: string }[];
  whenNote: string;
  specEyebrow: string; specH2: string; specP: string; items: Item[];
  detailEyebrow: string; detailH2: string; detailP: string; cyber: Card; car: Card; detailNote: string;
  stepsEyebrow: string; stepsH2: string; stepsP: string; steps: [string, string, string][];
  specsTitle: string; specs: [string, string][];
  faqTitle: string; faqIntro: string; faq: { question: string; answer: string }[];
  contactEyebrow: string; contactH2: string; contactLine: string; contactLead: string;
  mailSubject: string; mailBtn: string; callBtn: string; phoneLabel: string; mailLabel: string; brokingNote: string;
};

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const copy: Record<Lang, Copy> = {
  ro: {
    title: 'Riscuri speciale și piața londoneză | ING Broker',
    description: 'Construcții CAR/EAR, cyber, energie și alte riscuri mari din Moldova, plasate și în piața de asigurări din Londra prin Gallagher Specialty.',
    h1: 'Riscurile mari ale companiei, plasate și la Londra.',
    eyebrow: 'Riscuri speciale / Piața internațională',
    h1Html: 'Riscurile mari ale companiei, <span class="heading-accent">plasate și la Londra.</span>',
    lead: 'Când asigurătorii din Moldova nu au capacitatea sau acoperirea cerută de finanțator, ING Broker duce riscul și în piața de asigurări din Londra, prin partenerul Gallagher Specialty.',
    ctaPrimary: 'Solicită analiza riscului', ctaSecondary: 'Vezi specializările',
    micro: "Nu promitem acces direct la Lloyd's. Asigurătorii participanți, capacitatea și condițiile se confirmă pentru fiecare dosar.",
    strip: [['CAR/EAR', 'Construcții și montaj', 'Proiecte BERD, BEI și UE'], ['CYBER', 'Riscuri cibernetice', 'Ransomware, date, întrerupere'], ['ENERGY', 'Energie și regenerabile', 'Parcuri eoliene și solare']],
    whenEyebrow: 'Când are sens', whenH2: 'Trei situații în care<br>piața locală nu ajunge.',
    whenP: 'Majoritatea riscurilor se plasează la asigurătorii din Moldova. Piața internațională intră în discuție doar când un risc o cere.',
    when: [
      { code: 'CAPACITATE', title: 'Limita depășește capacitatea locală', sub: 'Valori mari într-un singur loc', p: 'Un proiect de construcție de zeci de milioane de euro sau un parc fotovoltaic poate cere o limită pe care asigurătorii locali nu o rețin singuri.', list: ['Construcții și montaj de valoare mare.', 'Fabrici, depozite și centre logistice.', 'Parcuri eoliene și solare.'], icon: svg.scale },
      { code: 'FINANȚATOR', title: 'Finanțatorul cere standarde internaționale', sub: 'Cerințe contractuale', p: 'BERD, BEI și băncile comerciale verifică formularul poliței, clauzele și asigurătorul înainte de a elibera banii.', list: ['Clauze în favoarea finanțatorului.', 'Acoperire de la construcție până la exploatare.', 'Due diligence de asigurare pentru creditori.'], icon: svg.bank },
      { code: 'PRODUS RAR', title: 'Riscul nu are ofertă în Moldova', sub: 'Acoperiri rare pe piața locală', p: 'Unele riscuri nu se vând încă local sau se vând doar cu limite mici.', list: ['Cyber, cu răspuns la incident.', 'D&O pentru companii cu acționari străini.', 'Riscuri politice și credit comercial.', 'Retragerea produselor de pe piață.'], icon: svg.globe },
    ],
    whenNote: 'Dacă legislația Republicii Moldova cere ca polița să fie emisă de un asigurător licențiat local, polița se emite în Moldova, iar riscul se reasigură în piața internațională. Forma exactă se stabilește pentru fiecare dosar.',
    specEyebrow: 'Specializări', specH2: 'Ce putem plasa <span class="heading-accent">prin echipele din Londra.</span>',
    specP: 'Lista urmează specializările Gallagher Specialty care contează pentru companiile din Moldova. Riscurile cu link au deja o pagină detaliată.',
    items: [
      { name: 'Construcții și montaj (CAR/EAR)', desc: 'Lucrări, utilaje, întârzieri la punerea în funcțiune', href: '/servicii/asigurari-constructii-car-ear' },
      { name: 'Riscuri cibernetice (cyber)', desc: 'Incidente, ransomware, date, întreruperea activității', href: '/servicii/asigurare-cyber-moldova' },
      { name: 'Energie și regenerabile', desc: 'Construcție, exploatare, pierderea producției', href: '/renewable-energy' },
      { name: 'Răspunderea directorilor (D&O)', desc: 'Directori, administratori, acționari', href: '/servicii/asigurare-do-directori-administratori' },
      { name: 'Răspundere profesională', desc: 'IT, ingineri, arhitecți, consultanți', href: '/servicii/asigurare-raspundere-profesionala' },
      { name: 'Bunuri și pierdere de profit', desc: 'Fabrici, depozite, retail, hoteluri', href: '/property-assets' },
      { name: 'Cargo și stocuri', desc: 'Mărfuri în tranzit și în depozit', href: '/business/cargo' },
      { name: 'Răspundere civilă și produse', desc: 'Producători, distribuitori, transportatori' },
      { name: 'Instituții financiare', desc: 'Bănci, organizații de creditare, fintech' },
      { name: 'Riscuri politice și credit comercial', desc: 'Exportatori, investitori, finanțatori' },
      { name: 'Fuziuni și achiziții', desc: 'Asigurarea declarațiilor și garanțiilor (W&I)' },
      { name: 'Gestionarea crizelor', desc: 'Terorism, răpire, evacuare' },
      { name: 'Retragerea produselor', desc: 'Alimente, componente auto, medicamente' },
      { name: 'Aviație și drone', desc: 'Aeronave, aeroporturi, operatori de drone' },
      { name: 'Agricultură, animale, acvacultură', desc: 'Ferme mari, crescătorii, piscicultură' },
      { name: 'Bunuri de valoare', desc: 'Artă, bijuterii, numerar în tranzit' },
      { name: 'Malpraxis medical și studii clinice', desc: 'Clinici, spitale private, cercetare' },
      { name: 'Soluții parametrice pentru vreme', desc: 'Plată la un prag de vânt, ploaie sau temperatură' },
    ],
    detailEyebrow: 'În detaliu', detailH2: 'Cyber și construcții:<br>ce se poate cere.',
    detailP: 'Acoperirile de mai jos se pot solicita la plasare. Fiecare se acceptă după analiza riscului, cu limite și excluderi proprii.',
    cyber: { title: 'Asigurare cyber', sub: 'Pentru companii care depind de sisteme și date', p: 'Pentru o companie care lucrează cu clienți din UE, un incident de securitate aduce costuri imediate, cereri de despăgubire și oprirea activității.', list: ['Costuri de răspuns la incident: experți IT, avocați, notificarea persoanelor afectate.', 'Linie de urgență 24/7 către specialiști, dacă e inclusă.', 'Pierderea de venit din întreruperea sistemelor.', 'Extorcare cibernetică (ransomware).', 'Fraudă informatică, inclusiv instrucțiuni de plată false, prin extensie.', 'Răspundere față de terți pentru date și securitate.', 'Restaurarea datelor și a sistemelor.', 'Apărare în procedurile autorităților de protecție a datelor.'], href: '/servicii/asigurare-cyber-moldova', link: 'Pagina asigurării cyber' },
    car: { title: 'Construcții și montaj', sub: 'Pentru antreprenori, beneficiari și finanțatori', p: 'Pe proiectele mari, finanțatorul cere de obicei o poliță care urmează proiectul de la șantier până la exploatare.', list: ['CAR/EAR: daune la lucrări și la montaj.', 'Utilaje și echipamente de construcție.', 'Întârzierea punerii în funcțiune și profitul pierdut.', 'Răspundere civilă față de terți și pentru poluare.', 'Defecte ascunse după predare.', 'Cargo de proiect și întârzieri cauzate de transport.', 'Trecere fără întrerupere de la construcție la exploatare.', 'Terorism și risc politic.'], href: '/servicii/asigurari-constructii-car-ear', link: 'Pagina asigurării CAR/EAR' },
    detailNote: 'Lista este orientativă. Ce se poate acoperi depinde de proiect, de țară și de asigurătorii care acceptă riscul.',
    stepsEyebrow: 'Cum lucrăm', stepsH2: 'De la dosarul tău<br>la cotația din Londra.',
    stepsP: 'ING Broker rămâne interlocutorul tău de la prima întrebare până la daună. Gallagher Specialty plasează riscul în piața internațională.',
    steps: [['01 / DOSAR', 'Pregătim informațiile', 'Descrierea activității, valorile, istoricul daunelor pe ultimii 5 ani și cerințele finanțatorului, structurate și traduse în engleză.'], ['02 / PLASARE', 'Cerem cotații', 'Trimitem dosarul asigurătorilor din Moldova și, prin Gallagher Specialty, pieței de la Londra. Comparăm condițiile, nu doar prețul.'], ['03 / EMITERE', 'Emitem și urmărim', 'După acceptarea ofertei urmărim emiterea poliței, plățile, reînnoirea și dosarele de daună.']],
    specsTitle: 'Ce trebuie pentru o primă analiză',
    specs: [['Activitatea și țările', 'Ce face compania și unde.'], ['Valorile', 'Bunuri, contract sau proiect.'], ['Limita cerută', 'Cea dorită sau cea din contract.'], ['Istoricul daunelor', 'Ultimii 5 ani, dacă există.'], ['Cerințele finanțatorului', 'Clauzele din contractul de finanțare.'], ['Pentru cyber', 'Chestionarul de securitate completat.']],
    faqTitle: 'Întrebări frecvente', faqIntro: 'Ce trebuie știut despre plasarea riscurilor în piața internațională.',
    faq: [
      { question: "Aveți acces direct la Lloyd's?", answer: 'Nu direct. Plasăm riscurile prin Gallagher Specialty, broker cu echipe de specialitate la Londra. Asigurătorii care participă se confirmă pentru fiecare dosar.' },
      { question: 'Ce riscuri merită duse la Londra?', answer: 'Riscurile cu limite mari, cele pentru care finanțatorul cere standarde internaționale și cele fără ofertă în Moldova. Pentru restul, piața locală e de obicei suficientă.' },
      { question: 'Polița va fi emisă de un asigurător străin?', answer: 'Depinde de risc și de legislație. Dacă este nevoie de un asigurător licențiat în Moldova, polița se emite local, iar riscul se reasigură în piața internațională.' },
      { question: 'Cât durează o plasare?', answer: 'Depinde de complexitatea riscului și de cât de complet e dosarul. Un dosar cu toate datele, în engleză, scurtează timpul de răspuns.' },
      { question: 'Pot cere doar o a doua opinie pentru polița actuală?', answer: 'Da. Putem analiza polița și condițiile de reînnoire înainte de a cere cotații noi.' },
    ],
    contactEyebrow: 'Riscuri speciale', contactH2: 'Hai să analizăm riscurile', contactLine: 'pe care piața locală nu le acoperă.',
    contactLead: 'Trimite descrierea activității, valoarea proiectului sau limita cerută și termenul. Revenim cu întrebările necesare pentru plasare.',
    mailSubject: 'Solicitare analiză risc - piața londoneză', mailBtn: 'Solicită analiza prin e-mail', callBtn: 'Sună consultantul', phoneLabel: 'Telefon', mailLabel: 'E-mail',
    brokingNote: 'ING Broker intermediază și explică opțiunile disponibile; asigurătorul preia riscul și decide asupra despăgubirii potrivit contractului și legislației aplicabile. Gallagher Specialty este o marcă Arthur J. Gallagher & Co. Prezentarea este informativă și nu reprezintă ofertă fermă sau confirmare a acoperirii.',
  },
  ru: {
    title: 'Особые риски и лондонский рынок | ING Broker',
    description: 'Строительство CAR/EAR, кибер, энергетика и другие крупные риски из Молдовы с размещением на лондонском страховом рынке через Gallagher Specialty.',
    h1: 'Крупные риски компании с размещением и в Лондоне.',
    eyebrow: 'Особые риски / Международный рынок',
    h1Html: 'Крупные риски компании <span class="heading-accent">с размещением и в Лондоне.</span>',
    lead: 'Когда у страховщиков Молдовы нет нужной емкости или покрытия, которого требует кредитор, ING Broker размещает риск и на страховом рынке Лондона через партнера Gallagher Specialty.',
    ctaPrimary: 'Запросить анализ риска', ctaSecondary: 'Смотреть направления',
    micro: "Мы не обещаем прямой доступ к Lloyd's. Участвующие страховщики, емкость и условия подтверждаются по каждому досье.",
    strip: [['CAR/EAR', 'Строительство и монтаж', 'Проекты ЕБРР, ЕИБ и ЕС'], ['CYBER', 'Киберриски', 'Ransomware, данные, простой'], ['ENERGY', 'Энергетика и ВИЭ', 'Ветровые и солнечные парки']],
    whenEyebrow: 'Когда это нужно', whenH2: 'Три ситуации, когда<br>местного рынка недостаточно.',
    whenP: 'Большинство рисков размещается у страховщиков Молдовы. Международный рынок нужен, только когда этого требует сам риск.',
    when: [
      { code: 'ЕМКОСТЬ', title: 'Лимит превышает местную емкость', sub: 'Крупные ценности в одном месте', p: 'Стройка стоимостью в десятки миллионов евро или солнечный парк может требовать лимита, который местные страховщики не удерживают сами.', list: ['Крупное строительство и монтаж.', 'Заводы, склады и логистические центры.', 'Ветровые и солнечные парки.'], icon: svg.scale },
      { code: 'КРЕДИТОР', title: 'Кредитор требует международных стандартов', sub: 'Договорные требования', p: 'ЕБРР, ЕИБ и коммерческие банки проверяют форму полиса, оговорки и страховщика до выдачи средств.', list: ['Оговорки в пользу кредитора.', 'Покрытие от строительства до эксплуатации.', 'Страховой due diligence для кредиторов.'], icon: svg.bank },
      { code: 'РЕДКИЙ ПРОДУКТ', title: 'На риск нет предложения в Молдове', sub: 'Редкие покрытия на местном рынке', p: 'Некоторые риски пока не продаются локально или продаются только с малыми лимитами.', list: ['Кибер с реагированием на инциденты.', 'D&O для компаний с иностранными акционерами.', 'Политические риски и торговые кредиты.', 'Отзыв продукции с рынка.'], icon: svg.globe },
    ],
    whenNote: 'Если законодательство Республики Молдова требует, чтобы полис выдал местный лицензированный страховщик, полис выдается в Молдове, а риск перестраховывается на международном рынке. Точная схема определяется по каждому досье.',
    specEyebrow: 'Направления', specH2: 'Что мы можем разместить <span class="heading-accent">через команды в Лондоне.</span>',
    specP: 'Список повторяет направления Gallagher Specialty, важные для компаний Молдовы. У рисков со ссылкой есть отдельная подробная страница.',
    items: [
      { name: 'Строительство и монтаж (CAR/EAR)', desc: 'Работы, техника, задержка ввода в эксплуатацию' },
      { name: 'Киберриски', desc: 'Инциденты, ransomware, данные, простой', href: '/ru/servicii/asigurare-cyber-moldova' },
      { name: 'Энергетика и ВИЭ', desc: 'Строительство, эксплуатация, потеря выработки' },
      { name: 'Ответственность директоров (D&O)', desc: 'Директора, администраторы, акционеры', href: '/ru/servicii/asigurare-do-directori-administratori' },
      { name: 'Профессиональная ответственность', desc: 'IT, инженеры, архитекторы, консультанты', href: '/ru/servicii/asigurare-raspundere-profesionala' },
      { name: 'Имущество и потеря прибыли', desc: 'Заводы, склады, ритейл, гостиницы' },
      { name: 'Грузы и запасы', desc: 'Товары в пути и на складе', href: '/ru/business/cargo' },
      { name: 'Гражданская ответственность и продукция', desc: 'Производители, дистрибьюторы, перевозчики' },
      { name: 'Финансовые учреждения', desc: 'Банки, кредитные организации, финтех' },
      { name: 'Политические риски и торговые кредиты', desc: 'Экспортеры, инвесторы, кредиторы' },
      { name: 'Слияния и поглощения', desc: 'Страхование заверений и гарантий (W&I)' },
      { name: 'Кризисное управление', desc: 'Терроризм, похищение, эвакуация' },
      { name: 'Отзыв продукции', desc: 'Продукты питания, автокомпоненты, лекарства' },
      { name: 'Авиация и дроны', desc: 'Воздушные суда, аэропорты, операторы дронов' },
      { name: 'Сельское хозяйство, животные, аквакультура', desc: 'Крупные фермы, животноводство, рыбоводство' },
      { name: 'Ценности', desc: 'Искусство, ювелирные изделия, инкассация' },
      { name: 'Медицинская ответственность и клинические исследования', desc: 'Клиники, частные больницы, исследования' },
      { name: 'Параметрические решения по погоде', desc: 'Выплата при пороге ветра, осадков или температуры' },
    ],
    detailEyebrow: 'Подробно', detailH2: 'Кибер и строительство:<br>что можно запросить.',
    detailP: 'Покрытия ниже можно запросить при размещении. Каждое принимается после анализа риска, со своими лимитами и исключениями.',
    cyber: { title: 'Киберстрахование', sub: 'Для компаний, зависящих от систем и данных', p: 'Для компании, работающей с клиентами из ЕС, инцидент безопасности означает срочные расходы, претензии и остановку работы.', list: ['Расходы на реагирование: IT-эксперты, юристы, уведомление пострадавших.', 'Круглосуточная линия к специалистам, если включена.', 'Потеря дохода из-за простоя систем.', 'Кибервымогательство (ransomware).', 'Компьютерное мошенничество, включая поддельные платежные инструкции, по расширению.', 'Ответственность перед третьими лицами за данные и безопасность.', 'Восстановление данных и систем.', 'Защита в процедурах органов по защите данных.'], href: '/ru/servicii/asigurare-cyber-moldova', link: 'Страница киберстрахования' },
    car: { title: 'Строительство и монтаж', sub: 'Для подрядчиков, заказчиков и кредиторов', p: 'На крупных проектах кредитор обычно требует полис, который сопровождает проект от стройки до эксплуатации.', list: ['CAR/EAR: ущерб работам и монтажу.', 'Строительная техника и оборудование.', 'Задержка ввода в эксплуатацию и упущенная прибыль.', 'Ответственность перед третьими лицами и за загрязнение.', 'Скрытые дефекты после сдачи.', 'Проектные грузы и задержки из-за перевозки.', 'Непрерывный переход от строительства к эксплуатации.', 'Терроризм и политический риск.'], link: '' },
    detailNote: 'Список ориентировочный. Покрытие зависит от проекта, страны и страховщиков, которые принимают риск.',
    stepsEyebrow: 'Как мы работаем', stepsH2: 'От вашего досье<br>до котировки из Лондона.',
    stepsP: 'ING Broker остается вашим контактом от первого вопроса до убытка. Gallagher Specialty размещает риск на международном рынке.',
    steps: [['01 / ДОСЬЕ', 'Готовим информацию', 'Описание деятельности, стоимость, история убытков за 5 лет и требования кредитора, структурированные и переведенные на английский.'], ['02 / РАЗМЕЩЕНИЕ', 'Запрашиваем котировки', 'Отправляем досье страховщикам Молдовы и через Gallagher Specialty на рынок Лондона. Сравниваем условия, а не только цену.'], ['03 / ВЫДАЧА', 'Выдаем и сопровождаем', 'После принятия предложения сопровождаем выдачу полиса, платежи, продление и урегулирование убытков.']],
    specsTitle: 'Что нужно для первичного анализа',
    specs: [['Деятельность и страны', 'Чем занимается компания и где.'], ['Стоимость', 'Имущество, договор или проект.'], ['Требуемый лимит', 'Желаемый или по договору.'], ['История убытков', 'Последние 5 лет, если есть.'], ['Требования кредитора', 'Оговорки договора финансирования.'], ['Для кибер', 'Заполненный опросник по безопасности.']],
    faqTitle: 'Частые вопросы', faqIntro: 'Что важно знать о размещении рисков на международном рынке.',
    faq: [
      { question: "У вас есть прямой доступ к Lloyd's?", answer: 'Не прямой. Мы размещаем риски через Gallagher Specialty, брокера со специализированными командами в Лондоне. Участвующие страховщики подтверждаются по каждому досье.' },
      { question: 'Какие риски стоит размещать в Лондоне?', answer: 'Риски с крупными лимитами, риски, для которых кредитор требует международных стандартов, и риски без предложения в Молдове. Для остальных обычно достаточно местного рынка.' },
      { question: 'Полис выдаст иностранный страховщик?', answer: 'Зависит от риска и законодательства. Если нужен страховщик с лицензией в Молдове, полис выдается локально, а риск перестраховывается на международном рынке.' },
      { question: 'Сколько длится размещение?', answer: 'Зависит от сложности риска и полноты досье. Полное досье на английском сокращает время ответа.' },
      { question: 'Можно запросить только второе мнение по текущему полису?', answer: 'Да. Мы можем проанализировать полис и условия продления до запроса новых котировок.' },
    ],
    contactEyebrow: 'Особые риски', contactH2: 'Давайте разберем риски,', contactLine: 'которые не покрывает местный рынок.',
    contactLead: 'Отправьте описание деятельности, стоимость проекта или требуемый лимит и срок. Мы вернемся с вопросами, нужными для размещения.',
    mailSubject: 'Запрос анализа риска - лондонский рынок', mailBtn: 'Запросить анализ по e-mail', callBtn: 'Позвонить консультанту', phoneLabel: 'Телефон', mailLabel: 'E-mail',
    brokingNote: 'ING Broker является посредником и объясняет доступные варианты; страховщик принимает риск и решает вопрос о возмещении согласно договору и применимому законодательству. Gallagher Specialty является маркой Arthur J. Gallagher & Co. Информация носит ознакомительный характер и не является твердой офертой или подтверждением покрытия.',
  },
  en: {
    title: 'Specialty risks and the London market | ING Broker',
    description: 'CAR/EAR construction, cyber, energy and other large risks from Moldova, also placed in the London insurance market through Gallagher Specialty.',
    h1: "Your company's large risks, placed in London too.",
    eyebrow: 'Specialty risks / International market',
    h1Html: 'Your company\'s large risks, <span class="heading-accent">placed in London too.</span>',
    lead: 'When insurers in Moldova lack the capacity or the cover a lender asks for, ING Broker also takes the risk to the London insurance market through its partner Gallagher Specialty.',
    ctaPrimary: 'Request a risk review', ctaSecondary: 'See the specialisms',
    micro: "We do not claim direct access to Lloyd's. Participating insurers, capacity and terms are confirmed for each file.",
    strip: [['CAR/EAR', 'Construction and erection', 'EBRD, EIB and EU projects'], ['CYBER', 'Cyber risk', 'Ransomware, data, downtime'], ['ENERGY', 'Energy and renewables', 'Wind and solar parks']],
    whenEyebrow: 'When it makes sense', whenH2: 'Three cases where<br>the local market falls short.',
    whenP: 'Most risks are placed with insurers in Moldova. The international market comes in only when a risk needs it.',
    when: [
      { code: 'CAPACITY', title: 'The limit exceeds local capacity', sub: 'High values in one place', p: 'A construction project worth tens of millions of euros or a solar park can need a limit that local insurers cannot retain alone.', list: ['Large construction and erection works.', 'Factories, warehouses and logistics centres.', 'Wind and solar parks.'], icon: svg.scale },
      { code: 'LENDER', title: 'The lender asks for international standards', sub: 'Contract requirements', p: 'The EBRD, the EIB and commercial banks check the policy form, clauses and insurer before releasing funds.', list: ['Clauses in favour of the lender.', 'Cover from construction through operation.', 'Insurance due diligence for lenders.'], icon: svg.bank },
      { code: 'RARE COVER', title: 'There is no offer in Moldova', sub: 'Covers rare on the local market', p: 'Some risks are not yet sold locally, or only with low limits.', list: ['Cyber with incident response.', 'D&O for companies with foreign shareholders.', 'Political risk and trade credit.', 'Product recall.'], icon: svg.globe },
    ],
    whenNote: 'Where Moldovan law requires a locally licensed insurer, the policy is issued in Moldova and the risk is reinsured in the international market. The exact structure is set for each file.',
    specEyebrow: 'Specialisms', specH2: 'What we can place <span class="heading-accent">through the London teams.</span>',
    specP: 'The list follows the Gallagher Specialty lines that matter to companies in Moldova. Risks with a link already have a detailed page.',
    items: [
      { name: 'Construction and erection (CAR/EAR)', desc: 'Works, plant, delay in start-up' },
      { name: 'Cyber risk', desc: 'Incidents, ransomware, data, downtime', href: '/en/servicii/asigurare-cyber-moldova' },
      { name: 'Energy and renewables', desc: 'Construction, operation, loss of production' },
      { name: "Directors' and officers' liability (D&O)", desc: 'Directors, managers, shareholders', href: '/en/servicii/asigurare-do-directori-administratori' },
      { name: 'Professional indemnity', desc: 'IT, engineers, architects, consultants', href: '/en/servicii/asigurare-raspundere-profesionala' },
      { name: 'Property and business interruption', desc: 'Factories, warehouses, retail, hotels' },
      { name: 'Cargo and stock', desc: 'Goods in transit and in storage', href: '/en/business/cargo' },
      { name: 'General and product liability', desc: 'Manufacturers, distributors, carriers' },
      { name: 'Financial institutions', desc: 'Banks, lenders, fintech' },
      { name: 'Political risk and trade credit', desc: 'Exporters, investors, lenders' },
      { name: 'Mergers and acquisitions', desc: 'Warranty and indemnity insurance (W&I)' },
      { name: 'Crisis management', desc: 'Terrorism, kidnap, evacuation' },
      { name: 'Product recall', desc: 'Food, auto parts, medicines' },
      { name: 'Aviation and drones', desc: 'Aircraft, airports, drone operators' },
      { name: 'Agriculture, livestock, aquaculture', desc: 'Large farms, livestock, fish farming' },
      { name: 'Fine art and specie', desc: 'Art, jewellery, cash in transit' },
      { name: 'Medical malpractice and clinical trials', desc: 'Clinics, private hospitals, research' },
      { name: 'Parametric weather cover', desc: 'Payment at a wind, rain or temperature trigger' },
    ],
    detailEyebrow: 'In detail', detailH2: 'Cyber and construction:<br>what you can ask for.',
    detailP: 'The covers below can be requested at placement. Each is accepted after a risk review, with its own limits and exclusions.',
    cyber: { title: 'Cyber insurance', sub: 'For companies that depend on systems and data', p: 'For a company serving clients in the EU, a security incident brings immediate costs, claims and downtime.', list: ['Incident response costs: IT experts, lawyers, notifying affected people.', '24/7 hotline to specialists, where included.', 'Loss of income from system downtime.', 'Cyber extortion (ransomware).', 'Computer fraud, including fake payment instructions, by extension.', 'Third-party liability for data and security.', 'Restoring data and systems.', 'Defence in data protection authority proceedings.'], href: '/en/servicii/asigurare-cyber-moldova', link: 'Cyber insurance page' },
    car: { title: 'Construction and erection', sub: 'For contractors, owners and lenders', p: 'On large projects the lender usually asks for a policy that follows the project from site to operation.', list: ['CAR/EAR: damage to works and erection.', "Contractors' plant and equipment.", 'Delay in start-up and anticipated loss of profit.', 'Third-party and pollution liability.', 'Latent defects after handover.', 'Project cargo and transit delay.', 'Seamless cover from construction to operation.', 'Terrorism and political risk.'], link: '' },
    detailNote: 'The list is indicative. What can be covered depends on the project, the country and the insurers that accept the risk.',
    stepsEyebrow: 'How we work', stepsH2: 'From your file<br>to a London quote.',
    stepsP: 'ING Broker stays your contact from the first question to the claim. Gallagher Specialty places the risk in the international market.',
    steps: [['01 / FILE', 'We prepare the information', 'Business description, values, five-year claims history and lender requirements, structured and translated into English.'], ['02 / PLACEMENT', 'We request quotes', 'We send the file to insurers in Moldova and, through Gallagher Specialty, to the London market. We compare terms, not only price.'], ['03 / ISSUE', 'We issue and follow up', 'Once a quote is accepted, we follow the policy issue, payments, renewal and claims.']],
    specsTitle: 'What a first review needs',
    specs: [['Activity and countries', 'What the company does and where.'], ['Values', 'Property, contract or project.'], ['Limit required', 'The one wanted or set by contract.'], ['Claims history', 'Last 5 years, if any.'], ['Lender requirements', 'Clauses of the financing agreement.'], ['For cyber', 'A completed security questionnaire.']],
    faqTitle: 'Frequently asked questions', faqIntro: 'What to know about placing risks in the international market.',
    faq: [
      { question: "Do you have direct access to Lloyd's?", answer: 'Not directly. We place risks through Gallagher Specialty, a broker with specialist teams in London. Participating insurers are confirmed for each file.' },
      { question: 'Which risks are worth taking to London?', answer: 'Risks with high limits, risks for which the lender asks for international standards, and risks with no offer in Moldova. For the rest, the local market is usually enough.' },
      { question: 'Will a foreign insurer issue the policy?', answer: 'It depends on the risk and the law. Where a Moldovan licensed insurer is needed, the policy is issued locally and the risk is reinsured in the international market.' },
      { question: 'How long does a placement take?', answer: 'It depends on the complexity of the risk and how complete the file is. A complete file in English shortens the response time.' },
      { question: 'Can I ask only for a second opinion on my current policy?', answer: 'Yes. We can review the policy and the renewal terms before requesting new quotes.' },
    ],
    contactEyebrow: 'Specialty risks', contactH2: "Let's review the risks", contactLine: 'the local market does not cover.',
    contactLead: 'Send a description of the business, the project value or limit required, and the deadline. We will come back with the questions needed for placement.',
    mailSubject: 'Risk review request - London market', mailBtn: 'Request a review by e-mail', callBtn: 'Call the consultant', phoneLabel: 'Phone', mailLabel: 'E-mail',
    brokingNote: 'ING Broker intermediates and explains the available options; the insurer takes the risk and decides on any claim under the contract and applicable law. Gallagher Specialty is a trading name of Arthur J. Gallagher & Co. This page is for information only and is not a firm offer or confirmation of cover.',
  },
};

const link = (href: string | undefined, text: string) => href ? `<a href="${href}">${esc(text)}</a>` : esc(text);

// Pagina stă sub /reinsurance; primul segment din eyebrow duce înapoi la pagina părinte.
const parent: Record<Lang, { href: string; label: string; aria: string }> = {
  ro: { href: '/reinsurance', label: 'Reasigurări', aria: 'Cale de navigare' },
  ru: { href: '/ru/reinsurance', label: 'Перестрахование', aria: 'Навигационная цепочка' },
  en: { href: '/en/reinsurance', label: 'Reinsurance', aria: 'Breadcrumb' },
};

function render(c: Copy, l: Lang): string {
  const module = (code: string, icon: string, title: string, sub: string, p: string, list: string[], extra = '') =>
    `<article class="module"><span class="num">${esc(code)}</span><div class="tile">${icon}</div><h3>${esc(title)}</h3><p class="sub">${esc(sub)}</p><p>${esc(p)}</p><ul class="checklist">${list.map(i => `<li>${esc(i)}</li>`).join('')}</ul>${extra}</article>`;
  const pageLink = (href: string | undefined, text: string) => href ? `<p class="lm-more"><a class="btn secondary" href="${href}">${esc(text)}</a></p>` : '';
  return `
  <div class="hero" style="background-image:url('/images/london-20261205/hero.webp');background-image:image-set(url('/images/london-20261205/hero.webp') 1x,url('/images/london-20261205/hero-2560.webp') 1.5x,url('/images/london-20261205/hero-3840.webp') 2x)"><div class="wrap"><nav class="eyebrow lm-crumb" aria-label="${esc(parent[l].aria)}"><a href="${parent[l].href}">${esc(parent[l].label)}</a><span aria-hidden="true">/</span><span>${esc(c.eyebrow)}</span></nav><h1>${c.h1Html}</h1><p class="lead">${esc(c.lead)}</p><div class="actions"><a class="btn" href="#contact">${esc(c.ctaPrimary)}</a><a class="btn secondary" href="#specializari">${esc(c.ctaSecondary)}</a></div><p class="micro">${esc(c.micro)}</p></div></div>
  <div class="product-strip"><div class="wrap strip">${c.strip.map(([tag, name, small]) => `<div><span class="tag">${esc(tag)}</span><div><strong>${esc(name)}</strong><small>${esc(small)}</small></div></div>`).join('')}</div></div>
  <section id="cand"><div class="wrap"><div class="section-head"><div><div class="eyebrow">${esc(c.whenEyebrow)}</div><h2>${c.whenH2}</h2></div><p>${esc(c.whenP)}</p></div><div class="cards">${c.when.map(w => module(w.code, w.icon, w.title, w.sub, w.p, w.list)).join('')}</div><div class="note">${esc(c.whenNote)}</div></div></section>
  <section class="audience" id="specializari"><div class="wrap"><div class="section-head"><div><div class="eyebrow">${esc(c.specEyebrow)}</div><h2>${c.specH2}</h2></div><p>${esc(c.specP)}</p></div><ul class="aud-list lm-list">${c.items.map(i => `<li>${link(i.href, i.name)}<span>${esc(i.desc)}</span></li>`).join('')}</ul></div></section>
  <section id="detalii"><div class="wrap"><div class="section-head"><div><div class="eyebrow">${esc(c.detailEyebrow)}</div><h2>${c.detailH2}</h2></div><p>${esc(c.detailP)}</p></div><div class="cards lm-two">${module('CYBER', svg.lock, c.cyber.title, c.cyber.sub, c.cyber.p, c.cyber.list, pageLink(c.cyber.href, c.cyber.link))}${module('CAR / EAR', svg.crane, c.car.title, c.car.sub, c.car.p, c.car.list, pageLink(c.car.href, c.car.link))}</div><div class="note">${esc(c.detailNote)}</div></div></section>
  <section id="ofertare"><div class="wrap"><div class="section-head"><div><div class="eyebrow">${esc(c.stepsEyebrow)}</div><h2>${c.stepsH2}</h2></div><p>${esc(c.stepsP)}</p></div><div class="steps">${c.steps.map(([n, t, p]) => `<article class="step"><span>${esc(n)}</span><h3>${esc(t)}</h3><p>${esc(p)}</p></article>`).join('')}</div><div class="specs"><h3>${esc(c.specsTitle)}</h3><div class="spec-grid">${c.specs.map(([t, p]) => `<div><strong>${esc(t)}</strong>${esc(p)}</div>`).join('')}</div></div></div></section>
  <section class="faq" aria-labelledby="faq-title"><div class="wrap faq-layout"><div><h2 id="faq-title">${esc(c.faqTitle)}</h2><p class="faq-intro">${esc(c.faqIntro)}</p></div><div class="faq-list">${c.faq.map(f => `<details name="lm-faq"><summary>${esc(f.question)}</summary><p>${esc(f.answer)}</p></details>`).join('')}</div></div></section>
  <section id="contact" class="contact"><div class="wrap"><div class="eyebrow">${esc(c.contactEyebrow)}</div><h2>${esc(c.contactH2)} <span class="cta-line">${esc(c.contactLine)}</span></h2><p class="lead">${esc(c.contactLead)}</p><div class="actions"><a class="btn" href="mailto:andrei.moraru@ingbroker.md?subject=${encodeURIComponent(c.mailSubject)}">${esc(c.mailBtn)}</a><a class="btn secondary" href="tel:+37369526003">${esc(c.callBtn)}</a></div><div class="contact-info"><strong class="contact-name">Moraru Andrei</strong><div class="contact-cards"><a class="contact-card" href="tel:+37369526003"><span class="contact-icon">${svg.phone}</span><span class="contact-copy"><span class="contact-label">${esc(c.phoneLabel)}</span><span class="contact-value">+373 69 526 003</span></span></a><a class="contact-card" href="mailto:andrei.moraru@ingbroker.md"><span class="contact-icon">${svg.mail}</span><span class="contact-copy"><span class="contact-label">${esc(c.mailLabel)}</span><span class="contact-value">andrei.moraru@ingbroker.md</span></span></a></div></div><p class="broking-note">${esc(c.brokingNote)}</p></div></section>
`;
}

export const londonMarketContent = Object.fromEntries(
  (Object.keys(copy) as Lang[]).map(l => [l, { html: render(copy[l], l), title: copy[l].title, description: copy[l].description, h1: copy[l].h1, faq: copy[l].faq }]),
) as Record<Lang, { html: string; title: string; description: string; h1: string; faq: { question: string; answer: string }[] }>;
