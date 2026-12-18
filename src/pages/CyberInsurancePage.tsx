import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion, useScroll } from 'motion/react';
import { Server, ShoppingCart, Code2, Stethoscope, Files, Truck, Factory, Landmark, Building2, GraduationCap, ScanLine, KeyRound, Network, Users, ClipboardList, MessagesSquare, Database, HardDrive, FileCheck2, History } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Language } from '../translations';
import { cyberContent, cyberSeo } from '../data/cyberPageContent';
import { cyberCoverage, cyberLandingUi, cyberExtra, roleImages, bandImage } from '../data/cyberCoverageContent';
import { MiniVisual, Sentences, CyFaq, BreachBand } from '../components/CyberLandingParts';
import { CyberIncidentExplorer } from '../components/CyberIncidentExplorer';
import { SchemaMarkup } from '../components/SchemaMarkup';
import { faqSchema } from '../utils/schema';
import { localizedPath } from '../utils/localizedRoutes';
import { CyberContactSection } from '../components/CyberContactSection';
import './cyber-offer.css';
import './cyber-landing.css';
import './cyber-industrial.css';

const londonBand: Record<Language, { title: string; text: string; cta: string }> = {
  ro: { title: 'Limite mai mari decât oferă piața locală?', text: 'Pentru companiile cu clienți din UE sau cu cerințe de la finanțatori, cerem cotații și în piața de asigurări din Londra, prin partenerul Gallagher Specialty.', cta: 'Riscuri speciale și piața londoneză' },
  ru: { title: 'Нужны лимиты выше, чем на местном рынке?', text: 'Для компаний с клиентами из ЕС или с требованиями кредиторов мы запрашиваем котировки и на страховом рынке Лондона через партнера Gallagher Specialty.', cta: 'Особые риски и лондонский рынок' },
  en: { title: 'Need higher limits than the local market offers?', text: 'For companies with EU clients or lender requirements, we also request quotes from the London insurance market through our partner Gallagher Specialty.', cta: 'Specialty risks and the London market' },
};

const ease = [0.22, 1, 0.36, 1] as const;
// ordinea urmează x.coverGroups: răspundere față de terți, pierderi proprii, gestionarea incidentului
const coverVisuals = ['liability', 'loss', 'response'] as const;
const sectorIcons = [ShoppingCart, Code2, Stethoscope, Files, Truck, Factory, Landmark, Building2];
const serviceIcons = [GraduationCap, ScanLine, KeyRound, Network, Users, ClipboardList, MessagesSquare];
const assessIcons = [Database, HardDrive, FileCheck2, History];
const caseImages = [
  '/images/cyber-premium/ransomware-depozit.jpg',
  '/images/cyber-20261208/caz-phishing-contabila.webp',
  '/images/cyber-20261208/caz-ddos-magazin.webp',
  '/images/cyber-premium/platforma-logistica.jpg',
  '/images/cyber-premium/acces-date-clienti.jpg',
  '/images/cyber-20261208/caz-actualizare-it.webp',
];
const navCopy = {
  ro: ['Riscuri cyber','Acoperiri','Scenarii','Costul poliței','Întrebări frecvente'],
  ru: ['Киберриски','Покрытие','Примеры','Стоимость полиса','Частые вопросы'],
  en: ['Cyber risks','Coverage','Scenarios','Policy cost','Frequently asked questions'],
};
const industrialHero = {
  ro: { title: 'Asigurare cyber pentru companii în Moldova', lead: 'Dacă un atac îți blochează facturarea sau expune datele clienților, ce costuri îți rămân de plătit? ING Broker te ajută să compari acoperirile, limitele și excluderile din ofertele de asigurare.', action: 'Explorează scenariile' },
  ru: { title: 'Киберстрахование для компаний в Молдове', lead: 'Разберём, что произойдёт с вашим бизнесом, если системы остановятся, данные станут доступны посторонним или произойдёт сбой у IT-поставщика.', action: 'Посмотреть сценарии' },
  en: { title: 'Cyber insurance for businesses in Moldova', lead: 'We help you assess what happens to your business if systems go down, data is exposed or an IT supplier becomes unavailable.', action: 'Explore scenarios' },
};
const newResponseAlt = {
  ro: 'Specialiști discută răspunsul la o alertă cibernetică într-un birou',
  ru: 'Специалисты обсуждают реагирование на киберинцидент в офисе',
  en: 'Specialists discussing the response to a cyber incident in an office',
};
const sectionIds = ['cyber-risks-title','cyber-cover-title','cyber-cases-title','cyber-pricing-title','cyber-faq-title'];
function IconTile({Glyph}: {Glyph: typeof Server}) {
  return <span className="cy-material-icon" aria-hidden="true"><Glyph size={25} strokeWidth={1.65}/></span>;
}

interface CyberInsurancePageProps {
  lang: Language;
}

export const CyberInsurancePage: React.FC<CyberInsurancePageProps> = ({ lang }) => {
  useEffect(() => {
    const anchor = window.location.hash.slice(1);
    const target = anchor ? document.getElementById(anchor) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, []);

  const content = cyberContent;
  const seoData = cyberSeo;

  const c = content[lang];
  const seo = seoData[lang];
  const requestQuote = () => {
    const section = document.getElementById('solicita-oferta');
    section?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    document.getElementById('cyber-quote-email')?.focus({ preventScroll: true });
  };

  const x = cyberCoverage[lang];
  const hero = industrialHero[lang];
  const reduceMotion = useReducedMotion();
  // Apariție la derulare, o singură dată; fără deplasare când utilizatorul cere mișcare redusă.
  const reveal = (step: number) => reduceMotion ? {} : {
    initial: { y: 12 },
    whileInView: { y: 0 },
    viewport: { once: true, margin: '-25px' },
    transition: { duration: 0.42, delay: Math.min(step, 3) * 0.045, ease },
  };
  const ui = cyberLandingUi[lang];
  const e = cyberExtra[lang];
  const stepsRef = useRef<HTMLDivElement>(null);
  // linia pașilor se umple pe măsură ce secțiunea trece prin ecran
  const { scrollYProgress: stepsProgress } = useScroll({ target: stepsRef, offset: ['start 85%', 'end 60%'] });

  const cyberSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": lang === 'ro' ? "Asigurare Cyber Moldova" : lang === 'ru' ? "Киберстрахование Молдова" : "Cyber Insurance Moldova",
    "provider": {
      "@type": "InsuranceAgency",
      "name": "Insurance ING Broker SRL",
      "url": "https://www.ingbroker.md",
      "telephone": "+37369526003"
    },
    "areaServed": { "@type": "Country", "name": "Moldova" },
    "serviceType": "Cyber Insurance",
    "description": seo.description,
    "url": `https://www.ingbroker.md${localizedPath('/servicii/asigurare-cyber-moldova', lang)}`
  };

  return (
    <main className="product-review cyber-page bg-slate-50 min-h-screen font-sans text-slate-900">
      <SEO
        title={seo.title}
        description={seo.description}
        lang={lang}
        keywords={seo.keywords}
        schema={cyberSchema}
      />

      {/* Back button */}


      <section className="cy-hero cy-industrial" aria-labelledby="cy-industrial-title">
        <picture className="cy-industrial__art" aria-hidden="true">
          <img src="/images/cyber-premium/cyber-infrastructure-v2.jpg" alt="" width={1600} height={900} fetchPriority="high" />
        </picture>
        <div className="cy-industrial__inner">
          <div className="cy-hero__copy cy-industrial__copy">
            <h1 id="cy-industrial-title">{hero.title}</h1>
            <p>{hero.lead}</p>
            <div className="cy-hero__actions">
              <button type="button" data-cyber-quote-trigger onClick={requestQuote} className="cy-btn cy-btn--red">{c.cta}</button>
              <a href="#cyber-risks-title" className="cy-btn cy-btn--line">{hero.action}</a>
            </div>
          </div>
        </div>
      </section>
      <nav className="cy-jump" aria-label={c.heroTitle}>
        <div className="cy-wrap">{navCopy[lang].map((label, i) => <a key={label} href={'#' + sectionIds[i]}>{label}</a>)}</div>
      </nav>

      <CyberIncidentExplorer lang={lang} risks={x.risks} />

      {/* Ce poate acoperi: trei carduri egale, fiecare cu un mini-vizual animat */}
      <section className="cy-section cy-soft" aria-labelledby="cyber-cover-title">
        <div className="cy-wrap">
          <motion.div {...reveal(0)} className="cy-head">
            
            <h2 id="cyber-cover-title">{x.coverTitle}</h2>
            <p><Sentences text={x.coverLead} /></p>
          </motion.div>
          <div className="cy-cover">
            {x.coverGroups.map((g, gi) => (
              <motion.article key={g.title} {...reveal(gi)} className="cy-card">
                <div className="cy-card__visual"><MiniVisual kind={coverVisuals[gi % coverVisuals.length]} /></div>
                <div className="cy-card__body">
                  <h3>{g.title}</h3>
                  <ul className="cy-card__list">
                    {g.items.map((it) => <li key={it.title}><strong>{it.title}</strong><span>{it.text}</span></li>)}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
          <motion.div {...reveal(1)} className="cy-ext">
            <h3>{e.extTitle}</h3>
            <ul>{e.extensions.map((x2) => <li key={x2}>{x2}</li>)}</ul>
          </motion.div>
        </div>
      </section>

      {/* Ce se poate asigura azi: trei coloane egale */}
      <section className="cy-section cy-dark" aria-labelledby="cyber-ins-title">
        <div className="cy-wrap">
          <motion.div {...reveal(0)} className="cy-head">
            <h2 id="cyber-ins-title">{e.insTitle}</h2>
            <p><Sentences text={e.insLead} /></p>
          </motion.div>
          <div className="cy-ins">
            {e.insCols.map((col, i) => (
              <motion.div key={col.title} {...reveal(i)} className={`cy-ins__col cy-spot is-${col.tone}`}>
                <h3><span className="cy-ins__dot" aria-hidden="true" />{col.title}</h3>
                <ul>{col.items.map((it) => <li key={it}>{it}</li>)}</ul>
              </motion.div>
            ))}
          </div>
          <motion.p {...reveal(2)} className="cy-ins__rule">{e.insRule}</motion.p>
        </div>
      </section>

      {/* Primele ore: fotografie panoramică și pașii, cu linia care se umple la derulare */}
      <section className="cy-section cy-light" aria-labelledby="cyber-response-title">
        <div className="cy-wrap">
          <motion.div {...reveal(0)} className="cy-head">
            <h2 id="cyber-response-title">{x.responseTitle}</h2>
            <p><Sentences text={x.responseLead} /></p>
          </motion.div>
          <motion.div {...reveal(1)} className="cy-response__media">
            <img src="/images/cyber-20261208/cyber-prim-raspuns.webp" alt={newResponseAlt[lang]} width={1280} height={960} loading="lazy" decoding="async" />
            <div className="cy-call">
              <span className="cy-call__dot" aria-hidden="true" />
              <div><strong>{ui.callTitle}</strong><small>{ui.callStatus}</small></div>
            </div>
          </motion.div>
          <div ref={stepsRef} className="cy-steps">
            <span className="cy-steps__line" aria-hidden="true"><motion.span style={{ scaleX: reduceMotion ? 1 : stepsProgress }} /></span>
            {x.responseSteps.map((s, i) => (
              <motion.div key={s.title} {...reveal(i)}>
                <span className="cy-steps__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Cum ajută polița fiecare decident: trei carduri cu fotografie */}
      <section className="cy-section cy-soft" aria-labelledby="cyber-roles-title">
        <div className="cy-wrap">
          <motion.div {...reveal(0)} className="cy-head">
            <h2 id="cyber-roles-title">{e.rolesTitle}</h2>
            <p><Sentences text={e.rolesLead} /></p>
          </motion.div>
          <div className="cy-cover">
            {e.roles.map((r, i) => (
              <motion.article key={r.role} {...reveal(i)} className="cy-role">
                <div className="cy-role__media">
                  <img src={roleImages[i]} alt={r.alt} width={1280} height={853} loading="lazy" decoding="async" />
                  <span className="cy-role__tag">{r.role}</span>
                </div>
                <div className="cy-role__body">
                  <h3>{r.title}</h3>
                  <ul>{r.items.map((it) => <li key={it}>{it}</li>)}</ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <BreachBand text={e.bandText} image={bandImage} alt={e.bandAlt} />

      {/* Scenarii ilustrative: șase carduri egale */}
      <section className="cy-section cy-dark" aria-labelledby="cyber-cases-title">
        <div className="cy-wrap">
          <motion.div {...reveal(0)} className="cy-head">
            <h2 id="cyber-cases-title">{x.casesTitle}</h2>
            <p><Sentences text={x.casesLead} /></p>
          </motion.div>
          <div className="cy-cases">
            {x.cases.map((k, i) => (
              <motion.article key={k.title} {...reveal(i % 3)} className="cy-case cy-spot">
                <div className="cy-case__media"><img src={caseImages[i]} alt="" width={1280} height={720} loading="lazy" decoding="async" /></div>
                <div className="cy-case__body"><div className="cy-case__top"><span className="cy-chip">{k.sector}</span><span className="cy-case__tag">{ui.caseLabel}</span></div>
                <h3>{k.title}</h3>
                <dl>
                  <div><dt>{ui.caseStory}</dt><dd>{k.story}</dd></div>
                  <div><dt>{ui.caseResponse}</dt><dd className="is-answer">{k.response}</dd></div>
                </dl></div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Excluderi: două coloane egale într-un singur bloc */}
      <section className="cy-section cy-light" aria-labelledby="cyber-excl-title">
        <div className="cy-wrap">
          <motion.div {...reveal(0)} className="cy-head">
            <h2 id="cyber-excl-title">{x.exclTitle}</h2>
            <p><Sentences text={x.exclLead} /></p>
          </motion.div>
          <motion.ol {...reveal(1)} className="cy-excl">
            {x.exclusions.map((e, i) => (
              <li key={e.title}>
                <span className="cy-excl__n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div><h3>{e.title}</h3><p>{e.text}</p></div>
              </li>
            ))}
          </motion.ol>
        </div>
      </section>

      {/* Cine are nevoie: opt carduri egale */}
      <section className="cy-section cy-soft" aria-labelledby="cyber-who-title">
        <div className="cy-wrap">
          <motion.div {...reveal(0)} className="cy-head">
            <h2 id="cyber-who-title">{x.whoTitle}</h2>
            <p><Sentences text={x.whoLead} /></p>
          </motion.div>
          <div className="cy-who">
            {x.who.map((w, i) => (
              <motion.div key={w.title} {...reveal(i % 4)} className="cy-who__item">
                <IconTile Glyph={sectorIcons[i % sectorIcons.length]} />
                <h3>{w.title}</h3>
                <p>{w.text}</p>
                {i === 1 && <a href={localizedPath('/servicii/asigurare-raspundere-profesionala', lang)}>{x.whoLink}</a>}
              </motion.div>
            ))}
          </div>
          <motion.div {...reveal(1)} className="cy-questions">
            <div>
              <h3>{e.qTitle}</h3>
              <p>{e.qLead}</p>
              <button type="button" data-cyber-quote-trigger onClick={requestQuote} className="cy-btn cy-btn--red">{c.cta}</button>
            </div>
            <ol>{e.questions.map((q, i) => <li key={q}><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>{q}</li>)}</ol>
          </motion.div>
        </div>
      </section>

      {/* Prevenire */}
      <section className="cy-section cy-dark" aria-labelledby="cyber-services-title">
        <div className="cy-wrap">
          <motion.div {...reveal(0)} className="cy-head">
            <h2 id="cyber-services-title">{x.servicesTitle}</h2>
            <p><Sentences text={x.servicesLead} /></p>
          </motion.div>
          <div className="cy-services">
            {x.services.map((s, i) => (
              <motion.div key={s.title} {...reveal(i % 4)} className="cy-service cy-spot">
                <IconTile Glyph={serviceIcons[i % serviceIcons.length]} />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pregătirea analizei */}
      <section className="cy-section cy-soft" aria-labelledby="cyber-assess-title">
        <div className="cy-wrap">
          <motion.div {...reveal(0)} className="cy-head">
            <h2 id="cyber-assess-title">{c.assessTitle}</h2>
            <p><Sentences text={c.assessDesc} /></p>
          </motion.div>
          <div className="cy-who">
            {c.assessItems.map((item, i) => (
              <motion.div key={item.title} {...reveal(i)} className="cy-who__item">
                <IconTile Glyph={assessIcons[i % assessIcons.length]} />
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="cy-center">
            <button type="button" data-cyber-quote-trigger onClick={requestQuote} className="cy-btn cy-btn--red">{c.cta}</button>
          </div>
        </div>
      </section>

      {/* Orientare de cost: trei carduri egale, fără evidențiere asimetrică */}
      <section className="cy-section cy-light" aria-labelledby="cyber-pricing-title">
        <div className="cy-wrap">
          <motion.div {...reveal(0)} className="cy-head">
            <h2 id="cyber-pricing-title">{c.pricingTitle}</h2>
            <p><Sentences text={c.pricingDesc} /></p>
          </motion.div>
          <div className="cy-cover">
            {c.pricingItems.map((plan, i) => (
              <motion.div key={plan.segment} {...reveal(i)} className={`cy-plan ${plan.popular ? 'is-popular' : ''}`}>
                <div className="cy-plan__top">
                  <h3>{plan.segment}</h3>
                  {plan.popular && <span className="cy-plan__badge">{lang === 'ro' ? 'Cel mai solicitat' : lang === 'ru' ? 'Наиболее востребован' : 'Most requested'}</span>}
                </div>
                <p className="cy-plan__ca">{plan.ca}</p>
                <p className="cy-plan__range">{plan.range}</p>
                <p className="cy-plan__note">{plan.note}</p>
                <button type="button" data-cyber-quote-trigger onClick={requestQuote} className={`cy-btn ${plan.popular ? 'cy-btn--red' : 'cy-btn--ink'}`}>{c.cta}</button>
              </motion.div>
            ))}
          </div>
          <div className="cy-discounts">
            <h3>{c.discountTitle}</h3>
            <ul>{c.discounts.map((d) => <li key={d}>{d}</li>)}</ul>
          </div>
          <p className="cy-pricing-note"><Sentences text={c.pricingNote} /></p>
        </div>
      </section>

      {/* Trimitere către hub-ul pentru limite mari plasate și la Londra */}
      <section className="cy-section cy-soft" aria-labelledby="cyber-london-title">
        <div className="cy-wrap cy-london">
          <div>
            <h2 id="cyber-london-title">{londonBand[lang].title}</h2>
            <p><Sentences text={londonBand[lang].text} /></p>
          </div>
          <a href={localizedPath('/reinsurance/london-market', lang)} className="cy-btn cy-btn--ink">{londonBand[lang].cta}</a>
        </div>
      </section>

      {/* Întrebări frecvente: același acordeon ca pe pagina principală; schema folosește exact textul vizibil */}
      <SchemaMarkup schemas={[faqSchema(e.faq.map((f) => ({ question: f.q, answer: f.a })))]} />
      <CyFaq title={e.faqTitle} lead={e.faqLead} items={e.faq} />

      {/* CTA */}
      <CyberContactSection lang={lang} description={c.ctaDesc} />

    </main>
  );
};

