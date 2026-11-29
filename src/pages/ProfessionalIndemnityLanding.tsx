import { useEffect, useRef, type RefObject } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown, Mail, MapPin, Phone, Plus, X } from 'lucide-react';
import { SEO } from '../components/SEO';
import { piLanding, type PiLandingContent } from '../data/piLandingContent';
import type { Language } from '../translations';
import { localizedPath } from '../utils/localizedRoutes';
import './pi-landing.css';

const img = '/images/articles';

// Același șablon servește mai multe landinguri de nișă (E&O IT, D&O): se schimbă doar textul, pozele și adresa.
export type NicheLandingConfig = {
  basePath: string;
  serviceType: string;
  heroImage: string;
  finalImage: string;
  crossHref: string;
  content: Record<Language, PiLandingContent>;
};

// Unsplash KxiADIMgVqE și DAjAgQBs9AY (licența Unsplash, uz comercial gratuit): birouri de firme de software, fără oameni.
const piConfig: NicheLandingConfig = {
  basePath: '/servicii/asigurare-raspundere-profesionala',
  serviceType: 'Professional Indemnity Insurance',
  heroImage: 'pi-hero-echipa-it-2026',
  finalImage: 'pi-final-birou-it-2026',
  crossHref: '/servicii/asigurare-cyber-moldova',
  content: piLanding,
};
// Iconițe 3D de pe 3dicons.co (gratuite pentru uz comercial, fără atribuire), recolorate în roșul și bleumarinul ING Broker.
const icon = (name: string) => `/images/icons3d/${name}.webp`;
const factIcons = ['file-text-color', 'shield-color', 'medal-color'];
const demandIcons = ['folder', 'map-pin', 'file-text', 'money'];
const stepIcons = ['chat', 'notebook', 'zoom', 'tick'];

// Fiecare propoziție începe pe rând nou; tăietura e doar după punct urmat de majusculă, deci „art. 5” rămâne întreg.
const sentences = (text: string) => text.split(/(?<=[.!?])\s+(?=[A-ZĂÂÎȘȚА-ЯЁ„«“])/u);
const Lines = ({ text }: { text: string }) => <>{sentences(text).map((s) => <span key={s} className="pi-line">{s}</span>)}</>;
const Eyebrow = ({ children }: { children: string }) => <p className="pi-eyebrow">{children}</p>;
const Icon3d = ({ name, size = 72 }: { name: string; size?: number }) => (
  <img className="pi-3d" src={icon(name)} width={size} height={size} alt="" loading="lazy" decoding="async" />
);
// Fără etichete deasupra titlurilor (auditul taste-skill din 27.11.2026): titlul spune singur despre ce e secțiunea.
const Head = ({ title, intro }: { title: string; intro?: string }) => (
  <div className="pi-head"><h2>{title}</h2>{intro && <p><Lines text={intro} /></p>}</div>
);

// Secțiunile apar la derulare, iar cuvintele frazei mari se aprind pe rând; fără JavaScript totul rămâne vizibil.
const useReveal = (root: RefObject<HTMLElement | null>, lang: Language) => {
  useEffect(() => {
    const el = root.current;
    if (!el || !('IntersectionObserver' in window)) return;
    el.classList.add('pi-js');
    const once = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); once.unobserve(e.target); }
    }), { rootMargin: '0px 0px -10% 0px' });
    el.querySelectorAll('[data-reveal]').forEach((n) => once.observe(n));
    const words = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-on'); words.unobserve(e.target); }
    }), { rootMargin: '0px 0px -40% 0px' });
    el.querySelectorAll('.pi-tagline span').forEach((n) => words.observe(n));
    return () => { once.disconnect(); words.disconnect(); };
  }, [root, lang]);
};

export const ProfessionalIndemnityLanding = ({ lang }: { lang: Language }) => <NicheLanding lang={lang} config={piConfig} />;

export const NicheLanding = ({ lang, config }: { lang: Language; config: NicheLandingConfig }) => {
  const { basePath, serviceType, heroImage, finalImage, crossHref } = config;
  const c = config.content[lang];
  const hero = `${img}/moldova/${heroImage}.webp`;
  const root = useRef<HTMLElement>(null);
  useReveal(root, lang);
  // Routerul adaugă singur prefixul limbii (/ru, /en), deci linkurile interne rămân fără prefix.
  const pageUrl = `https://www.ingbroker.md${localizedPath(basePath, lang)}`;
  const cyber = sentences(c.exclusions.cyberBefore);
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: c.seo.schemaName,
        serviceType,
        areaServed: { '@type': 'Country', name: 'Moldova' },
        url: pageUrl,
        provider: { '@type': 'InsuranceAgency', name: 'Insurance ING Broker SRL', url: 'https://www.ingbroker.md', telephone: '+37369526003' },
      },
      {
        '@type': 'FAQPage',
        url: pageUrl,
        mainEntity: c.faq.items.map((item) => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })),
      },
    ],
  };
  const quote = (label: string) => <Link to="/contact" className="pi-btn pi-btn-red">{label} <ArrowRight size={18} aria-hidden="true" /></Link>;
  const phone = (cls = 'pi-btn-line') => <a href="tel:+37369526003" className={`pi-btn ${cls}`}><Phone size={17} aria-hidden="true" /> +373 69 526 003</a>;

  return (
    <main ref={root} className="pi-landing" lang={lang}>
      <SEO title={c.seo.title} description={c.seo.description} lang={lang} keywords={c.seo.keywords} schema={schema} image={`https://www.ingbroker.md${hero}`} />

      <header className="pi-hero">
        <div className="pi-wrap pi-hero-grid">
          <div className="pi-hero-in">
            <h1>{c.hero.title}</h1>
            <p className="pi-lead">{c.hero.lead}</p>
            <div className="pi-actions">{quote(c.hero.cta)}{phone()}</div>
          </div>
          <picture className="pi-hero-media">
            <source media="(max-width: 640px)" srcSet={`${img}/responsive/${heroImage}-720.webp`} width={720} height={405} />
            <source media="(max-width: 1280px)" srcSet={`${img}/responsive/${heroImage}-1280.webp`} width={1280} height={720} />
            <img src={hero} width={1600} height={900} alt={c.hero.imageAlt} fetchPriority="high" decoding="async" />
          </picture>
        </div>
        <div className="pi-wrap">
          <dl className="pi-facts">
            {c.hero.facts.map((fact, i) => (
              <div key={fact.label}><Icon3d name={factIcons[i]} size={56} /><span><dt>{fact.label}</dt><dd>{fact.value}</dd></span></div>
            ))}
          </dl>
        </div>
      </header>

      <nav className="pi-subnav" aria-label={c.ui.navLabel}>
        <div className="pi-wrap">
          <ul>{c.nav.map((item) => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}</ul>
          <Link to="/contact" className="pi-btn pi-btn-red pi-subnav-cta">{c.hero.cta}</Link>
        </div>
      </nav>

      <section id="cerere" className="pi-section pi-wrap" data-reveal>
        <Head title={c.demand.title} intro={c.demand.intro} />
        <ul className="pi-cards">
          {c.demand.rows.map((row, i) => <li key={row.who} className="pi-card"><Icon3d name={demandIcons[i]} /><span className="pi-title">{row.who}</span><p>{row.rule}</p></li>)}
        </ul>
      </section>

      <section id="acoperiri" className="pi-section pi-band">
        <div className="pi-wrap" data-reveal>
          <div className="pi-duo">
            <article className="pi-duo-card pi-duo-yes">
              <div className="pi-duo-top"><Icon3d name="shield" size={64} /><h2>{c.coverage.title}</h2></div>
              <ul className="pi-duo-list">
                {c.coverage.core.map((item) => <li key={item.title}><Check size={20} aria-hidden="true" /><div><strong>{item.title}</strong><p><Lines text={item.text} /></p></div></li>)}
              </ul>
              <h3 className="pi-duo-sub"><Icon3d name="key" size={40} />{c.coverage.optionsTitle}</h3>
              <ul className="pi-duo-list">
                {c.coverage.options.map((item) => <li key={item.title}><Plus size={20} aria-hidden="true" /><div><strong>{item.title}</strong><p><Lines text={item.text} /></p></div></li>)}
              </ul>
            </article>
            <article id="excluderi" className="pi-duo-card pi-duo-no">
              <div className="pi-duo-top"><Icon3d name="lock" size={64} /><h2>{c.exclusions.title}</h2></div>
              <ul className="pi-duo-list">
                {c.exclusions.items.map((item, i) => <li key={item}><X size={20} aria-hidden="true" /><div><strong>{c.exclusions.labels[i]}</strong><p>{item}</p></div></li>)}
              </ul>
              <p className="pi-duo-note">
                <Lines text={c.exclusions.intro} />
                {cyber.slice(0, -1).map((s) => <span key={s} className="pi-line">{s}</span>)}
                <span className="pi-line">{cyber[cyber.length - 1]}<Link to={crossHref}>{c.exclusions.cyberLink}</Link>.</span>
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="riscuri" className="pi-section pi-wrap" data-reveal>
        <Head title={c.risks.title} intro={c.risks.intro} />
        <ul className="pi-risks">
          {c.risks.rows.map(([who, what, claim]) => (
            <li key={who} className="pi-card">
              <span className="pi-title">{who}</span>
              <dl>
                <div><dt>{c.risks.head[1]}</dt><dd>{what}</dd></div>
                <div><dt>{c.risks.head[2]}</dt><dd>{claim}</dd></div>
              </dl>
            </li>
          ))}
        </ul>
      </section>

      <section className="pi-section pi-band pi-tag-section" aria-label={c.tagline.eyebrow}>
        <div className="pi-wrap">
          <p className="pi-tagline">
            {c.tagline.accent.split(' ').map((w, i) => <span key={`a${i}`} className="pi-accent">{w} </span>)}
            {c.tagline.text.split(' ').map((w, i) => <span key={`t${i}`}>{w} </span>)}
          </p>
        </div>
      </section>

      <section id="conditii" className="pi-section pi-wrap" data-reveal>
        <Head title={c.terms.title} />
        <dl className="pi-sheet">
          {c.terms.rows.map((row) => <div key={row.label}><dt>{row.label}</dt><dd><Lines text={row.text} /></dd></div>)}
        </dl>
      </section>

      <section id="oferta" className="pi-section pi-band">
        <div className="pi-wrap" data-reveal>
          <Head title={c.offer.title} />
          <ol className="pi-cards">
            {c.offer.steps.map((step, i) => <li key={step.title} className="pi-card"><Icon3d name={stepIcons[i]} /><span className="pi-step">{String(i + 1).padStart(2, '0')}</span><span className="pi-title">{step.title}</span><p><Lines text={step.text} /></p></li>)}
          </ol>
          <div className="pi-docs">
            <div>
              <h3>{c.offer.docsTitle}</h3>
              <ul>{c.offer.docs.map((doc) => <li key={doc}><Check size={18} aria-hidden="true" />{doc}</li>)}</ul>
              <p className="pi-note"><Lines text={c.offer.note} /></p>
            </div>
            <aside className="pi-docs-cta" aria-label={c.midCta.title}>
              <p className="pi-title">{c.midCta.title}</p>
              <p><Lines text={c.midCta.text} /></p>
              <div className="pi-actions">{quote(c.midCta.cta)}</div>
            </aside>
          </div>
        </div>
      </section>

      <section id="intrebari" className="pi-section pi-faq">
        <div className="pi-wrap" data-reveal>
          <Head title={c.faq.title} />
          <div className="pi-faq-list">
            {c.faq.items.map((item) => (
              <details key={item.q}>
                <summary><span>{item.q}</span><span className="pi-faq-icon" aria-hidden="true"><ChevronDown size={16} /></span></summary>
                <div><Lines text={item.a} /></div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="pi-final" aria-labelledby="pi-final-title">
        <div className="pi-wrap pi-final-photo" data-reveal>
          <div className="pi-final-in">
            <h2 id="pi-final-title">{c.final.title}</h2>
            <p className="pi-final-text"><Lines text={c.final.text} /></p>
            <div className="pi-actions">{quote(c.final.cta)}{phone()}</div>
          </div>
          <picture className="pi-hero-media">
            <source media="(max-width: 640px)" srcSet={`${img}/responsive/${finalImage}-720.webp`} width={720} height={405} />
            <source media="(max-width: 1280px)" srcSet={`${img}/responsive/${finalImage}-1280.webp`} width={1280} height={720} />
            <img src={`${img}/moldova/${finalImage}.webp`} width={1600} height={900} alt="" loading="lazy" decoding="async" />
          </picture>
        </div>
        <div className="pi-wrap pi-final-info">
          <address className="pi-contacts">
            <a href="tel:+37379526003"><Phone size={17} aria-hidden="true" /> +373 79 526 003</a>
            <a href="mailto:andrei.moraru@ingbroker.md"><Mail size={17} aria-hidden="true" /> andrei.moraru@ingbroker.md</a>
            <span><MapPin size={17} aria-hidden="true" /> str. Pan Halippa 9, MD-2009, Chișinău</span>
          </address>
          <div className="pi-dir">
            <div>
              <Eyebrow>{c.ui.relatedTitle}</Eyebrow>
              <ul>{c.related.map((link) => <li key={link.href}><Link to={link.href}>{link.label} <ArrowRight size={15} aria-hidden="true" /></Link></li>)}</ul>
            </div>
            <div>
              <Eyebrow>{c.ui.sourcesTitle}</Eyebrow>
              <ul>{c.sources.map(([label, href]) => <li key={href}><a href={href} target="_blank" rel="noopener noreferrer">{label} <ArrowRight size={15} aria-hidden="true" /></a></li>)}</ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
