import type { ArticleRevision } from './recoveredArticles';

// Editorial preview: improve the first answer and commercial navigation without
// changing the existing article IDs, H1, image, legal analysis or approved sources.
// The historic source-check dates are preserved; updatedAt records this edit.
type VisibilityEdit = {
  seoTitle: string;
  seoDescription: string;
  opening: string;
  heading?: [string, string];
  replaceLink?: [string, string];
  faq?: [string, string, string];
};

export const editorialVisibility20261214: Record<string, VisibilityEdit> = {
  'asigurare-drone-comerciale': {
    seoTitle: 'Asigurare drone comerciale în Moldova: RC, CASCO și cost | ING Broker',
    seoDescription: 'Cum asiguri o dronă în Moldova: răspundere civilă față de terți, CASCO pentru dronă, documente, misiuni și criterii de calcul al primei.',
    opening: '<p><strong>Asigurarea dronelor comerciale în Republica Moldova se analizează separat pentru răspunderea civilă față de terți și pentru avarierea sau pierderea dronei proprii (CASCO).</strong> Prima protecție privește pretențiile altor persoane, a doua aparatul și echipamentele acceptate în condițiile poliței. O asigurare nu înlocuiește înregistrarea operatorului sau autorizarea zborului, atunci când acestea sunt necesare.</p>\n<p>De exemplu, un operator care filmează un șantier trebuie să verifice atât pagubele pe care drona le poate cauza terților, cât și valoarea aparatului, camerei și accesoriilor. Pentru calculul unei oferte, pregătește modelul, masa, valoarea, utilizarea, teritoriul și limitele solicitate. Consultă <a href="/asigurare-drone-moldova/">asigurarea dronelor în Moldova</a> pentru analiza opțiunilor prin ING Broker; condițiile și acceptarea riscului rămân la asigurător.</p>',
    heading: ['Începe cu descrierea activității comerciale', 'Ce activitate și ce riscuri trebuie declarate pentru asigurarea dronei'],
    faq: ['Este disponibil un tarif standard pentru orice dronă?', 'Cât costă asigurarea unei drone în Moldova?', 'Prima depinde de model, masă, valoarea dronei, activitatea declarată, teritoriul și limitele de răspundere sau CASCO solicitate. Compară ofertele pentru aceleași riscuri și franșize. Pentru o estimare concretă, verifică opțiunile pe pagina <a href="/asigurare-drone-moldova/">asigurare drone Moldova</a>; prețul și condițiile se confirmă în oferta asigurătorului.'],
  },
  'asigurare-cyber-companii': {
    seoTitle: 'Asigurare cyber pentru companii în Moldova: riscuri și cost | ING Broker',
    seoDescription: 'Asigurarea cyber în Moldova: costuri de răspuns la incidente, întreruperea activității, răspundere, excluderi și dosarul necesar pentru ofertă.',
    opening: '<p><strong>Asigurarea cyber pentru companii din Moldova poate include cheltuieli de intervenție și recuperare după un incident informatic, răspundere față de terți și pierderi din întreruperea activității, dacă sunt acceptate în poliță.</strong> Frauda informatică și transferul fraudulos de bani se verifică separat. Numele produsului nu garantează acoperirea tuturor incidentelor.</p>\n<p>Pentru o firmă IT sau un comerciant care depinde de comenzi digitale, două întrebări sunt esențiale: ce costuri suportă firma pentru restabilirea serviciilor și ce pretenții pot formula clienții? Pregătește activitatea, veniturile, sistemele esențiale, istoricul incidentelor și măsurile de securitate. Vezi <a href="/servicii/asigurare-cyber-moldova">analiza asigurării cyber prin ING Broker</a> și solicită verificarea condițiilor, fără a transmite parole sau date sensibile.</p>',
    heading: ['Pornește de la activitățile care depind de sistemele digitale', 'Ce activități și sisteme informatice sunt relevante pentru oferta cyber'],
    faq: ['Articolul confirmă că ING Broker oferă orice poliță cyber?', 'Unde pot solicita o ofertă de asigurare cyber pentru compania mea?', 'Poți prezenta activitatea firmei și riscurile pe pagina <a href="/servicii/asigurare-cyber-moldova">asigurare cyber Moldova</a>. ING Broker poate analiza cerințele și intermedia opțiunile disponibile. Asigurătorul confirmă disponibilitatea, limitele, condițiile și acceptarea riscului.'],
  },
  'asigurare-raspundere-profesionala': {
    seoTitle: 'Asigurare de răspundere profesională PI/E&O în Moldova | ING Broker',
    seoDescription: 'PI/E&O pentru firme IT și alți profesioniști din Moldova: greșeli în servicii, pretenții, limite, data retroactivă și documente pentru ofertare.',
    opening: '<p><strong>Asigurarea de răspundere profesională (PI sau E&amp;O) poate acoperi pretențiile clienților pentru prejudicii cauzate de erori sau omisiuni în serviciile declarate, în limitele și condițiile poliței.</strong> Pentru companiile IT din Moldova contează serviciile efective: dezvoltare software, consultanță, integrare de sisteme, mentenanță sau alte activități înscrise în contractul de asigurare.</p>\n<p>De exemplu, dacă un client solicită despăgubiri după o eroare de configurare care îi afectează activitatea, verifică dacă serviciul este declarat, ce prejudicii sunt acceptate și dacă pretenția respectă perioada de raportare. Un incident cyber sau o penalitate contractuală nu este automat acoperit de PI. Pentru o ofertă, discută cu ING Broker despre <a href="/servicii/asigurare-raspundere-profesionala">răspunderea profesională pentru IT și servicii</a>; acceptarea și acoperirea se confirmă de asigurător.</p>',
  },
  'asigurari-transport-logistica-cmr-cargo-moldova': {
    seoTitle: 'Asigurare CMR în Moldova: cost, acoperire și acte | ING Broker',
    seoDescription: 'Asigurarea CMR pentru transportatori din Moldova: ce poate acoperi, diferența față de CARGO, limite, excluderi și informații pentru calculul primei.',
    opening: '<p><strong>Asigurarea CMR se adresează transportatorilor rutieri de mărfuri și poate acoperi răspunderea lor pentru pierderea sau avarierea mărfii, în condițiile și limitele convenției aplicabile și ale poliței.</strong> Cartea Verde sau RCA nu înlocuiesc CMR. CARGO protejează interesul asupra mărfii asigurate și se analizează separat de răspunderea transportatorului.</p>\n<p>Pentru a calcula costul unei polițe CMR în Moldova, pregătește flota, rutele, natura și valorile mărfurilor, istoricul daunelor, subcontractarea și limita solicitată. Dacă transporți produse frigorifice, verifică explicit regimul de temperatură, documentarea și condițiile din poliță. Pentru o analiză comparativă și solicitarea unei oferte, folosește <a href="/oferte/flote-auto">soluțiile ING Broker pentru transportatori și flote</a>. Tariful și acceptarea acoperirii se confirmă individual de asigurător.</p>',
    replaceLink: ['/oferte/transportatori-auto', '/oferte/flote-auto'],
  },
  'asigurari-corporative-companii-moldova-2026': {
    seoTitle: 'Broker de asigurări corporate în Moldova: ghid pentru companii | ING Broker',
    seoDescription: 'Cum alegi un broker de asigurări pentru compania din Moldova: bunuri, răspundere, Cyber, transport și documentele necesare pentru compararea ofertelor.',
    opening: '<p><strong>Un broker de asigurări corporate în Republica Moldova ajută o companie să identifice riscurile și să compare propunerile disponibile de la asigurători.</strong> Pentru un program de asigurări, pornește de la activități, clădiri, utilaje, stocuri, angajați și responsabilitățile față de clienți. Brokerul intermediază și explică ofertele; asigurătorul decide acceptarea riscului și soluționarea daunelor conform contractului.</p>\n<p>O companie de distribuție poate avea nevoie să discute separat <a href="/business/cargo">asigurarea mărfurilor</a>, bunurile din depozit și răspunderea față de terți. O firmă IT poate analiza <a href="/servicii/asigurare-raspundere-profesionala">răspunderea profesională PI/E&amp;O</a> și <a href="/servicii/asigurare-cyber-moldova">asigurarea cyber</a>. Vezi <a href="/business">soluțiile corporate ING Broker</a> pentru a pregăti o discuție pe baza riscurilor reale, fără să presupui că un singur produs acoperă toate activitățile.</p>',
  },
};

export function applyEditorialVisibility20261214(revisions: Record<string, ArticleRevision>) {
  for (const [slug, edit] of Object.entries(editorialVisibility20261214)) {
    const revision = revisions[slug];
    if (!revision || !/^<p>[\s\S]*?<\/p>/.test(revision.body)) throw new Error('Missing editorial introduction: ' + slug);
    let body = revision.body.replace(/^<p>[\s\S]*?<\/p>/, edit.opening);
    if (edit.heading) {
      const [before, after] = edit.heading;
      if (!body.includes('<h2>' + before + '</h2>')) throw new Error('Missing editorial heading: ' + slug);
      body = body.replace('<h2>' + before + '</h2>', '<h2>' + after + '</h2>');
    }
    if (edit.faq) {
      const [before, after, answer] = edit.faq;
      const marker = '<h3>' + before + '</h3>';
      const start = body.indexOf(marker);
      if (start < 0) throw new Error('Missing FAQ question: ' + slug);
      const end = body.indexOf('</p>', start);
      if (end < 0 || !/^\s*<p>/.test(body.slice(start + marker.length))) throw new Error('Missing FAQ answer: ' + slug);
      body = body.slice(0, start) + '<h3>' + after + '</h3><p>' + answer + '</p>' + body.slice(end + 4);
    }
    if (edit.replaceLink) {
      const [before, after] = edit.replaceLink;
      if (!body.includes('href="' + before + '"')) throw new Error('Missing old link: ' + slug);
      body = body.replace('href="' + before + '"', 'href="' + after + '"');
    }
    Object.assign(revision, { body, seoTitle: edit.seoTitle, seoDescription: edit.seoDescription, updatedAt: '2026-12-14' });
  }
}
