// 08.12.2026: informație generală despre produsul cyber, construită pe structura unui wording internațional
// (secțiuni de acoperire, servicii de prim răspuns, excluderi uzuale). Fără prețuri, limite, sume sau nume de asigurători.
import type { Language } from '../translations';

export type CyberItem = { title: string; text: string };
export type CyberCase = { sector: string; title: string; story: string; response: string };

export type CyberCoverage = {
  risksTitle: string; risksLead: string; risks: CyberItem[];
  coverTitle: string; coverLead: string; coverGroups: { title: string; items: CyberItem[] }[];
  responseTitle: string; responseLead: string; responseSteps: CyberItem[]; responseAlt: string;
  exclTitle: string; exclLead: string; exclusions: CyberItem[];
  casesTitle: string; casesLead: string; cases: CyberCase[];
  whoTitle: string; whoLead: string; who: CyberItem[]; whoLink: string;
  servicesTitle: string; servicesLead: string; services: CyberItem[];
  heroAlt: string;
};

// 09.12.2026: fotografii reale de pe Unsplash (licență Unsplash, uz comercial gratuit), autori în comentariu.
// hero (mâini în mănuși): Towfiqu barbhuiya; siluetă cu cod: Kevin Horvat; ransomware: Michael Geiger; phishing: Le Vu; cod: Markus Spiske;
// operator: Jefferson Santos; rack: Tyler; cabluri: Albert Stoynov; ventilatoare: Winston Chen;
// hacker cu mască: Clint Patterson; laptop în lumină roșie: Fili Santillán.
const img = (name: string) => `/images/cyber-landing/${name}.webp`;
export const cyberImages = {
  hero: img('atacator-manusi'),
  response: img('operator-casti'),
};
// O fotografie pe fiecare tip de risc, în ordinea din risks: ransomware, phishing, date, DDoS, parole, furnizor, eroare, șantaj, conținut.
export const riskImages = ['ransomware-laptop', 'plicuri-phishing', 'hacker-masca', 'cod-binar', 'laptop-rosu', 'cabluri-retea', 'ventilatoare-server', 'rack-server', 'hero-silueta-cod'].map(img);

export type CyberLandingUi = {
  eyebrow: string; consoleTitle: string; consoleBadge: string; consoleStatus: string; console: [string, string][];
  alertLabel: string; alerts: string[]; riskImageAlt: string[];
  coverEyebrow: string; caseLabel: string; caseStory: string; caseResponse: string;
  callTitle: string; callStatus: string; marquee: string; callNow: string;
};
// Texte de interfață pentru landing. Consola și alertele sunt exemple ilustrative, marcate ca atare pe pagină.
export const cyberLandingUi: Record<Language, CyberLandingUi> = {
  ro: {
    eyebrow: 'Asigurare cyber pentru companii', consoleTitle: 'Incident · distribuitor din Chișinău', consoleBadge: 'Exemplu ilustrativ', consoleStatus: 'În lucru',
    console: [['22:14', 'Fișiere criptate pe serverul de facturare'], ['22:16', 'Apel la linia de urgență'], ['22:40', 'Consultantul de incident preia cazul'], ['23:30', 'Rețeaua este izolată, copiile sunt verificate'], ['09:00', 'Facturarea pornește din copii curate']],
    alertLabel: 'Alertă',
    alerts: ['Server criptat · cerere de răscumpărare', 'Autentificare pe o pagină falsă', 'Export neautorizat de date ale clienților', 'Trafic anormal · site indisponibil', 'Login din altă țară cu parola unui angajat', 'Platforma cloud nu răspunde', 'Actualizare eșuată · servicii oprite', 'Amenințare cu publicarea datelor', 'Reclamație pentru drept de autor'],
    riskImageAlt: ['Laptop cu ecran roșu și steag de pirat, semn de program malițios', 'Plicuri luminoase pe fundal întunecat', 'Persoană cu glugă și mască, la un laptop într-o cameră întunecată', 'Cod binar verde pe un ecran întunecat', 'Laptop întredeschis, luminat roșu în întuneric', 'Cabluri de rețea conectate la un switch', 'Ventilatoarele serverelor dintr-un centru de date', 'Rack de echipamente de rețea într-o cameră întunecată', 'Siluetă în fața monitoarelor cu linii de cod'],
    coverEyebrow: 'Trei părți ale poliței', caseLabel: 'Scenariu ilustrativ', caseStory: 'Ce s-a întâmplat', caseResponse: 'Ce poate răspunde polița',
    callTitle: 'Linie de urgență', callStatus: 'Disponibilă 24/7', marquee: 'Pentru cine lucrăm', callNow: 'Sună acum',
  },
  ru: {
    eyebrow: 'Киберстрахование для компаний', consoleTitle: 'Инцидент · дистрибьютор из Кишинева', consoleBadge: 'Иллюстративный пример', consoleStatus: 'В работе',
    console: [['22:14', 'Файлы на сервере счетов зашифрованы'], ['22:16', 'Звонок на экстренную линию'], ['22:40', 'Консультант по инцидентам берет дело'], ['23:30', 'Сеть изолирована, копии проверяются'], ['09:00', 'Счета снова выставляются из чистых копий']],
    alertLabel: 'Тревога',
    alerts: ['Сервер зашифрован · требование выкупа', 'Вход на поддельной странице', 'Несанкционированная выгрузка данных клиентов', 'Аномальный трафик · сайт недоступен', 'Вход из другой страны с паролем сотрудника', 'Облачная платформа не отвечает', 'Неудачное обновление · сервисы остановлены', 'Угроза публикации данных', 'Претензия по авторскому праву'],
    riskImageAlt: ['Ноутбук с красным экраном и пиратским флагом, признак вредоносной программы', 'Светящиеся конверты на темном фоне', 'Человек в капюшоне и маске за ноутбуком в темной комнате', 'Зеленый двоичный код на темном экране', 'Приоткрытый ноутбук в красной подсветке в темноте', 'Сетевые кабели, подключенные к коммутатору', 'Вентиляторы серверов в дата-центре', 'Стойка сетевого оборудования в темной комнате', 'Силуэт перед мониторами со строками кода'],
    coverEyebrow: 'Три части полиса', caseLabel: 'Иллюстративный сценарий', caseStory: 'Что произошло', caseResponse: 'Что может покрыть полис',
    callTitle: 'Экстренная линия', callStatus: 'Доступна 24/7', marquee: 'Для кого мы работаем', callNow: 'Позвонить',
  },
  en: {
    eyebrow: 'Cyber insurance for companies', consoleTitle: 'Incident · distributor in Chișinău', consoleBadge: 'Illustrative example', consoleStatus: 'In progress',
    console: [['22:14', 'Files encrypted on the invoicing server'], ['22:16', 'Call to the emergency line'], ['22:40', 'Incident consultant takes the case'], ['23:30', 'Network isolated, backups checked'], ['09:00', 'Invoicing restarts from clean backups']],
    alertLabel: 'Alert',
    alerts: ['Server encrypted · ransom demand', 'Login on a fake page', 'Unauthorised export of client data', 'Abnormal traffic · site unavailable', 'Login from abroad with an employee password', 'Cloud platform not responding', 'Failed update · services stopped', 'Threat to publish data', 'Copyright complaint'],
    riskImageAlt: ['Laptop with a red screen and a pirate flag, a sign of malware', 'Glowing envelopes on a dark background', 'Hooded person in a mask at a laptop in a dark room', 'Green binary code on a dark screen', 'Half-open laptop lit red in the dark', 'Network cables plugged into a switch', 'Server fans in a data centre', 'Rack of network equipment in a dark room', 'Silhouette in front of monitors with lines of code'],
    coverEyebrow: 'Three parts of the policy', caseLabel: 'Illustrative scenario', caseStory: 'What happened', caseResponse: 'What the policy can respond to',
    callTitle: 'Emergency line', callStatus: 'Available 24/7', marquee: 'Who we work with', callNow: 'Call now',
  },
};

export const cyberCoverage: Record<Language, CyberCoverage> = {
  ro: {
    heroAlt: 'Mâini în mănuși tastează pe un laptop, într-o cameră întunecată',
    risksTitle: 'Tipuri de riscuri cibernetice',
    risksLead: 'Majoritatea incidentelor încep banal: un e-mail, o parolă reutilizată, o actualizare ratată. Iată ce întâlnesc cel mai des companiile.',
    risks: [
      { title: 'Ransomware', text: 'Un program malițios criptează serverele și copiile de rezervă conectate, iar atacatorii cer bani pentru cheie. Firma nu poate factura, livra sau răspunde clienților până la restaurare.' },
      { title: 'Phishing și e-mail compromis', text: 'Un angajat introduce parola pe o pagină falsă. Atacatorul citește corespondența, scrie în numele firmei și pregătește o plată frauduloasă.' },
      { title: 'Scurgerea de date', text: 'Datele clienților, angajaților sau pacienților ajung la persoane neautorizate, prin atac, configurare greșită sau un laptop pierdut.' },
      { title: 'Atac DDoS', text: 'Site-ul sau aplicația primește trafic artificial până cedează. Pentru un magazin online înseamnă comenzi pierdute exact în orele de vârf.' },
      { title: 'Parole furate', text: 'Parolele angajaților apar pe forumuri din darknet după breșe la alte servicii și sunt folosite pentru acces la distanță în rețeaua firmei.' },
      { title: 'Căderea unui furnizor IT', text: 'ERP-ul, contabilitatea sau magazinul rulează la un furnizor de cloud ori de software. Când acesta e atacat sau cade, activitatea ta se oprește odată cu el.' },
      { title: 'Eroare umană sau tehnică', text: 'O actualizare eșuată, o configurare greșită sau ștergerea unei baze de date opresc sistemele fără niciun atacator.' },
      { title: 'Șantaj cibernetic', text: 'Atacatorii amenință că publică datele furate sau blochează sistemele dacă nu primesc bani.' },
      { title: 'Conținut digital', text: 'Pe site sau pe paginile firmei apare conținut care încalcă dreptul de autor, o marcă ori defăimează pe cineva, iar terțul cere despăgubiri.' },
    ],
    coverTitle: 'Ce poate acoperi o poliță cyber',
    coverLead: 'O poliță cyber completă are trei părți: răspunderea față de alții, pierderile proprii ale companiei și ajutorul de specialitate din timpul incidentului. Secțiunile se aleg la ofertare; nu toate sunt incluse automat.',
    coverGroups: [
      { title: 'Răspunderea față de terți', items: [
        { title: 'Securitate și confidențialitatea datelor', text: 'Pretențiile clienților, partenerilor sau angajaților după o scurgere de date ori un incident de securitate, inclusiv costurile de apărare.' },
        { title: 'Investigațiile autorității de protecție a datelor', text: 'Reprezentarea juridică în procedura autorității. Amenzile intră doar acolo unde legea permite asigurarea lor.' },
        { title: 'Conținutul digital publicat', text: 'Pretenții pentru încălcarea dreptului de autor, a mărcii sau pentru defăimare prin conținutul publicat online de companie.' },
      ] },
      { title: 'Pierderile proprii ale companiei', items: [
        { title: 'Întreruperea după un atac', text: 'Profitul pierdut și costurile suplimentare când sistemele se opresc din cauza unui incident de securitate, după perioada de așteptare din poliță.' },
        { title: 'Întreruperea după o eroare', text: 'Aceeași protecție când oprirea vine dintr-o eroare umană sau tehnică, nu dintr-un atac.' },
        { title: 'Căderea furnizorului extern', text: 'Pierderea din oprirea furnizorului de cloud, hosting sau software de care depinzi, fie prin atac, fie prin defecțiune.' },
        { title: 'Oprirea voluntară', text: 'Când compania oprește singură sistemele ca să limiteze un atac, pierderea poate fi tratată ca întrerupere.' },
        { title: 'Șantajul cibernetic', text: 'Consultanții de negociere și, unde legea permite, plata cerută, numai cu acordul prealabil al asigurătorului.' },
        { title: 'Prejudiciul de imagine', text: 'Venitul pierdut după ce incidentul ajunge în presă, pe perioada stabilită în poliță.' },
        { title: 'Calculul daunei', text: 'Onorariul contabililor care documentează pierderea din întrerupere pentru dosarul de daună.' },
      ] },
      { title: 'Gestionarea incidentului', items: [
        { title: 'Primul răspuns 24/7', text: 'Linie de urgență, consultant pentru incident, specialiști IT, avocat și comunicare în primele ore după alertă.' },
        { title: 'Investigația tehnică', text: 'Specialiștii află cum au intrat atacatorii, ce date au fost atinse și cum se închide breșa.' },
        { title: 'Restaurarea datelor și a sistemelor', text: 'Costul refacerii datelor și programelor din copii sau al reconstruirii lor, la nivelul de dinainte de incident.' },
        { title: 'Notificarea persoanelor afectate', text: 'Consultanța juridică despre obligațiile de notificare, scrisorile către persoane și, după caz, serviciile de monitorizare.' },
        { title: 'Relații publice', text: 'Consultanți de comunicare pentru mesajele către clienți, parteneri și presă.' },
        { title: 'Recompensă pentru informații', text: 'Suma oferită pentru informații care duc la identificarea și condamnarea autorilor atacului.' },
      ] },
    ],
    responseTitle: 'Primele ore după un incident',
    responseLead: 'Viteza contează mai mult decât orice. De aceea programele cyber internaționale includ un serviciu de prim răspuns, activat printr-un singur apel.',
    responseAlt: 'Specialist cu căști lucrează noaptea la un incident, pe mai multe monitoare',
    responseSteps: [
      { title: 'Suni la numărul de urgență', text: 'Oricând, zi și noapte. Nu trebuie să dovedești că a avut loc un atac: suspiciunea ajunge.' },
      { title: 'Consultantul preia cazul', text: 'Un consultant pentru incidente te contactează în scurt timp și stabilește pașii următori.' },
      { title: 'Specialiștii intră în lucru', text: 'IT-iștii izolează problema și află ce s-a întâmplat; avocații spun dacă trebuie anunțate autoritatea și persoanele afectate.' },
      { title: 'Comunicare și negociere', text: 'Dacă e nevoie, se alătură consultanții de PR și de negociere în caz de șantaj. La unele programe, serviciul din primele ore nu se scade din limita poliței și nu are franșiză.' },
    ],
    exclTitle: 'Ce nu acoperă de regulă',
    exclLead: 'Lista exactă se citește în contract. Acestea sunt excluderile care apar cel mai des în wordingurile cyber.',
    exclusions: [
      { title: 'Incidente cunoscute', text: 'Evenimentele și circumstanțele știute înainte de începutul poliței.' },
      { title: 'Război și atacuri statale', text: 'Operațiunile cibernetice ale statelor, în limitele clauzei de război din poliță.' },
      { title: 'Sancțiuni și teritorii restricționate', text: 'Unele programe exclud firmele, persoanele, pretențiile și bunurile din Rusia și Belarus, precum și orice plată interzisă de sancțiunile ONU, UE, Regatului Unit sau SUA.' },
      { title: 'Daune fizice și vătămări', text: 'Distrugerea bunurilor materiale și vătămarea corporală se asigură prin alte polițe.' },
      { title: 'Infrastructura externă', text: 'Căderea rețelelor de energie, telecomunicații sau internet care nu sunt sub controlul tău sau al furnizorilor tăi.' },
      { title: 'Modernizarea sistemelor', text: 'Costul de a face sistemele mai bune decât erau înainte de incident.' },
      { title: 'Fapte intenționate', text: 'Actele deliberate ale conducerii și frauda internă cunoscută de management.' },
      { title: 'Amenzi neasigurabile', text: 'Amenzile și penalitățile pe care legea nu permite să fie asigurate.' },
      { title: 'Brevete și secrete comerciale', text: 'Încălcarea brevetelor și folosirea secretelor comerciale ale altora.' },
      { title: 'Perioada de așteptare', text: 'Primele ore ale unei întreruperi rămân în sarcina companiei, conform poliței.' },
      { title: 'Transferuri bancare frauduloase', text: 'Plata făcută pe instrucțiuni false nu intră automat. Cere o clauză separată de fraudă și o verificăm la ofertare.' },
    ],
    casesTitle: 'Cum arată un caz în practică',
    casesLead: 'Scenarii ilustrative, construite pe tipuri reale de incidente. Nu descriu daune plătite și nu garantează acoperirea, care depinde de poliță.',
    cases: [
      { sector: 'Distribuție', title: 'Ransomware vineri seara', story: 'Serverul de facturare al unui distribuitor din Chișinău este criptat. Luni dimineață depozitul nu poate emite documente.', response: 'Apelul la linia de urgență pornește investigația și izolarea rețelei. Polița poate răspunde pentru restaurarea din copii, profitul pierdut după perioada de așteptare și consultanța de negociere.' },
      { sector: 'Contabilitate', title: 'Parolă dată pe o pagină falsă', story: 'O contabilă primește un e-mail care imită serviciul fiscal și introduce parola. Atacatorul descarcă dosarele clienților.', response: 'Avocații stabilesc obligațiile de notificare, specialiștii închid accesul, iar pretențiile clienților intră la răspunderea pentru date. O plată falsă ar cere clauza separată de fraudă.' },
      { sector: 'Comerț online', title: 'Site căzut în ziua campaniei', story: 'Un magazin online primește un atac DDoS în prima zi a reducerilor de sezon. Site-ul nu primește comenzi câteva ore.', response: 'Pierderea din comenzile ratate, peste perioada de așteptare, intră la întreruperea după atac. Costul protecției suplimentare temporare poate fi analizat ca cheltuială de limitare.' },
      { sector: 'Logistică', title: 'Furnizorul de cloud cade', story: 'Platforma de urmărire a transporturilor, găzduită la un furnizor extern, nu răspunde o zi întreagă din cauza unei defecțiuni.', response: 'Secțiunea pentru furnizori externi poate acoperi pierderea, dacă dependența este declarată și polița include și căderile tehnice, nu doar atacurile.' },
      { sector: 'Sănătate', title: 'Laptop furat cu date de pacienți', story: 'Laptopul unui medic, cu fișe ale pacienților, este furat din mașină.', response: 'Costurile juridice, notificarea pacienților și eventualele pretenții intră la răspunderea pentru date. Criptarea discului contează mult la evaluarea riscului.' },
      { sector: 'IT', title: 'Actualizare care oprește tot', story: 'O companie de software instalează o actualizare greșită pe serverele proprii, iar sistemele se opresc o zi.', response: 'Pierderea proprie poate intra la întreruperea după o eroare. Dacă eroarea afectează sistemele clienților, pretențiile lor țin de răspunderea profesională IT, o poliță separată.' },
    ],
    whoTitle: 'Cine are nevoie de asigurare cyber',
    whoLead: 'Orice firmă care lucrează cu date, încasează online sau nu poate funcționa fără sisteme. Cel mai expuși sunt:',
    whoLink: 'Răspunderea profesională pentru companii IT',
    who: [
      { title: 'Magazine online și rezervări', text: 'Venitul vine prin site; fiecare oră de cădere înseamnă comenzi pierdute.' },
      { title: 'Companii IT și de software', text: 'Au acces la sistemele clienților și date sensibile. Se completează cu răspunderea profesională.' },
      { title: 'Clinici, laboratoare, farmacii', text: 'Datele medicale sunt printre cele mai căutate de atacatori.' },
      { title: 'Contabili, avocați, consultanți', text: 'Păstrează documente confidențiale ale clienților și sunt ținte frecvente de phishing.' },
      { title: 'Logistică și distribuție', text: 'ERP-ul, facturarea și urmărirea transporturilor opresc tot lanțul când cad.' },
      { title: 'Producători cu linii automatizate', text: 'Un atac pe sistemele de producție oprește linia, nu doar biroul.' },
      { title: 'Companii financiare și de plăți', text: 'Lucrează cu bani și date financiare, sub cerințe stricte de securitate.' },
      { title: 'Firme cu parteneri în UE', text: 'Contractele cu clienți europeni cer tot mai des o poliță cyber valabilă.' },
    ],
    servicesTitle: 'Prevenire inclusă la unele programe',
    servicesLead: 'Programele cyber internaționale vin adesea cu servicii care reduc riscul înainte de incident. Ce primești depinde de asigurător, de program și de primă.',
    services: [
      { title: 'Instruirea angajaților', text: 'Cursuri despre phishing și reguli de securitate, adaptate rolurilor din firmă.' },
      { title: 'Scanarea vulnerabilităților', text: 'Verificarea adreselor IP publice ale firmei pentru breșe cunoscute.' },
      { title: 'Parole compromise', text: 'Monitorizarea darknetului pentru datele de acces ale angajaților.' },
      { title: 'Blocarea traficului periculos', text: 'Filtrarea adreselor IP rău intenționate și protecția domeniului.' },
      { title: 'Evaluarea Active Directory', text: 'Analiza conturilor și drepturilor de acces, cu un tehnician care explică rezultatele.' },
      { title: 'Portal și simulări', text: 'Ghiduri, liste de verificare și exerciții de incident cu consultanți de risc.' },
      { title: 'Comunicare separată în criză', text: 'O platformă în afara rețelei firmei, pentru notificarea daunei și coordonarea echipei când e-mailul nu mai e sigur.' },
    ],
  },
  ru: {
    heroAlt: 'Руки в перчатках печатают на ноутбуке в темной комнате',
    risksTitle: 'Виды киберрисков',
    risksLead: 'Большинство инцидентов начинается банально: письмо, повторно использованный пароль, пропущенное обновление. Вот с чем компании сталкиваются чаще всего.',
    risks: [
      { title: 'Ransomware', text: 'Вредоносная программа шифрует серверы и подключенные резервные копии, злоумышленники требуют деньги за ключ. Компания не может выставлять счета, отгружать и отвечать клиентам до восстановления.' },
      { title: 'Фишинг и взлом почты', text: 'Сотрудник вводит пароль на поддельной странице. Злоумышленник читает переписку, пишет от имени компании и готовит мошеннический платеж.' },
      { title: 'Утечка данных', text: 'Данные клиентов, сотрудников или пациентов попадают к посторонним из-за атаки, ошибки настройки или потерянного ноутбука.' },
      { title: 'DDoS-атака', text: 'Сайт или приложение получает искусственный трафик и перестает работать. Для интернет-магазина это потерянные заказы в часы пик.' },
      { title: 'Украденные пароли', text: 'Пароли сотрудников появляются на форумах даркнета после утечек в других сервисах и используются для удаленного доступа в сеть компании.' },
      { title: 'Сбой IT-поставщика', text: 'ERP, бухгалтерия или магазин работают у облачного или программного поставщика. Когда его атакуют или он падает, останавливается и ваша работа.' },
      { title: 'Человеческая или техническая ошибка', text: 'Неудачное обновление, неверная настройка или удаление базы данных останавливают системы без всякого злоумышленника.' },
      { title: 'Кибервымогательство', text: 'Злоумышленники угрожают опубликовать украденные данные или заблокировать системы, если не получат деньги.' },
      { title: 'Цифровой контент', text: 'На сайте или страницах компании появляется контент, нарушающий авторское право, товарный знак или порочащий кого-то, и третье лицо требует возмещения.' },
    ],
    coverTitle: 'Что может покрывать киберполис',
    coverLead: 'Полный киберполис состоит из трех частей: ответственность перед другими, собственные убытки компании и помощь специалистов во время инцидента. Разделы выбираются при подготовке предложения; не все включены автоматически.',
    coverGroups: [
      { title: 'Ответственность перед третьими лицами', items: [
        { title: 'Безопасность и конфиденциальность данных', text: 'Претензии клиентов, партнеров или сотрудников после утечки данных или инцидента безопасности, включая расходы на защиту.' },
        { title: 'Расследования органа по защите данных', text: 'Юридическое представительство в процедуре органа. Штрафы покрываются только там, где закон разрешает их страховать.' },
        { title: 'Опубликованный цифровой контент', text: 'Претензии о нарушении авторского права, товарного знака или о клевете через контент, опубликованный компанией онлайн.' },
      ] },
      { title: 'Собственные убытки компании', items: [
        { title: 'Перерыв после атаки', text: 'Упущенная прибыль и дополнительные расходы, когда системы останавливаются из-за инцидента безопасности, после периода ожидания по полису.' },
        { title: 'Перерыв после ошибки', text: 'Та же защита, когда остановка вызвана человеческой или технической ошибкой, а не атакой.' },
        { title: 'Сбой внешнего поставщика', text: 'Убыток от остановки облачного, хостингового или программного поставщика, от которого вы зависите, при атаке или сбое.' },
        { title: 'Добровольное отключение', text: 'Когда компания сама отключает системы, чтобы ограничить атаку, убыток может рассматриваться как перерыв в деятельности.' },
        { title: 'Кибервымогательство', text: 'Консультанты по переговорам и, где это разрешено законом, требуемый платеж, только с предварительного согласия страховщика.' },
        { title: 'Репутационный ущерб', text: 'Упущенный доход после того, как об инциденте пишет пресса, в течение периода, указанного в полисе.' },
        { title: 'Расчет убытка', text: 'Гонорар бухгалтеров, которые документируют убыток от перерыва для страхового дела.' },
      ] },
      { title: 'Управление инцидентом', items: [
        { title: 'Первое реагирование 24/7', text: 'Экстренная линия, консультант по инциденту, IT-специалисты, юрист и коммуникации в первые часы после сигнала.' },
        { title: 'Техническое расследование', text: 'Специалисты выясняют, как проникли злоумышленники, какие данные затронуты и как закрыть брешь.' },
        { title: 'Восстановление данных и систем', text: 'Расходы на восстановление данных и программ из копий или их пересоздание до уровня, существовавшего до инцидента.' },
        { title: 'Уведомление пострадавших', text: 'Юридическая консультация об обязанности уведомления, письма пострадавшим и, при необходимости, услуги мониторинга.' },
        { title: 'Связи с общественностью', text: 'Консультанты по коммуникациям для сообщений клиентам, партнерам и прессе.' },
        { title: 'Вознаграждение за информацию', text: 'Сумма за информацию, которая помогает установить и осудить авторов атаки.' },
      ] },
    ],
    responseTitle: 'Первые часы после инцидента',
    responseLead: 'Скорость важнее всего. Поэтому международные киберпрограммы включают услугу первого реагирования, которая запускается одним звонком.',
    responseAlt: 'Специалист в наушниках ночью работает над инцидентом за несколькими мониторами',
    responseSteps: [
      { title: 'Звонок на экстренный номер', text: 'В любое время дня и ночи. Не нужно доказывать, что атака была: достаточно подозрения.' },
      { title: 'Консультант берет дело', text: 'Консультант по инцидентам связывается с вами в короткий срок и определяет следующие шаги.' },
      { title: 'Работают специалисты', text: 'IT-специалисты изолируют проблему и выясняют, что произошло; юристы говорят, нужно ли уведомлять орган и пострадавших.' },
      { title: 'Коммуникации и переговоры', text: 'При необходимости подключаются PR-консультанты и переговорщики при вымогательстве. В некоторых программах услуга первых часов не уменьшает лимит полиса и не имеет франшизы.' },
    ],
    exclTitle: 'Что обычно не покрывается',
    exclLead: 'Точный перечень указан в договоре. Это исключения, которые чаще всего встречаются в киберполисах.',
    exclusions: [
      { title: 'Известные инциденты', text: 'События и обстоятельства, известные до начала действия полиса.' },
      { title: 'Война и государственные атаки', text: 'Кибероперации государств в пределах военной оговорки полиса.' },
      { title: 'Санкции и ограниченные территории', text: 'Некоторые программы исключают компании, лиц, претензии и имущество в России и Беларуси, а также любой платеж, запрещенный санкциями ООН, ЕС, Великобритании или США.' },
      { title: 'Физический ущерб и травмы', text: 'Повреждение материального имущества и вред здоровью страхуются другими полисами.' },
      { title: 'Внешняя инфраструктура', text: 'Сбои сетей электроснабжения, связи или интернета, которые не контролируете вы или ваши поставщики.' },
      { title: 'Модернизация систем', text: 'Расходы на то, чтобы сделать системы лучше, чем до инцидента.' },
      { title: 'Умышленные действия', text: 'Умышленные действия руководства и внутреннее мошенничество, известное менеджменту.' },
      { title: 'Нестрахуемые штрафы', text: 'Штрафы и санкции, которые закон не позволяет страховать.' },
      { title: 'Патенты и коммерческая тайна', text: 'Нарушение патентов и использование чужой коммерческой тайны.' },
      { title: 'Период ожидания', text: 'Первые часы перерыва в работе остаются на компании, согласно полису.' },
      { title: 'Мошеннические переводы', text: 'Платеж по ложным инструкциям не покрывается автоматически. Нужна отдельная оговорка о мошенничестве, мы проверяем ее при подготовке предложения.' },
    ],
    casesTitle: 'Как это выглядит на практике',
    casesLead: 'Иллюстративные сценарии на основе реальных типов инцидентов. Они не описывают выплаченные убытки и не гарантируют покрытие, которое зависит от полиса.',
    cases: [
      { sector: 'Дистрибуция', title: 'Ransomware в пятницу вечером', story: 'Сервер выставления счетов дистрибьютора из Кишинева зашифрован. В понедельник склад не может оформлять документы.', response: 'Звонок на экстренную линию запускает расследование и изоляцию сети. Полис может покрыть восстановление из копий, упущенную прибыль после периода ожидания и консультации по переговорам.' },
      { sector: 'Бухгалтерия', title: 'Пароль на поддельной странице', story: 'Бухгалтер получает письмо, похожее на сообщение налоговой службы, и вводит пароль. Злоумышленник скачивает дела клиентов.', response: 'Юристы определяют обязанности по уведомлению, специалисты закрывают доступ, а претензии клиентов относятся к ответственности за данные. Поддельный платеж потребовал бы отдельной оговорки о мошенничестве.' },
      { sector: 'Онлайн-торговля', title: 'Сайт упал в день акции', story: 'Интернет-магазин получает DDoS-атаку в первый день сезонных скидок. Несколько часов сайт не принимает заказы.', response: 'Убыток от упущенных заказов сверх периода ожидания относится к перерыву после атаки. Расходы на временную дополнительную защиту могут рассматриваться как расходы на ограничение убытка.' },
      { sector: 'Логистика', title: 'Отказ облачного поставщика', story: 'Платформа отслеживания перевозок, размещенная у внешнего поставщика, не работает целый день из-за сбоя.', response: 'Раздел о внешних поставщиках может покрыть убыток, если зависимость заявлена и полис включает технические сбои, а не только атаки.' },
      { sector: 'Здравоохранение', title: 'Украден ноутбук с данными пациентов', story: 'Из машины врача украден ноутбук с картами пациентов.', response: 'Юридические расходы, уведомление пациентов и возможные претензии относятся к ответственности за данные. Шифрование диска сильно влияет на оценку риска.' },
      { sector: 'IT', title: 'Обновление, которое все остановило', story: 'Компания-разработчик устанавливает ошибочное обновление на свои серверы, и системы останавливаются на день.', response: 'Собственный убыток может относиться к перерыву после ошибки. Если ошибка затронула системы клиентов, их претензии относятся к профессиональной ответственности IT, это отдельный полис.' },
    ],
    whoTitle: 'Кому нужно киберстрахование',
    whoLead: 'Любой компании, которая работает с данными, принимает оплату онлайн или не может работать без систем. Больше всего рискуют:',
    whoLink: 'Профессиональная ответственность для IT-компаний',
    who: [
      { title: 'Интернет-магазины и бронирование', text: 'Доход идет через сайт; каждый час простоя означает потерянные заказы.' },
      { title: 'IT и разработка ПО', text: 'Имеют доступ к системам клиентов и чувствительным данным. Дополняется профессиональной ответственностью.' },
      { title: 'Клиники, лаборатории, аптеки', text: 'Медицинские данные среди самых востребованных у злоумышленников.' },
      { title: 'Бухгалтеры, юристы, консультанты', text: 'Хранят конфиденциальные документы клиентов и часто становятся целью фишинга.' },
      { title: 'Логистика и дистрибуция', text: 'Когда падают ERP, выставление счетов и отслеживание, останавливается вся цепочка.' },
      { title: 'Производство с автоматизацией', text: 'Атака на производственные системы останавливает линию, а не только офис.' },
      { title: 'Финансовые и платежные компании', text: 'Работают с деньгами и финансовыми данными при строгих требованиях безопасности.' },
      { title: 'Компании с партнерами в ЕС', text: 'Договоры с европейскими клиентами все чаще требуют действующий киберполис.' },
    ],
    servicesTitle: 'Профилактика в некоторых программах',
    servicesLead: 'Международные киберпрограммы часто включают услуги, которые снижают риск до инцидента. Состав зависит от страховщика, программы и премии.',
    services: [
      { title: 'Обучение сотрудников', text: 'Курсы о фишинге и правилах безопасности с учетом ролей в компании.' },
      { title: 'Сканирование уязвимостей', text: 'Проверка публичных IP-адресов компании на известные бреши.' },
      { title: 'Скомпрометированные пароли', text: 'Мониторинг даркнета на предмет учетных данных сотрудников.' },
      { title: 'Блокировка опасного трафика', text: 'Фильтрация вредоносных IP-адресов и защита домена.' },
      { title: 'Оценка Active Directory', text: 'Анализ учетных записей и прав доступа с техником, который объясняет результаты.' },
      { title: 'Портал и учения', text: 'Руководства, чек-листы и учения по инцидентам с консультантами по рискам.' },
      { title: 'Отдельная связь в кризис', text: 'Платформа вне сети компании для заявления об убытке и координации команды, когда почте нельзя доверять.' },
    ],
  },
  en: {
    heroAlt: 'Gloved hands typing on a laptop in a dark room',
    risksTitle: 'Types of cyber risk',
    risksLead: 'Most incidents start with something ordinary: an email, a reused password, a missed update. These are the ones companies meet most often.',
    risks: [
      { title: 'Ransomware', text: 'Malware encrypts servers and connected backups, and attackers demand money for the key. The company cannot invoice, ship or answer clients until systems are restored.' },
      { title: 'Phishing and email compromise', text: 'An employee enters a password on a fake page. The attacker reads mail, writes in the company name and sets up a fraudulent payment.' },
      { title: 'Data breach', text: 'Client, employee or patient data reaches unauthorised people through an attack, a misconfiguration or a lost laptop.' },
      { title: 'DDoS attack', text: 'Fake traffic floods the website or app until it fails. For an online shop that means lost orders at peak hours.' },
      { title: 'Stolen passwords', text: 'Employee passwords leaked from other services appear on darknet forums and are used for remote access to the company network.' },
      { title: 'IT supplier outage', text: 'Your ERP, accounting or shop runs at a cloud or software provider. When it is attacked or fails, your business stops with it.' },
      { title: 'Human or technical error', text: 'A failed update, a wrong setting or a deleted database can stop systems with no attacker involved.' },
      { title: 'Cyber extortion', text: 'Attackers threaten to publish stolen data or lock systems unless they are paid.' },
      { title: 'Digital content', text: 'Content on the company website or pages infringes copyright or a trademark, or defames someone, and the third party claims damages.' },
    ],
    coverTitle: 'What a cyber policy can cover',
    coverLead: 'A full cyber policy has three parts: liability to others, the company’s own losses and specialist help during the incident. Sections are chosen when the offer is prepared; not all are included by default.',
    coverGroups: [
      { title: 'Third-party liability', items: [
        { title: 'Data security and privacy', text: 'Claims by clients, partners or employees after a data breach or security incident, including defence costs.' },
        { title: 'Data protection authority investigations', text: 'Legal representation in the authority’s proceedings. Fines are covered only where the law allows them to be insured.' },
        { title: 'Published digital content', text: 'Claims for copyright or trademark infringement or defamation in content the company publishes online.' },
      ] },
      { title: 'The company’s own losses', items: [
        { title: 'Interruption after an attack', text: 'Lost profit and extra costs when systems stop because of a security incident, after the policy’s waiting period.' },
        { title: 'Interruption after an error', text: 'The same protection when the outage comes from human or technical error rather than an attack.' },
        { title: 'Outside supplier failure', text: 'Loss from an outage at the cloud, hosting or software provider you depend on, whether attack or failure.' },
        { title: 'Voluntary shutdown', text: 'When the company shuts systems down itself to contain an attack, the loss can be treated as interruption.' },
        { title: 'Cyber extortion', text: 'Negotiation consultants and, where the law allows, the demanded payment, only with the insurer’s prior consent.' },
        { title: 'Reputational harm', text: 'Income lost after the incident reaches the press, for the period set in the policy.' },
        { title: 'Loss preparation', text: 'Accountants’ fees for documenting the interruption loss for the claim.' },
      ] },
      { title: 'Incident management', items: [
        { title: '24/7 first response', text: 'Emergency line, incident adviser, IT specialists, lawyer and communications in the first hours after the alert.' },
        { title: 'Forensic investigation', text: 'Specialists find how attackers got in, which data was touched and how to close the gap.' },
        { title: 'Data and system restoration', text: 'The cost of restoring data and software from backups or rebuilding them to their pre-incident state.' },
        { title: 'Notifying affected people', text: 'Legal advice on notification duties, letters to affected people and monitoring services where needed.' },
        { title: 'Public relations', text: 'Communications consultants for messages to clients, partners and the press.' },
        { title: 'Reward for information', text: 'A sum offered for information that leads to identifying and convicting the attackers.' },
      ] },
    ],
    responseTitle: 'The first hours after an incident',
    responseLead: 'Speed matters most. That is why international cyber programmes include a first response service you start with one call.',
    responseAlt: 'Specialist with headphones working on an incident at night across several monitors',
    responseSteps: [
      { title: 'Call the emergency number', text: 'Day or night. You do not need to prove an attack happened: suspicion is enough.' },
      { title: 'An adviser takes the case', text: 'An incident adviser contacts you shortly and sets the next steps.' },
      { title: 'Specialists get to work', text: 'IT experts contain the problem and find out what happened; lawyers say whether the authority and affected people must be notified.' },
      { title: 'Communications and negotiation', text: 'If needed, PR consultants and extortion negotiators join. In some programmes the first-hours service does not reduce the policy limit and carries no retention.' },
    ],
    exclTitle: 'What is usually not covered',
    exclLead: 'The exact list is in the contract. These are the exclusions that appear most often in cyber wordings.',
    exclusions: [
      { title: 'Known incidents', text: 'Events and circumstances known before the policy started.' },
      { title: 'War and state attacks', text: 'Cyber operations by states, within the policy’s war clause.' },
      { title: 'Sanctions and restricted territories', text: 'Some programmes exclude companies, people, claims and property in Russia and Belarus, and any payment prohibited by UN, EU, UK or US sanctions.' },
      { title: 'Physical damage and injury', text: 'Damage to tangible property and bodily injury are insured under other policies.' },
      { title: 'External infrastructure', text: 'Failure of power, telecom or internet networks outside your control or your suppliers’ control.' },
      { title: 'System upgrades', text: 'The cost of making systems better than they were before the incident.' },
      { title: 'Intentional acts', text: 'Deliberate acts by management and internal fraud known to management.' },
      { title: 'Uninsurable fines', text: 'Fines and penalties the law does not allow to be insured.' },
      { title: 'Patents and trade secrets', text: 'Patent infringement and misuse of other parties’ trade secrets.' },
      { title: 'Waiting period', text: 'The first hours of an interruption stay with the company, as set in the policy.' },
      { title: 'Fraudulent bank transfers', text: 'A payment made on false instructions is not covered automatically. It needs a separate fraud clause, which we check when preparing the offer.' },
    ],
    casesTitle: 'What a case looks like in practice',
    casesLead: 'Illustrative scenarios based on real incident types. They do not describe paid claims and do not guarantee cover, which depends on the policy.',
    cases: [
      { sector: 'Distribution', title: 'Ransomware on a Friday night', story: 'A Chișinău distributor’s invoicing server is encrypted. On Monday the warehouse cannot issue documents.', response: 'A call to the emergency line starts the investigation and network isolation. The policy can respond for restoring from backups, lost profit after the waiting period and negotiation advice.' },
      { sector: 'Accounting', title: 'A password on a fake page', story: 'An accountant gets an email imitating the tax service and enters her password. The attacker downloads client files.', response: 'Lawyers set out the notification duties, specialists close the access, and client claims fall under data liability. A fake payment would need the separate fraud clause.' },
      { sector: 'E-commerce', title: 'Website down on sale day', story: 'An online shop is hit by a DDoS attack on the first day of the seasonal sale. The site takes no orders for several hours.', response: 'Lost orders beyond the waiting period fall under interruption after an attack. Temporary extra protection can be reviewed as a mitigation cost.' },
      { sector: 'Logistics', title: 'The cloud provider goes down', story: 'A shipment tracking platform hosted by an outside provider is unavailable for a full day because of a failure.', response: 'The outside supplier section can cover the loss if the dependency is declared and the policy includes technical failures, not only attacks.' },
      { sector: 'Healthcare', title: 'Laptop with patient data stolen', story: 'A doctor’s laptop with patient records is stolen from a car.', response: 'Legal costs, patient notification and possible claims fall under data liability. Disk encryption weighs heavily in the risk review.' },
      { sector: 'IT', title: 'An update that stops everything', story: 'A software company installs a faulty update on its own servers and systems stop for a day.', response: 'The company’s own loss can fall under interruption after an error. If the error hits clients’ systems, their claims belong to IT professional liability, a separate policy.' },
    ],
    whoTitle: 'Who needs cyber insurance',
    whoLead: 'Any business that handles data, takes payments online or cannot run without its systems. The most exposed are:',
    whoLink: 'Professional liability for IT companies',
    who: [
      { title: 'Online shops and bookings', text: 'Revenue comes through the website; every hour offline means lost orders.' },
      { title: 'IT and software companies', text: 'They access client systems and sensitive data. Pair it with professional liability.' },
      { title: 'Clinics, labs, pharmacies', text: 'Medical data is among the most sought after by attackers.' },
      { title: 'Accountants, lawyers, consultants', text: 'They hold confidential client documents and are frequent phishing targets.' },
      { title: 'Logistics and distribution', text: 'When ERP, invoicing and tracking fail, the whole chain stops.' },
      { title: 'Manufacturers with automation', text: 'An attack on production systems stops the line, not just the office.' },
      { title: 'Financial and payment companies', text: 'They handle money and financial data under strict security requirements.' },
      { title: 'Companies with EU partners', text: 'Contracts with European clients increasingly require a valid cyber policy.' },
    ],
    servicesTitle: 'Prevention included in some programmes',
    servicesLead: 'International cyber programmes often come with services that cut risk before an incident. What you get depends on the insurer, programme and premium.',
    services: [
      { title: 'Employee training', text: 'Phishing and security courses tailored to roles in the company.' },
      { title: 'Vulnerability scanning', text: 'Checking the company’s public IP addresses for known weaknesses.' },
      { title: 'Compromised passwords', text: 'Darknet monitoring for employees’ login credentials.' },
      { title: 'Blocking harmful traffic', text: 'Filtering malicious IP addresses and protecting the domain.' },
      { title: 'Active Directory review', text: 'Analysis of accounts and access rights, with a technician who explains the findings.' },
      { title: 'Portal and simulations', text: 'Guides, checklists and incident exercises with risk advisers.' },
      { title: 'Separate crisis communication', text: 'A platform outside the company network to report a claim and coordinate the team when email cannot be trusted.' },
    ],
  },
};
