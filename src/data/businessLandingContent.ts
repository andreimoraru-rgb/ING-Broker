// Static RO/RU/EN content for two /business landings (06.12.2026): product liability and the SME package.
// Same shell as londonMarketContent: reviewed static HTML, no external or user-supplied input.
// Facts about Directive (EU) 2024/2853 come from the EUR-Lex summary consulted on 06.12.2026.
// No prices, limits, insurer names or promises of cover: the insurer confirms terms for each file.
type Lang = 'ro' | 'ru' | 'en';

const icon = (d: string) => `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const svg = {
  chip: icon('<rect x="9" y="9" width="14" height="14" rx="2"></rect><path d="M13 13h6v6h-6zM13 4v5M19 4v5M13 23v5M19 23v5M4 13h5M4 19h5M23 13h5M23 19h5"></path>'),
  globe: icon('<circle cx="16" cy="16" r="12"></circle><path d="M4 16h24M16 4c4 4 4 20 0 24M16 4c-4 4-4 20 0 24"></path>'),
  doc: icon('<path d="M8 4h11l5 5v19H8z"></path><path d="M19 4v5h5M12 15h8M12 19h8M12 23h5"></path>'),
  building: icon('<path d="M5 28V10l11-6 11 6v18M3 28h26M11 28v-7h10v7M10 13h3M19 13h3M10 17h3M19 17h3"></path>'),
  people: icon('<circle cx="11" cy="11" r="4"></circle><circle cx="22" cy="12" r="3"></circle><path d="M3 27c0-5 4-8 8-8s8 3 8 8M19 20c1-.6 2-.9 3-.9 3.5 0 7 2.5 7 7"></path>'),
  helmet: icon('<rect x="4" y="10" width="24" height="17" rx="2.5"></rect><path d="M12 10V7.5A1.5 1.5 0 0 1 13.5 6h5A1.5 1.5 0 0 1 20 7.5V10M16 14v9M11.5 18.5h9"></path>'),
  phone: '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.56 2.81.69A2 2 0 0 1 22 16.92z"></path></svg>',
  mail: '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m2 6 10 7 10-7"></path></svg>',
};

type Item = { name: string; desc: string; href?: string };
type Module = { code: string; icon: string; title: string; sub: string; p: string; list: string[]; href?: string; link?: string };
type Box = { title: string; sub: string; list: string[]; href?: string; link?: string };
type Copy = {
  title: string; description: string; h1: string;
  crumb: string; eyebrow: string; h1Html: string; lead: string; ctaPrimary: string; ctaSecondary: string; micro: string;
  strip: [string, string, string][];
  s1Eyebrow: string; s1H2: string; s1P: string; s1: Module[]; s1Note: string;
  audEyebrow: string; audH2: string; audP: string; aud: Item[];
  covEyebrow: string; covH2: string; covP: string; yes: Box; no: Box; covNote: string;
  stepsEyebrow: string; stepsH2: string; stepsP: string; steps: [string, string, string][];
  specsTitle: string; specs: [string, string][];
  faqTitle: string; faqIntro: string; faq: { question: string; answer: string }[];
  trust: string; sources?: { label: string; href: string }[];
  contactEyebrow: string; contactH2: string; contactLine: string; contactLead: string;
  mailSubject: string; mailBtn: string; callBtn: string; phoneLabel: string; mailLabel: string; brokingNote: string;
};
type Page = { anchor: string; image: string; copy: Record<Lang, Copy> };

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const parent: Record<Lang, { href: string; aria: string }> = {
  ro: { href: '/business', aria: 'Cale de navigare' },
  ru: { href: '/ru/business', aria: 'Навигационная цепочка' },
  en: { href: '/en/business', aria: 'Breadcrumb' },
};

const brokingNote = {
  ro: 'ING Broker intermediază și explică opțiunile disponibile; asigurătorul preia riscul și decide asupra despăgubirii potrivit contractului și legislației aplicabile. Prezentarea este informativă și nu reprezintă ofertă fermă sau confirmare a acoperirii.',
  ru: 'ING Broker является посредником и объясняет доступные варианты; страховщик принимает риск и решает вопрос о возмещении согласно договору и применимому законодательству. Информация носит ознакомительный характер и не является твердой офертой или подтверждением покрытия.',
  en: 'ING Broker intermediates and explains the available options; the insurer takes the risk and decides on any claim under the contract and applicable law. This page is for information only and is not a firm offer or confirmation of cover.',
};

const eurLex = 'https://eur-lex.europa.eu/EN/legal-content/summary/defective-products-liability.html';

const productLiability: Page = {
  anchor: 'ce-se-schimba',
  image: '/images/business-20261206/raspundere-produs.webp',
  copy: {
    ro: {
      title: 'Răspunderea civilă pentru produse la export | ING Broker',
      description: 'Exportați în UE? De la 09.12.2026 statele UE aplică noile reguli pentru produsele cu defect. Aflați ce asigurare cer importatorii și cum o obțineți.',
      h1: 'Asigurarea răspunderii civile pentru produse la export.',
      crumb: 'Pentru companii', eyebrow: 'Răspundere civilă / Produse și export',
      h1Html: 'Asigurarea răspunderii civile pentru produse <span class="heading-accent">la export.</span>',
      lead: 'Polița plătește despăgubirile cerute de persoanele vătămate de un produs cu defect și costurile de apărare în instanță. ING Broker o plasează pentru producătorii și exportatorii din Moldova.',
      ctaPrimary: 'Solicită o ofertă', ctaSecondary: 'Ce se schimbă în UE',
      micro: 'Limita, teritoriul și condițiile le confirmă în scris asigurătorul, pentru fiecare dosar.',
      strip: [['UE 2024/2853', 'Noile reguli din UE', 'Produse puse pe piață din 09.12.2026'], ['EXPORT', 'Teritoriu și jurisdicție', 'Moldova, UE sau lume'], ['RECALL', 'Retragerea de pe piață', 'Acoperire separată, la cerere']],
      s1Eyebrow: 'Ce se schimbă din 09.12.2026', s1H2: 'Importatorul din UE răspunde<br>și caută cine să plătească.',
      s1P: 'Directiva (UE) 2024/2853 se aplică produselor puse pe piața UE după 09.12.2026. Când producătorul este în afara Uniunii, persoana vătămată îl cheamă în judecată pe importator, iar importatorul își recuperează paguba de la furnizorul din Moldova, prin contract.',
      s1: [
        { code: 'SOFTWARE', icon: svg.chip, title: 'Software-ul devine produs', sub: 'Inclusiv actualizările', p: 'Directiva tratează ca produse software-ul, actualizările și fișierele digitale de fabricație, nu doar bunurile fizice.', list: ['Software încorporat în echipamente.', 'Aplicații și sisteme cu inteligență artificială.', 'Actualizări livrate după vânzare.'] },
        { code: 'IMPORTATOR', icon: svg.globe, title: 'Răspunde cine aduce produsul în UE', sub: 'Când producătorul e în afara Uniunii', p: 'Răspund importatorul și reprezentantul autorizat. Dacă lipsesc, răspunde furnizorul de servicii de depozitare și expediere.', list: ['Importatorul și reprezentantul autorizat.', 'Depozitul care pregătește și expediază comanda.', 'Cine modifică substanțial un produs devine producătorul lui.'] },
        { code: 'DOVEZI', icon: svg.doc, title: 'Defectul se dovedește mai ușor', sub: 'În favoarea persoanei vătămate', p: 'Instanța poate obliga compania să prezinte documente, iar în cazurile tehnice complicate defectul poate fi prezumat.', list: ['Prezentarea documentelor la cererea instanței.', 'Prezumția defectului în cazurile tehnice complexe.', 'Despăgubiri pentru vătămări, bunuri și date pierdute.'] },
      ],
      s1Note: 'Regimul vechi (Directiva 85/374/CEE) rămâne pentru produsele puse pe piață înainte de 09.12.2026. Producătorul răspunde 10 ani de la punerea pe piață (25 de ani pentru vătămările care apar târziu), iar persoana vătămată are 3 ani să ceară despăgubirea.',
      audEyebrow: 'Cine are nevoie', audH2: 'Producătorii care vând<br>prin rețele și importatori din UE.',
      audP: 'Polița apare tot mai des în contractele de furnizare. Acestea sunt activitățile la care importatorii o cer primii.',
      aud: [
        { name: 'Vin, alimente, conserve', desc: 'Rețelele din UE cer poliță și limită minimă în contract' },
        { name: 'Componente auto, cabluri, piese', desc: 'Producătorul final își recuperează pagubele de la furnizor' },
        { name: 'Mobilă și articole pentru casă', desc: 'Vânzare prin platforme online și depozite din UE' },
        { name: 'Echipamente electrice și electronice', desc: 'Risc de incendiu și vătămare corporală' },
        { name: 'Firme IT cu software încorporat', desc: 'Software-ul devine produs în sensul directivei' },
        { name: 'Importatori cu marcă proprie', desc: 'Cine își pune marca pe produs răspunde ca producător' },
      ],
      covEyebrow: 'Ce acoperă', covH2: 'Ce plătește polița<br>și ce rămâne în afara ei.',
      covP: 'Teritoriul (Moldova, UE, lume) și jurisdicția se aleg după piețele în care vindeți.',
      yes: { title: 'Acoperit', sub: 'În limita și condițiile poliței', list: ['Vătămările corporale produse altor persoane.', 'Pagubele materiale la bunurile altora.', 'Cheltuielile de apărare și de judecată.', 'Vânzările din teritoriul ales: Moldova, UE sau alte țări.'], href: '/news/asigurare-raspundere-civila-produs', link: 'Ghid: răspunderea civilă pentru produs' },
      no: { title: 'Neacoperit sau separat', sub: 'De discutat la ofertare', list: ['Produsul defect în sine și înlocuirea lui.', 'Garanția comercială dată clientului.', 'Amenzile și penalitățile.', 'Defectele cunoscute înainte de încheierea poliței.', 'Retragerea unui lot de pe piață (recall), asigurată separat.'], href: '/news/asigurare-rechemare-produs', link: 'Ghid: asigurarea de retragere a produsului' },
      covNote: 'Garanția produsului și asigurarea de răspundere au roluri diferite: garanția repară sau înlocuiește produsul, polița plătește pagubele produse altora.',
      stepsEyebrow: 'Cum lucrăm', stepsH2: 'De la chestionar<br>la clauza din contract.',
      stepsP: 'ING Broker pregătește dosarul, cere ofertele și verifică dacă polița răspunde cerințelor importatorului.',
      steps: [['01 / CHESTIONAR', 'Descrieți produsele și piețele', 'Ne trimiteți produsele, cifra de afaceri pe piețe și cerințele din contractele cu importatorii.'], ['02 / PLASARE', 'Cerem oferte', 'Trimitem dosarul asigurătorilor din Moldova și, pentru limite mari, partenerilor din rețelele RENOMIA și Arthur J. Gallagher & Co.'], ['03 / CONTRACT', 'Verificăm clauzele', 'Comparăm limita, teritoriul și excluderile cu cerințele importatorului, înainte de semnare.']],
      specsTitle: 'Ce trimiteți pentru ofertă',
      specs: [['Cifra de afaceri pe piețe', 'Moldova, UE și alte țări: ultimul an și planul următor.'], ['Produsele', 'Lista produselor și certificatele de conformitate.'], ['Contractele cu importatorii', 'Clauzele de răspundere și limita cerută.'], ['Istoricul', 'Reclamațiile și despăgubirile din ultimii 5 ani.'], ['Trasabilitatea', 'Procedura de urmărire a loturilor.'], ['Livrările vechi', 'Datele livrărilor dinainte de 09.12.2026.']],
      faqTitle: 'Întrebări frecvente', faqIntro: 'Ce întreabă exportatorii înainte de a semna contractul cu importatorul.',
      faq: [
        { question: 'Importatorul cere o poliță cu limita de 1 000 000 EUR. Se poate?', answer: 'Limita se stabilește după produse și piețe și o confirmă în scris asigurătorul. Prin rețelele RENOMIA și Arthur J. Gallagher & Co. căutăm și capacitate în afara Moldovei.' },
        { question: 'Garanția produsului înlocuiește asigurarea?', answer: 'Nu. Garanția repară sau înlocuiește produsul. Polița plătește pagubele produse altora.' },
        { question: 'Retragerea unui lot este inclusă?', answer: 'Nu automat. Se cere separat, cu limită proprie.' },
        { question: 'Polița acoperă și vânzările din Moldova?', answer: 'Da, dacă Moldova intră în teritoriul poliței. Pe piața internă, răspunderea se judecă după Codul civil al Republicii Moldova.' },
        { question: 'Ce se întâmplă cu produsele livrate înainte de 09.12.2026?', answer: 'Rămân sub regulile vechi. Spuneți-ne datele livrărilor, ca să stabilim perioada de acoperire retroactivă.' },
      ],
      trust: 'Verificat de Andrei Moraru, ING Broker. Actualizat la 06.12.2026.',
      sources: [{ label: 'Directiva (UE) 2024/2853, rezumat EUR-Lex', href: eurLex }],
      contactEyebrow: 'Răspunderea civilă pentru produse', contactH2: 'Spuneți-ne ce produceți', contactLine: 'și unde vindeți.',
      contactLead: 'Scrieți produsele, piețele și limita cerută de importator. Revenim cu chestionarul și cu întrebările pentru asigurător.',
      mailSubject: 'Solicitare ofertă - răspunderea civilă pentru produse', mailBtn: 'Trimite solicitarea prin e-mail', callBtn: 'Sună la +373 69 526 003', phoneLabel: 'Telefon', mailLabel: 'E-mail',
      brokingNote: brokingNote.ro,
    },
    ru: {
      title: 'Ответственность производителя при экспорте | ING Broker',
      description: 'Экспортируете в ЕС? С 09.12.2026 страны ЕС применяют новые правила о дефектной продукции. Какое страхование требуют импортеры и как его получить.',
      h1: 'Страхование ответственности производителя при экспорте.',
      crumb: 'Для бизнеса', eyebrow: 'Гражданская ответственность / Продукция и экспорт',
      h1Html: 'Страхование ответственности производителя <span class="heading-accent">при экспорте.</span>',
      lead: 'Полис оплачивает возмещение лицам, пострадавшим от дефектного продукта, и расходы на защиту в суде. ING Broker размещает его для производителей и экспортеров из Молдовы.',
      ctaPrimary: 'Запросить предложение', ctaSecondary: 'Что меняется в ЕС',
      micro: 'Лимит, территорию и условия страховщик подтверждает письменно по каждому досье.',
      strip: [['ЕС 2024/2853', 'Новые правила ЕС', 'Продукция на рынке с 09.12.2026'], ['ЭКСПОРТ', 'Территория и юрисдикция', 'Молдова, ЕС или весь мир'], ['RECALL', 'Отзыв продукции', 'Отдельное покрытие по запросу']],
      s1Eyebrow: 'Что меняется с 09.12.2026', s1H2: 'Импортер в ЕС отвечает<br>и ищет, кто заплатит.',
      s1P: 'Директива (ЕС) 2024/2853 применяется к продукции, выпущенной на рынок ЕС после 09.12.2026. Если производитель находится за пределами Союза, пострадавший предъявляет иск импортеру, а импортер взыскивает убыток с поставщика из Молдовы по договору.',
      s1: [
        { code: 'SOFTWARE', icon: svg.chip, title: 'Программное обеспечение становится продуктом', sub: 'Включая обновления', p: 'Директива считает продуктом программное обеспечение, обновления и цифровые производственные файлы, а не только физические товары.', list: ['Встроенное ПО в оборудовании.', 'Приложения и системы искусственного интеллекта.', 'Обновления после продажи.'] },
        { code: 'ИМПОРТЕР', icon: svg.globe, title: 'Отвечает тот, кто ввозит продукт в ЕС', sub: 'Если производитель вне Союза', p: 'Отвечают импортер и уполномоченный представитель. Если их нет, отвечает поставщик услуг хранения и отправки заказов.', list: ['Импортер и уполномоченный представитель.', 'Склад, который комплектует и отправляет заказ.', 'Кто существенно изменил продукт, становится его производителем.'] },
        { code: 'ДОКАЗАТЕЛЬСТВА', icon: svg.doc, title: 'Дефект доказать проще', sub: 'В пользу пострадавшего', p: 'Суд может обязать компанию раскрыть документы, а в сложных технических делах дефект может предполагаться.', list: ['Раскрытие документов по требованию суда.', 'Презумпция дефекта в сложных технических делах.', 'Возмещение за вред здоровью, имуществу и утрату данных.'] },
      ],
      s1Note: 'Прежний режим (Директива 85/374/ЕЭС) сохраняется для продукции, выпущенной на рынок до 09.12.2026. Производитель отвечает 10 лет с момента выпуска на рынок (25 лет для вреда, который проявляется поздно), а у пострадавшего есть 3 года, чтобы потребовать возмещение.',
      audEyebrow: 'Кому это нужно', audH2: 'Производителям, которые продают<br>через сети и импортеров ЕС.',
      audP: 'Полис все чаще появляется в договорах поставки. Вот направления, где импортеры требуют его в первую очередь.',
      aud: [
        { name: 'Вино, продукты питания, консервы', desc: 'Сети ЕС требуют полис и минимальный лимит в договоре' },
        { name: 'Автокомпоненты, кабели, детали', desc: 'Конечный производитель взыскивает убытки с поставщика' },
        { name: 'Мебель и товары для дома', desc: 'Продажи через онлайн-платформы и склады в ЕС' },
        { name: 'Электрическое и электронное оборудование', desc: 'Риск пожара и вреда здоровью' },
        { name: 'IT-компании со встроенным ПО', desc: 'ПО становится продуктом по смыслу директивы' },
        { name: 'Импортеры под собственной маркой', desc: 'Кто ставит свою марку, отвечает как производитель' },
      ],
      covEyebrow: 'Что покрывается', covH2: 'Что оплачивает полис<br>и что остается за его пределами.',
      covP: 'Территория (Молдова, ЕС, весь мир) и юрисдикция выбираются по рынкам, где вы продаете.',
      yes: { title: 'Покрыто', sub: 'В пределах лимита и условий полиса', list: ['Вред здоровью других лиц.', 'Ущерб имуществу других лиц.', 'Расходы на защиту и судебные издержки.', 'Продажи на выбранной территории: Молдова, ЕС или другие страны.'], href: '/ru/news/asigurare-raspundere-civila-produs', link: 'Статья: ответственность за продукцию' },
      no: { title: 'Не покрыто или отдельно', sub: 'Обсуждается при запросе предложения', list: ['Сам дефектный продукт и его замена.', 'Коммерческая гарантия клиенту.', 'Штрафы и неустойки.', 'Дефекты, известные до заключения полиса.', 'Отзыв партии с рынка (recall), страхуется отдельно.'], href: '/ru/news/asigurare-rechemare-produs', link: 'Статья: страхование отзыва продукции' },
      covNote: 'Гарантия и страхование ответственности решают разные задачи: гарантия ремонтирует или заменяет продукт, полис оплачивает ущерб, причиненный другим.',
      stepsEyebrow: 'Как мы работаем', stepsH2: 'От опросника<br>до оговорки в договоре.',
      stepsP: 'ING Broker готовит досье, запрашивает предложения и проверяет, отвечает ли полис требованиям импортера.',
      steps: [['01 / ОПРОСНИК', 'Опишите продукцию и рынки', 'Вы присылаете продукцию, оборот по рынкам и требования договоров с импортерами.'], ['02 / РАЗМЕЩЕНИЕ', 'Запрашиваем предложения', 'Отправляем досье страховщикам Молдовы, а при крупных лимитах партнерам из сетей RENOMIA и Arthur J. Gallagher & Co.'], ['03 / ДОГОВОР', 'Проверяем оговорки', 'Сравниваем лимит, территорию и исключения с требованиями импортера до подписания.']],
      specsTitle: 'Что прислать для предложения',
      specs: [['Оборот по рынкам', 'Молдова, ЕС и другие страны: прошлый год и план.'], ['Продукция', 'Перечень продукции и сертификаты соответствия.'], ['Договоры с импортерами', 'Оговорки об ответственности и требуемый лимит.'], ['История', 'Претензии и выплаты за последние 5 лет.'], ['Прослеживаемость', 'Порядок отслеживания партий.'], ['Прежние поставки', 'Даты поставок до 09.12.2026.']],
      faqTitle: 'Частые вопросы', faqIntro: 'Что спрашивают экспортеры перед подписанием договора с импортером.',
      faq: [
        { question: 'Импортер требует полис с лимитом 1 000 000 EUR. Это возможно?', answer: 'Лимит определяется по продукции и рынкам, и его письменно подтверждает страховщик. Через сети RENOMIA и Arthur J. Gallagher & Co. мы ищем емкость и за пределами Молдовы.' },
        { question: 'Гарантия на продукт заменяет страхование?', answer: 'Нет. Гарантия ремонтирует или заменяет продукт. Полис оплачивает ущерб, причиненный другим.' },
        { question: 'Отзыв партии включен?', answer: 'Не автоматически. Он запрашивается отдельно, со своим лимитом.' },
        { question: 'Полис покрывает продажи в Молдове?', answer: 'Да, если Молдова входит в территорию полиса. На внутреннем рынке ответственность рассматривается по Гражданскому кодексу Республики Молдова.' },
        { question: 'Что с продукцией, поставленной до 09.12.2026?', answer: 'Она остается под прежними правилами. Сообщите нам даты поставок, чтобы определить ретроактивный период покрытия.' },
      ],
      trust: 'Проверено: Андрей Морару, ING Broker. Обновлено 06.12.2026.',
      sources: [{ label: 'Директива (ЕС) 2024/2853, резюме EUR-Lex', href: eurLex }],
      contactEyebrow: 'Ответственность производителя', contactH2: 'Расскажите, что вы производите', contactLine: 'и где продаете.',
      contactLead: 'Напишите продукцию, рынки и лимит, который требует импортер. Мы вернемся с опросником и вопросами для страховщика.',
      mailSubject: 'Запрос предложения - ответственность производителя', mailBtn: 'Отправить запрос по e-mail', callBtn: 'Позвонить: +373 69 526 003', phoneLabel: 'Телефон', mailLabel: 'E-mail',
      brokingNote: brokingNote.ru,
    },
    en: {
      title: 'Product liability for exporters | ING Broker',
      description: 'Exporting to the EU? From 09.12.2026 EU states apply new rules on defective products. See what insurance importers ask for and how to get it.',
      h1: 'Product liability insurance for exporters.',
      crumb: 'For business', eyebrow: 'Liability / Products and export',
      h1Html: 'Product liability insurance <span class="heading-accent">for exporters.</span>',
      lead: 'The policy pays compensation claimed by people harmed by a defective product and the cost of defence in court. ING Broker places it for manufacturers and exporters from Moldova.',
      ctaPrimary: 'Request a quote', ctaSecondary: 'What changes in the EU',
      micro: 'The insurer confirms the limit, territory and terms in writing for each file.',
      strip: [['EU 2024/2853', 'New EU rules', 'Products placed on the market from 09.12.2026'], ['EXPORT', 'Territory and jurisdiction', 'Moldova, EU or worldwide'], ['RECALL', 'Product recall', 'Separate cover on request']],
      s1Eyebrow: 'What changes from 09.12.2026', s1H2: 'The EU importer is liable<br>and looks for someone to pay.',
      s1P: 'Directive (EU) 2024/2853 applies to products placed on the EU market after 09.12.2026. When the manufacturer is outside the Union, the injured person sues the importer, and the importer recovers the loss from the Moldovan supplier under the contract.',
      s1: [
        { code: 'SOFTWARE', icon: svg.chip, title: 'Software becomes a product', sub: 'Updates included', p: 'The directive treats software, updates and digital manufacturing files as products, not only physical goods.', list: ['Software embedded in equipment.', 'Applications and AI systems.', 'Updates delivered after sale.'] },
        { code: 'IMPORTER', icon: svg.globe, title: 'Whoever brings the product into the EU is liable', sub: 'When the manufacturer is outside the Union', p: 'The importer and the authorised representative are liable. Where there are none, the fulfilment service provider is.', list: ['The importer and the authorised representative.', 'The warehouse that packs and ships the order.', 'Whoever substantially modifies a product becomes its manufacturer.'] },
        { code: 'EVIDENCE', icon: svg.doc, title: 'The defect is easier to prove', sub: 'In favour of the injured person', p: 'A court can order the company to disclose documents, and in complex technical cases the defect can be presumed.', list: ['Disclosure of documents on court order.', 'Presumption of defect in complex technical cases.', 'Compensation for injury, property and lost data.'] },
      ],
      s1Note: 'The old regime (Directive 85/374/EEC) still applies to products placed on the market before 09.12.2026. The manufacturer is liable for 10 years from placing on the market (25 years for injuries that appear late), and the injured person has 3 years to claim.',
      audEyebrow: 'Who needs it', audH2: 'Manufacturers selling through<br>EU retailers and importers.',
      audP: 'The policy appears more and more often in supply contracts. These are the sectors where importers ask for it first.',
      aud: [
        { name: 'Wine, food, preserves', desc: 'EU retail chains require a policy and a minimum limit' },
        { name: 'Auto parts, cables, components', desc: 'The final manufacturer recovers losses from the supplier' },
        { name: 'Furniture and household goods', desc: 'Sales through online platforms and EU warehouses' },
        { name: 'Electrical and electronic equipment', desc: 'Risk of fire and bodily injury' },
        { name: 'IT companies with embedded software', desc: 'Software becomes a product under the directive' },
        { name: 'Importers selling under their own brand', desc: 'Whoever puts their brand on a product is liable as manufacturer' },
      ],
      covEyebrow: 'What it covers', covH2: 'What the policy pays<br>and what stays outside it.',
      covP: 'The territory (Moldova, EU, worldwide) and jurisdiction follow the markets where you sell.',
      yes: { title: 'Covered', sub: 'Within the policy limit and terms', list: ['Bodily injury to other people.', 'Damage to other people\'s property.', 'Defence and legal costs.', 'Sales within the chosen territory: Moldova, EU or other countries.'], href: '/en/news/asigurare-raspundere-civila-produs', link: 'Guide: product liability' },
      no: { title: 'Not covered or separate', sub: 'To discuss when quoting', list: ['The defective product itself and its replacement.', 'The commercial warranty given to the customer.', 'Fines and penalties.', 'Defects known before the policy starts.', 'Recall of a batch from the market, insured separately.'], href: '/en/news/asigurare-rechemare-produs', link: 'Guide: product recall insurance' },
      covNote: 'A product warranty and liability insurance do different jobs: the warranty repairs or replaces the product, the policy pays for harm done to others.',
      stepsEyebrow: 'How we work', stepsH2: 'From the questionnaire<br>to the contract clause.',
      stepsP: 'ING Broker prepares the file, requests quotes and checks that the policy meets the importer\'s requirements.',
      steps: [['01 / QUESTIONNAIRE', 'Describe products and markets', 'You send the products, turnover by market and the requirements in your importer contracts.'], ['02 / PLACEMENT', 'We request quotes', 'We send the file to insurers in Moldova and, for high limits, to partners in the RENOMIA and Arthur J. Gallagher & Co. networks.'], ['03 / CONTRACT', 'We check the clauses', 'We compare the limit, territory and exclusions with the importer\'s requirements before signing.']],
      specsTitle: 'What to send for a quote',
      specs: [['Turnover by market', 'Moldova, EU and other countries: last year and the plan.'], ['Products', 'Product list and certificates of conformity.'], ['Importer contracts', 'Liability clauses and the limit required.'], ['History', 'Complaints and claims paid in the last 5 years.'], ['Traceability', 'How batches are traced.'], ['Earlier deliveries', 'Delivery dates before 09.12.2026.']],
      faqTitle: 'Frequently asked questions', faqIntro: 'What exporters ask before signing with an importer.',
      faq: [
        { question: 'The importer asks for a policy with a EUR 1,000,000 limit. Is that possible?', answer: 'The limit is set by product and market, and the insurer confirms it in writing. Through the RENOMIA and Arthur J. Gallagher & Co. networks we also look for capacity outside Moldova.' },
        { question: 'Does a product warranty replace insurance?', answer: 'No. The warranty repairs or replaces the product. The policy pays for harm done to others.' },
        { question: 'Is a batch recall included?', answer: 'Not automatically. It is requested separately, with its own limit.' },
        { question: 'Does the policy cover sales in Moldova?', answer: 'Yes, if Moldova is within the policy territory. On the domestic market, liability is decided under the Civil Code of the Republic of Moldova.' },
        { question: 'What about products delivered before 09.12.2026?', answer: 'They stay under the old rules. Tell us the delivery dates so we can set the retroactive period of cover.' },
      ],
      trust: 'Reviewed by Andrei Moraru, ING Broker. Updated on 06.12.2026.',
      sources: [{ label: 'Directive (EU) 2024/2853, EUR-Lex summary', href: eurLex }],
      contactEyebrow: 'Product liability', contactH2: 'Tell us what you make', contactLine: 'and where you sell it.',
      contactLead: 'Send the products, markets and the limit the importer requires. We will come back with the questionnaire and the questions for the insurer.',
      mailSubject: 'Quote request - product liability', mailBtn: 'Send the request by e-mail', callBtn: 'Call +373 69 526 003', phoneLabel: 'Phone', mailLabel: 'E-mail',
      brokingNote: brokingNote.en,
    },
  },
};

const smePackage: Page = {
  anchor: 'ce-include',
  image: '/images/business-20261206/pachet-imm.webp',
  copy: {
    ro: {
      title: 'Asigurarea firmelor mici și mijlocii (IMM) | ING Broker',
      description: 'Bunurile firmei, răspunderea față de clienți și accidentele angajaților, ofertate împreună pentru firmele mici și mijlocii cu sediu, depozit sau producție.',
      h1: 'Asigurarea firmelor mici și mijlocii: bunuri, răspundere, angajați.',
      crumb: 'Pentru companii', eyebrow: 'Firme mici și mijlocii / Sediu, depozit, producție',
      h1Html: 'Asigurarea firmelor mici și mijlocii: <span class="heading-accent">bunuri, răspundere, angajați.</span>',
      lead: 'Trei asigurări de care are nevoie aproape orice firmă mică: bunurile, răspunderea față de clienți și vecini, accidentele angajaților. ING Broker cere oferte de la mai mulți asigurători și le compară pentru dumneavoastră.',
      ctaPrimary: 'Cere oferta pentru firmă', ctaSecondary: 'Ce include pachetul',
      micro: 'Prima, limitele și franșizele le stabilește asigurătorul, după datele firmei.',
      strip: [['BUNURI', 'Clădire, echipamente, stocuri', 'Incendiu, inundație, furt'], ['RC', 'Răspundere civilă generală', 'Clienți, vizitatori, vecini'], ['ANGAJAȚI', 'Accidente ale angajaților', 'Deces, invaliditate, incapacitate']],
      s1Eyebrow: 'Ce include', s1H2: 'Trei asigurări pentru<br>riscurile de zi cu zi ale firmei.',
      s1P: 'Fiecare parte se poate încheia și separat. Cerute împreună, ofertele se compară mai ușor și nu rămân goluri între polițe.',
      s1: [
        { code: 'BUNURI', icon: svg.building, title: 'Bunurile firmei', sub: 'Sediu, depozit, atelier', p: 'Acoperă clădirea sau amenajările din spațiul închiriat, echipamentele și stocurile.', list: ['Incendiu, explozie, trăsnet.', 'Inundație, avarii la țevi, furtună.', 'Furt prin efracție și vandalism.', 'La cerere: pierderea de profit după un incendiu.'], href: '/property-assets', link: 'Asigurarea bunurilor' },
        { code: 'RĂSPUNDERE', icon: svg.people, title: 'Răspunderea față de alții', sub: 'Clienți, vizitatori, vecini', p: 'Plătește pagubele produse altor persoane din activitatea firmei și costurile de apărare.', list: ['Un client care alunecă în magazin.', 'Apa scursă în spațiul vecinului.', 'Pagube produse la sediul clientului.', 'La cerere: răspunderea pentru produse.'], href: '/business/liability', link: 'Răspunderea civilă generală' },
        { code: 'ANGAJAȚI', icon: svg.helmet, title: 'Accidentele angajaților', sub: 'Asigurare de accidente pentru echipă', p: 'Plătește sumele asigurate în caz de vătămare, invaliditate sau deces din accident.', list: ['Accidente la locul de muncă.', 'Opțional, și în afara programului.', 'Pe listă nominală sau după numărul de angajați.'], href: '/news/asigurare-accidente-angajati', link: 'Asigurarea de accidente' },
      ],
      s1Note: 'Asigurarea de accidente pentru angajați este voluntară. Ea nu înlocuiește obligațiile angajatorului prevăzute de legislația muncii și a asigurărilor sociale a Republicii Moldova.',
      audEyebrow: 'Pentru cine', audH2: 'Firme mici cu spațiu<br>propriu sau închiriat.',
      audP: 'Pachetul se potrivește firmelor care au bunuri de protejat și primesc oameni la sediu.',
      aud: [
        { name: 'Magazine și showroom-uri', desc: 'Stocuri, vitrine, clienți în spațiu' },
        { name: 'Cafenele și restaurante', desc: 'Bucătărie, echipamente, vizitatori' },
        { name: 'Ateliere și mici producători', desc: 'Utilaje, materie primă, produse finite' },
        { name: 'Depozite și distribuitori', desc: 'Stocuri mari într-un singur loc' },
        { name: 'Birouri și firme de servicii', desc: 'Tehnică, mobilier, vizite ale clienților' },
        { name: 'Clinici și saloane', desc: 'Aparatură, clienți, personal' },
        { name: 'Firme IT', desc: 'Plus răspunderea profesională, separat', href: '/servicii/asigurare-raspundere-profesionala' },
        { name: 'Exportatori', desc: 'Plus răspunderea civilă pentru produse', href: '/business/raspundere-produs' },
      ],
      covEyebrow: 'De verificat', covH2: 'Ce intră în pachet<br>și ce se cere separat.',
      covP: 'Lista e orientativă. Condițiile exacte le confirmă asigurătorul în ofertă.',
      yes: { title: 'Intră de obicei', sub: 'În limitele din poliță', list: ['Pagubele la bunuri din riscurile numite în poliță.', 'Pagubele produse altor persoane din activitatea firmei.', 'Sumele pentru accidentele angajaților asigurați.', 'Cheltuielile de apărare în litigiile acoperite.'] },
      no: { title: 'Separat sau exclus', sub: 'Se discută la ofertare', list: ['Uzura și defectele obișnuite ale echipamentelor.', 'Pierderea de profit, dacă nu e cerută.', 'Răspunderea profesională pentru sfaturi și proiecte.', 'Incidentele cyber și pierderea datelor.', 'Mărfurile în transport (cargo).'] },
      covNote: 'Dacă spațiul e închiriat, clădirea o asigură de obicei proprietarul. Verificați în contractul de chirie cine răspunde pentru ce.',
      stepsEyebrow: 'Cum lucrăm', stepsH2: 'De la datele firmei<br>la polițele semnate.',
      stepsP: 'Un singur interlocutor pentru toate cele trei asigurări, de la ofertă până la daună.',
      steps: [['01 / DATE', 'Ne spuneți ce are firma', 'Activitatea, adresa, valoarea bunurilor și numărul de angajați.'], ['02 / OFERTE', 'Cerem și comparăm', 'Cerem oferte de la mai mulți asigurători și vă arătăm diferențele de acoperire, franșiză și primă.'], ['03 / POLIȚE', 'Emitem și urmărim', 'Urmărim emiterea polițelor, plățile și reînnoirea și vă ajutăm cu dosarul de daună.']],
      specsTitle: 'Ce trebuie pentru ofertă',
      specs: [['Activitatea', 'Ce face firma și unde lucrează.'], ['Spațiul', 'Proprietate sau chirie, suprafața, anul construcției.'], ['Valoarea bunurilor', 'Clădire sau amenajări, echipamente, stocuri.'], ['Protecția', 'Alarmă, pază, stingătoare, gratii.'], ['Angajații', 'Numărul și tipul de muncă.'], ['Daunele', 'Pagubele din ultimii 5 ani, dacă există.']],
      faqTitle: 'Întrebări frecvente', faqIntro: 'Ce întreabă proprietarii de firme mici înainte de ofertă.',
      faq: [
        { question: 'Pot încheia doar o parte din pachet?', answer: 'Da. Fiecare asigurare se poate încheia separat. Pachetul ajută la compararea ofertelor și la urmărirea reînnoirilor.' },
        { question: 'Cât costă asigurarea pentru o firmă mică?', answer: 'Prima depinde de activitate, de valoarea bunurilor, de protecția spațiului și de numărul de angajați. O stabilește asigurătorul după chestionar; nu publicăm prețuri estimative.' },
        { question: 'Spațiul este închiriat. Ce asigur?', answer: 'Echipamentele, stocurile și amenajările făcute de firmă, plus răspunderea față de proprietar și vecini, dacă asigurătorul o acceptă. Clădirea o asigură de obicei proprietarul.' },
        { question: 'Banca cere asigurarea bunurilor gajate. Intră în pachet?', answer: 'Da. Bunurile gajate pot intra în polița de bunuri, cu banca menționată ca beneficiar, dacă așa cere contractul de credit.' },
        { question: 'Cine plătește dauna: brokerul sau asigurătorul?', answer: 'Asigurătorul plătește dauna, potrivit poliței. ING Broker vă ajută să pregătiți dosarul și urmărește soluționarea lui.' },
      ],
      trust: 'Verificat de Andrei Moraru, ING Broker. Actualizat la 06.12.2026.',
      contactEyebrow: 'Firme mici și mijlocii', contactH2: 'Spuneți-ne ce are firma', contactLine: 'și comparăm ofertele.',
      contactLead: 'Scrieți activitatea, adresa și ce vreți să asigurați. Revenim cu un chestionar scurt și cu întrebările pentru asigurători.',
      mailSubject: 'Solicitare ofertă - firmă mică sau mijlocie', mailBtn: 'Trimite solicitarea prin e-mail', callBtn: 'Sună la +373 69 526 003', phoneLabel: 'Telefon', mailLabel: 'E-mail',
      brokingNote: brokingNote.ro,
    },
    ru: {
      title: 'Страхование малого и среднего бизнеса | ING Broker',
      description: 'Имущество фирмы, ответственность перед клиентами и несчастные случаи с сотрудниками в одном предложении для малого и среднего бизнеса с офисом, складом или производством.',
      h1: 'Страхование малого и среднего бизнеса: имущество, ответственность, сотрудники.',
      crumb: 'Для бизнеса', eyebrow: 'Малый и средний бизнес / Офис, склад, производство',
      h1Html: 'Страхование малого и среднего бизнеса: <span class="heading-accent">имущество, ответственность, сотрудники.</span>',
      lead: 'Три вида страхования, которые нужны почти любой небольшой фирме: имущество, ответственность перед клиентами и соседями, несчастные случаи с сотрудниками. ING Broker запрашивает предложения у нескольких страховщиков и сравнивает их.',
      ctaPrimary: 'Запросить предложение', ctaSecondary: 'Что входит в пакет',
      micro: 'Премию, лимиты и франшизы определяет страховщик по данным фирмы.',
      strip: [['ИМУЩЕСТВО', 'Здание, оборудование, запасы', 'Пожар, затопление, кража'], ['ГО', 'Общая гражданская ответственность', 'Клиенты, посетители, соседи'], ['СОТРУДНИКИ', 'Несчастные случаи', 'Смерть, инвалидность, нетрудоспособность']],
      s1Eyebrow: 'Что входит', s1H2: 'Три вида страхования<br>для повседневных рисков фирмы.',
      s1P: 'Каждую часть можно оформить отдельно. Если запрашивать вместе, предложения проще сравнить и между полисами не остается пробелов.',
      s1: [
        { code: 'ИМУЩЕСТВО', icon: svg.building, title: 'Имущество фирмы', sub: 'Офис, склад, мастерская', p: 'Покрывает здание или отделку арендованного помещения, оборудование и запасы.', list: ['Пожар, взрыв, удар молнии.', 'Затопление, аварии труб, буря.', 'Кража со взломом и вандализм.', 'По запросу: потеря прибыли после пожара.'] },
        { code: 'ОТВЕТСТВЕННОСТЬ', icon: svg.people, title: 'Ответственность перед другими', sub: 'Клиенты, посетители, соседи', p: 'Оплачивает ущерб, причиненный другим лицам деятельностью фирмы, и расходы на защиту.', list: ['Клиент поскользнулся в магазине.', 'Вода протекла к соседу.', 'Ущерб в помещении клиента.', 'По запросу: ответственность за продукцию.'], href: '/ru/business/liability', link: 'Общая гражданская ответственность' },
        { code: 'СОТРУДНИКИ', icon: svg.helmet, title: 'Несчастные случаи с сотрудниками', sub: 'Страхование от несчастных случаев для команды', p: 'Выплачивает страховые суммы при травме, инвалидности или смерти от несчастного случая.', list: ['Несчастные случаи на работе.', 'По желанию, и вне рабочего времени.', 'По поименному списку или по числу сотрудников.'], href: '/ru/news/asigurare-accidente-angajati', link: 'Страхование от несчастных случаев' },
      ],
      s1Note: 'Страхование сотрудников от несчастных случаев добровольное. Оно не заменяет обязанности работодателя по трудовому законодательству и законодательству о социальном страховании Республики Молдова.',
      audEyebrow: 'Для кого', audH2: 'Небольшие фирмы в собственном<br>или арендованном помещении.',
      audP: 'Пакет подходит фирмам, у которых есть имущество, которое нужно защитить, и которые принимают людей у себя.',
      aud: [
        { name: 'Магазины и шоурумы', desc: 'Запасы, витрины, клиенты в помещении' },
        { name: 'Кафе и рестораны', desc: 'Кухня, оборудование, посетители' },
        { name: 'Мастерские и малые производители', desc: 'Станки, сырье, готовая продукция' },
        { name: 'Склады и дистрибьюторы', desc: 'Крупные запасы в одном месте' },
        { name: 'Офисы и сервисные компании', desc: 'Техника, мебель, визиты клиентов' },
        { name: 'Клиники и салоны', desc: 'Аппаратура, клиенты, персонал' },
        { name: 'IT-компании', desc: 'Плюс профессиональная ответственность, отдельно', href: '/ru/servicii/asigurare-raspundere-profesionala' },
        { name: 'Экспортеры', desc: 'Плюс ответственность производителя', href: '/ru/business/raspundere-produs' },
      ],
      covEyebrow: 'Что проверить', covH2: 'Что входит в пакет<br>и что запрашивается отдельно.',
      covP: 'Список ориентировочный. Точные условия страховщик подтверждает в предложении.',
      yes: { title: 'Обычно входит', sub: 'В пределах лимитов полиса', list: ['Ущерб имуществу от рисков, названных в полисе.', 'Ущерб другим лицам от деятельности фирмы.', 'Выплаты при несчастных случаях с застрахованными сотрудниками.', 'Расходы на защиту по покрытым спорам.'] },
      no: { title: 'Отдельно или исключено', sub: 'Обсуждается при запросе предложения', list: ['Износ и обычные дефекты оборудования.', 'Потеря прибыли, если не запрошена.', 'Профессиональная ответственность за советы и проекты.', 'Киберинциденты и потеря данных.', 'Грузы в пути (cargo).'] },
      covNote: 'Если помещение арендовано, здание обычно страхует собственник. Проверьте в договоре аренды, кто за что отвечает.',
      stepsEyebrow: 'Как мы работаем', stepsH2: 'От данных фирмы<br>до подписанных полисов.',
      stepsP: 'Один контакт по всем трем видам страхования, от предложения до убытка.',
      steps: [['01 / ДАННЫЕ', 'Вы рассказываете о фирме', 'Деятельность, адрес, стоимость имущества и число сотрудников.'], ['02 / ПРЕДЛОЖЕНИЯ', 'Запрашиваем и сравниваем', 'Запрашиваем предложения у нескольких страховщиков и показываем разницу в покрытии, франшизе и премии.'], ['03 / ПОЛИСЫ', 'Оформляем и сопровождаем', 'Сопровождаем выдачу полисов, платежи и продление и помогаем с документами по убытку.']],
      specsTitle: 'Что нужно для предложения',
      specs: [['Деятельность', 'Чем занимается фирма и где работает.'], ['Помещение', 'Собственность или аренда, площадь, год постройки.'], ['Стоимость имущества', 'Здание или отделка, оборудование, запасы.'], ['Защита', 'Сигнализация, охрана, огнетушители, решетки.'], ['Сотрудники', 'Число и вид работы.'], ['Убытки', 'Ущерб за последние 5 лет, если был.']],
      faqTitle: 'Частые вопросы', faqIntro: 'Что спрашивают владельцы небольших фирм перед запросом предложения.',
      faq: [
        { question: 'Можно оформить только часть пакета?', answer: 'Да. Каждое страхование оформляется отдельно. Пакет помогает сравнивать предложения и следить за продлением.' },
        { question: 'Сколько стоит страхование небольшой фирмы?', answer: 'Премия зависит от деятельности, стоимости имущества, защиты помещения и числа сотрудников. Ее определяет страховщик по опроснику; ориентировочные цены мы не публикуем.' },
        { question: 'Помещение арендовано. Что страховать?', answer: 'Оборудование, запасы и отделку, сделанную фирмой, а также ответственность перед собственником и соседями, если страховщик ее принимает. Здание обычно страхует собственник.' },
        { question: 'Банк требует страхование залогового имущества. Оно войдет в пакет?', answer: 'Да. Залоговое имущество может войти в полис имущества, с банком в качестве выгодоприобретателя, если этого требует кредитный договор.' },
        { question: 'Кто платит по убытку: брокер или страховщик?', answer: 'Убыток оплачивает страховщик согласно полису. ING Broker помогает подготовить документы и следит за урегулированием.' },
      ],
      trust: 'Проверено: Андрей Морару, ING Broker. Обновлено 06.12.2026.',
      contactEyebrow: 'Малый и средний бизнес', contactH2: 'Расскажите о фирме,', contactLine: 'и мы сравним предложения.',
      contactLead: 'Напишите деятельность, адрес и что хотите застраховать. Мы вернемся с коротким опросником и вопросами для страховщиков.',
      mailSubject: 'Запрос предложения - малый и средний бизнес', mailBtn: 'Отправить запрос по e-mail', callBtn: 'Позвонить: +373 69 526 003', phoneLabel: 'Телефон', mailLabel: 'E-mail',
      brokingNote: brokingNote.ru,
    },
    en: {
      title: 'Small and medium business insurance | ING Broker',
      description: 'Company property, liability to customers and employee accidents, quoted together for small and medium businesses with an office, warehouse or production site.',
      h1: 'Small and medium business insurance: property, liability, employees.',
      crumb: 'For business', eyebrow: 'Small and medium businesses / Office, warehouse, production',
      h1Html: 'Small and medium business insurance: <span class="heading-accent">property, liability, employees.</span>',
      lead: 'Three covers almost every small company needs: property, liability to customers and neighbours, and employee accidents. ING Broker requests quotes from several insurers and compares them for you.',
      ctaPrimary: 'Request a company quote', ctaSecondary: 'What the package includes',
      micro: 'The insurer sets the premium, limits and deductibles from the company data.',
      strip: [['PROPERTY', 'Building, equipment, stock', 'Fire, flood, theft'], ['LIABILITY', 'General liability', 'Customers, visitors, neighbours'], ['EMPLOYEES', 'Employee accidents', 'Death, disability, incapacity']],
      s1Eyebrow: 'What it includes', s1H2: 'Three covers for<br>the everyday risks of a company.',
      s1P: 'Each part can also be taken out on its own. Requested together, the quotes are easier to compare and leave no gaps between policies.',
      s1: [
        { code: 'PROPERTY', icon: svg.building, title: 'Company property', sub: 'Office, warehouse, workshop', p: 'Covers the building or the fit-out of rented premises, equipment and stock.', list: ['Fire, explosion, lightning.', 'Flood, burst pipes, storm.', 'Burglary and vandalism.', 'On request: loss of profit after a fire.'] },
        { code: 'LIABILITY', icon: svg.people, title: 'Liability to others', sub: 'Customers, visitors, neighbours', p: 'Pays for damage the company\'s activity causes to other people, plus defence costs.', list: ['A customer slips in the shop.', 'Water leaks into the neighbour\'s premises.', 'Damage caused at a customer\'s site.', 'On request: product liability.'], href: '/en/business/liability', link: 'General liability' },
        { code: 'EMPLOYEES', icon: svg.helmet, title: 'Employee accidents', sub: 'Accident cover for the team', p: 'Pays the sums insured for injury, disability or death caused by an accident.', list: ['Accidents at work.', 'Optionally, outside working hours too.', 'By named list or by headcount.'], href: '/en/news/asigurare-accidente-angajati', link: 'Accident insurance' },
      ],
      s1Note: 'Accident insurance for employees is voluntary. It does not replace the employer\'s obligations under the labour and social insurance laws of the Republic of Moldova.',
      audEyebrow: 'Who it is for', audH2: 'Small companies in owned<br>or rented premises.',
      audP: 'The package suits companies that have property to protect and receive people on site.',
      aud: [
        { name: 'Shops and showrooms', desc: 'Stock, display windows, customers on site' },
        { name: 'Cafés and restaurants', desc: 'Kitchen, equipment, visitors' },
        { name: 'Workshops and small manufacturers', desc: 'Machinery, raw materials, finished goods' },
        { name: 'Warehouses and distributors', desc: 'Large stock in one place' },
        { name: 'Offices and service firms', desc: 'IT equipment, furniture, client visits' },
        { name: 'Clinics and salons', desc: 'Equipment, clients, staff' },
        { name: 'IT companies', desc: 'Plus professional indemnity, separately', href: '/en/servicii/asigurare-raspundere-profesionala' },
        { name: 'Exporters', desc: 'Plus product liability', href: '/en/business/raspundere-produs' },
      ],
      covEyebrow: 'What to check', covH2: 'What the package includes<br>and what is requested separately.',
      covP: 'The list is indicative. The insurer confirms the exact terms in the quote.',
      yes: { title: 'Usually included', sub: 'Within the policy limits', list: ['Damage to property from the perils named in the policy.', 'Damage the company\'s activity causes to others.', 'Benefits for accidents to insured employees.', 'Defence costs in covered disputes.'] },
      no: { title: 'Separate or excluded', sub: 'To discuss when quoting', list: ['Wear and ordinary defects of equipment.', 'Loss of profit, unless requested.', 'Professional liability for advice and designs.', 'Cyber incidents and data loss.', 'Goods in transit (cargo).'] },
      covNote: 'If the premises are rented, the owner usually insures the building. Check the lease to see who is responsible for what.',
      stepsEyebrow: 'How we work', stepsH2: 'From company data<br>to signed policies.',
      stepsP: 'One contact for all three covers, from the quote to the claim.',
      steps: [['01 / DATA', 'You tell us about the company', 'Activity, address, value of property and number of employees.'], ['02 / QUOTES', 'We request and compare', 'We request quotes from several insurers and show you the differences in cover, deductible and premium.'], ['03 / POLICIES', 'We issue and follow up', 'We follow the policy issue, payments and renewal, and help you with the claim file.']],
      specsTitle: 'What a quote needs',
      specs: [['Activity', 'What the company does and where.'], ['Premises', 'Owned or rented, floor area, year built.'], ['Value of property', 'Building or fit-out, equipment, stock.'], ['Protection', 'Alarm, guarding, extinguishers, bars.'], ['Employees', 'Headcount and type of work.'], ['Claims', 'Losses in the last 5 years, if any.']],
      faqTitle: 'Frequently asked questions', faqIntro: 'What small business owners ask before requesting a quote.',
      faq: [
        { question: 'Can I take out only part of the package?', answer: 'Yes. Each cover can be taken out separately. The package makes quotes easier to compare and renewals easier to follow.' },
        { question: 'How much does insurance cost for a small company?', answer: 'The premium depends on the activity, the value of property, the protection of the premises and the number of employees. The insurer sets it from the questionnaire; we do not publish indicative prices.' },
        { question: 'The premises are rented. What do I insure?', answer: 'The equipment, stock and fit-out paid for by the company, plus liability to the owner and neighbours if the insurer accepts it. The owner usually insures the building.' },
        { question: 'The bank requires insurance of pledged assets. Can it go in the package?', answer: 'Yes. Pledged assets can be included in the property policy, with the bank named as beneficiary, if the loan agreement requires it.' },
        { question: 'Who pays the claim: the broker or the insurer?', answer: 'The insurer pays the claim under the policy. ING Broker helps you prepare the file and follows its settlement.' },
      ],
      trust: 'Reviewed by Andrei Moraru, ING Broker. Updated on 06.12.2026.',
      contactEyebrow: 'Small and medium businesses', contactH2: 'Tell us about the company', contactLine: 'and we will compare the quotes.',
      contactLead: 'Send the activity, address and what you want to insure. We will come back with a short questionnaire and the questions for the insurers.',
      mailSubject: 'Quote request - small or medium business', mailBtn: 'Send the request by e-mail', callBtn: 'Call +373 69 526 003', phoneLabel: 'Phone', mailLabel: 'E-mail',
      brokingNote: brokingNote.en,
    },
  },
};

const link = (href: string | undefined, text: string) => href ? `<a href="${href}">${esc(text)}</a>` : esc(text);
const more = (href: string | undefined, text: string | undefined) => href && text ? `<p class="lm-more"><a class="btn secondary" href="${href}">${esc(text)}</a></p>` : '';

function render(page: Page, l: Lang): string {
  const c = page.copy[l];
  const module = (m: Module) =>
    `<article class="module"><span class="num">${esc(m.code)}</span><div class="tile">${m.icon}</div><h3>${esc(m.title)}</h3><p class="sub">${esc(m.sub)}</p><p>${esc(m.p)}</p><ul class="checklist">${m.list.map(i => `<li>${esc(i)}</li>`).join('')}</ul>${more(m.href, m.link)}</article>`;
  const box = (b: Box, kind: 'yes' | 'no') =>
    `<article class="module bl-${kind}"><h3>${esc(b.title)}</h3><p class="sub">${esc(b.sub)}</p><ul class="checklist">${b.list.map(i => `<li>${esc(i)}</li>`).join('')}</ul>${more(b.href, b.link)}</article>`;
  const sources = c.sources?.length ? ` ${c.sources.map(s => `<a href="${s.href}" rel="noopener" target="_blank">${esc(s.label)}</a>`).join(', ')}.` : '';
  return `
  <div class="hero" style="background-image:url('${page.image}')"><div class="wrap"><nav class="eyebrow lm-crumb" aria-label="${esc(parent[l].aria)}"><a href="${parent[l].href}">${esc(c.crumb)}</a><span aria-hidden="true">/</span><span>${esc(c.eyebrow)}</span></nav><h1>${c.h1Html}</h1><p class="lead">${esc(c.lead)}</p><div class="actions"><a class="btn" href="#contact">${esc(c.ctaPrimary)}</a><a class="btn secondary" href="#${page.anchor}">${esc(c.ctaSecondary)}</a></div><p class="micro">${esc(c.micro)}</p></div></div>
  <div class="product-strip"><div class="wrap strip">${c.strip.map(([tag, name, small]) => `<div><span class="tag">${esc(tag)}</span><div><strong>${esc(name)}</strong><small>${esc(small)}</small></div></div>`).join('')}</div></div>
  <section id="${page.anchor}"><div class="wrap"><div class="section-head"><div><div class="eyebrow">${esc(c.s1Eyebrow)}</div><h2>${c.s1H2}</h2></div><p>${esc(c.s1P)}</p></div><div class="cards bl-cards">${c.s1.map(module).join('')}</div><div class="note">${esc(c.s1Note)}</div></div></section>
  <section class="audience" id="pentru-cine"><div class="wrap"><div class="section-head"><div><div class="eyebrow">${esc(c.audEyebrow)}</div><h2>${c.audH2}</h2></div><p>${esc(c.audP)}</p></div><ul class="aud-list lm-list">${c.aud.map(i => `<li>${link(i.href, i.name)}<span>${esc(i.desc)}</span></li>`).join('')}</ul></div></section>
  <section id="acoperire"><div class="wrap"><div class="section-head"><div><div class="eyebrow">${esc(c.covEyebrow)}</div><h2>${c.covH2}</h2></div><p>${esc(c.covP)}</p></div><div class="cards lm-two">${box(c.yes, 'yes')}${box(c.no, 'no')}</div><div class="note">${esc(c.covNote)}</div></div></section>
  <section id="ofertare"><div class="wrap"><div class="section-head"><div><div class="eyebrow">${esc(c.stepsEyebrow)}</div><h2>${c.stepsH2}</h2></div><p>${esc(c.stepsP)}</p></div><div class="steps">${c.steps.map(([n, t, p]) => `<article class="step"><span>${esc(n)}</span><h3>${esc(t)}</h3><p>${esc(p)}</p></article>`).join('')}</div><div class="specs"><h3>${esc(c.specsTitle)}</h3><div class="spec-grid">${c.specs.map(([t, p]) => `<div><strong>${esc(t)}</strong>${esc(p)}</div>`).join('')}</div></div></div></section>
  <section class="faq" aria-labelledby="faq-title"><div class="wrap faq-layout"><div><h2 id="faq-title">${esc(c.faqTitle)}</h2><p class="faq-intro">${esc(c.faqIntro)}</p><p class="bl-trust">${esc(c.trust)}${sources}</p></div><div class="faq-list">${c.faq.map(f => `<details name="bl-faq"><summary>${esc(f.question)}</summary><p>${esc(f.answer)}</p></details>`).join('')}</div></div></section>
  <section id="contact" class="contact"><div class="wrap"><div class="eyebrow">${esc(c.contactEyebrow)}</div><h2>${esc(c.contactH2)} <span class="cta-line">${esc(c.contactLine)}</span></h2><p class="lead">${esc(c.contactLead)}</p><div class="actions"><a class="btn" href="mailto:andrei.moraru@ingbroker.md?subject=${encodeURIComponent(c.mailSubject)}">${esc(c.mailBtn)}</a><a class="btn secondary" href="tel:+37369526003">${esc(c.callBtn)}</a></div><div class="contact-info"><strong class="contact-name">Moraru Andrei</strong><div class="contact-cards"><a class="contact-card" href="tel:+37369526003"><span class="contact-icon">${svg.phone}</span><span class="contact-copy"><span class="contact-label">${esc(c.phoneLabel)}</span><span class="contact-value">+373 69 526 003</span></span></a><a class="contact-card" href="mailto:andrei.moraru@ingbroker.md"><span class="contact-icon">${svg.mail}</span><span class="contact-copy"><span class="contact-label">${esc(c.mailLabel)}</span><span class="contact-value">andrei.moraru@ingbroker.md</span></span></a></div></div><p class="broking-note">${esc(c.brokingNote)}</p></div></section>
`;
}

export type BusinessLanding = { html: string; title: string; description: string; h1: string; faq: { question: string; answer: string }[] };
const build = (page: Page) => Object.fromEntries(
  (Object.keys(page.copy) as Lang[]).map(l => [l, { html: render(page, l), title: page.copy[l].title, description: page.copy[l].description, h1: page.copy[l].h1, faq: page.copy[l].faq }]),
) as Record<Lang, BusinessLanding>;

export const productLiabilityContent = build(productLiability);
export const smePackageContent = build(smePackage);
export const businessLandingImages = { productLiability: productLiability.image, smePackage: smePackage.image };
