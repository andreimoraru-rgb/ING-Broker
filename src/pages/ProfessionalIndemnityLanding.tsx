import { useEffect, useRef, type RefObject } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown, Mail, MapPin, Phone, Plus } from 'lucide-react';
import { SEO } from '../components/SEO';
import { piLanding } from '../data/piLandingContent';
import type { Language } from '../translations';
import { localizedPath } from '../utils/localizedRoutes';
import './pi-landing.css';

const img = '/images/articles';
const hero = `${img}/moldova/pi-landing-laptop-2026.webp`;
const basePath = '/servicii/asigurare-raspundere-profesionala';
// Iconițe 3D „clay” de pe 3dicons.co, gratuite pentru uz comercial, fără atribuire.
const icon = (name: string) => `/images/icons3d/${name}.webp`;
const demandIcons = ['folder', 'map-pin', 'file-text', 'money'];
const stepIcons = ['chat', 'notebook', 'zoom', 'tick'];

// Fiecare propoziție începe pe rând nou; tăietura e doar după punct urmat de majusculă, deci „art. 5” rămâne întreg.
const sentences = (text: string) => text.split(/(?<=[.!?])\s+(?=[A-ZĂÂÎȘȚА-ЯЁ„«“])/u);
const Lines = ({ text }: { text: string }) => <>{sentences(text).map((s) => <span key={s} className="pi-line">{s}</span>)}</>;
const Eyebrow = ({ children }: { children: string }) => <p className="pi-eyebrow">{children}</p>;
const Tile = ({ name, small }: { name: string; small?: boolean }) => (
  <span className={small ? 'pi-tile pi-tile-sm' : 'pi-tile'}><img src={icon(name)} width={small ? 36 : 48} height={small ? 36 : 48} alt="" loading="lazy" decoding="async" /></span>
);
const Head = ({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) => (
  <div className="pi-head">{eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}<h2>{title}</h2>{intro && <p><Lines text={intro} /></p>}</div>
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

export const ProfessionalIndemnityLanding = ({ lang }: { lang: Language }) => {
  const c = piLanding[lang];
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
        serviceType: 'Professional Indemnity Insurance',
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
  const phone = <a href="tel:+37369526003" className="pi-btn pi-btn-line"><Phone size={17} aria-hidden="true" /> +373 69 526 003</a>;

  return (
    <main ref={root} className="pi-landing" lang={lang}>
      <SEO title={c.seo.title} description={c.seo.description} lang={lang} keywords={c.seo.keywords} schema={schema} image={`https://www.ingbroker.md${hero}`} />

      <header className="pi-hero pi-wrap">
        <div className="pi-hero-grid">
          <div>
            <Eyebrow>{c.hero.eyebrow}</Eyebrow>
            <h1>{c.hero.title}</h1>
            <p className="pi-lead"><Lines text={c.hero.lead} /></p>
            <div className="pi-actions">{quote(c.hero.cta)}{phone}</div>
            <dl className="pi-facts">
              {c.hero.facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
            </dl>
          </div>
          <figure className="pi-media">
            <picture>
              <source media="(max-width: 960px)" srcSet={`${img}/responsive/pi-landing-laptop-2026-1280.webp`} width={1280} height={960} />
              <img className="pi-photo" src={`${img}/responsive/pi-landing-laptop-2026-720.webp`} width={720} height={900} alt={c.hero.imageAlt} fetchPriority="high" decoding="async" />
            </picture>
            <figcaption className="pi-badge"><Tile name="shield" small /><span>Tech E&amp;O<small>Professional Indemnity</small></span></figcaption>
          </figure>
        </div>
      </header>

      <nav className="pi-subnav" aria-label={c.ui.navLabel}>
        <div className="pi-wrap">
          <ul>{c.nav.map((item) => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}</ul>
          <Link to="/contact" className="pi-btn pi-btn-red pi-subnav-cta">{c.hero.cta}</Link>
        </div>
      </nav>

      <section id="cerere" className="pi-section pi-band">
        <div className="pi-wrap" data-reveal>
          <Head eyebrow={c.demand.eyebrow} title={c.demand.title} intro={c.demand.intro} />
          <ul className="pi-cards">
            {c.demand.rows.map((row, i) => <li key={row.who} className="pi-card"><Tile name={demandIcons[i]} /><span className="pi-title">{row.who}</span><p>{row.rule}</p></li>)}
          </ul>
        </div>
      </section>

      <section id="riscuri" className="pi-section pi-wrap" data-reveal>
        <Head eyebrow={c.risks.eyebrow} title={c.risks.title} intro={c.risks.intro} />
        <div className="pi-table-card">
          <table className="pi-table">
            <thead><tr>{c.risks.head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
            <tbody>
              {c.risks.rows.map((row) => (
                <tr key={row[0]}>
                  <th scope="row">{row[0]}</th>
                  {row.slice(1).map((cell, i) => <td key={cell} data-label={c.risks.head[i + 1]}>{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="pi-section pi-wrap" aria-label={c.tagline.eyebrow}>
        <Eyebrow>{c.tagline.eyebrow}</Eyebrow>
        <p className="pi-tagline">
          {c.tagline.accent.split(' ').map((w, i) => <span key={`a${i}`} className="pi-accent">{w} </span>)}
          {c.tagline.text.split(' ').map((w, i) => <span key={`t${i}`}>{w} </span>)}
        </p>
      </section>

      <section id="acoperiri" className="pi-section pi-band">
        <div className="pi-wrap" data-reveal>
          <Head eyebrow={c.coverage.eyebrow} title={c.coverage.title} />
          <div className="pi-cover-grid">
            <div className="pi-cover-col">
              <div className="pi-cover-top"><Tile name="shield" /><h3>{c.coverage.coreTitle}</h3></div>
              <ul className="pi-cover-list">
                {c.coverage.core.map((item) => <li key={item.title}><Check size={20} aria-hidden="true" /><div><strong>{item.title}</strong><p><Lines text={item.text} /></p></div></li>)}
              </ul>
            </div>
            <div className="pi-cover-col">
              <div className="pi-cover-top"><Tile name="key" /><h3>{c.coverage.optionsTitle}</h3></div>
              <ul className="pi-cover-list">
                {c.coverage.options.map((item) => <li key={item.title}><Plus size={20} aria-hidden="true" /><div><strong>{item.title}</strong><p><Lines text={item.text} /></p></div></li>)}
              </ul>
            </div>
          </div>
          <aside className="pi-offer-card" aria-label={c.midCta.title}>
            <img src={`${img}/responsive/pi-landing-lampa-2026-800.webp`} width={800} height={600} alt="" loading="lazy" decoding="async" />
            <div>
              <p className="pi-title">{c.midCta.title}</p>
              <p><Lines text={c.midCta.text} /></p>
              <div className="pi-actions">{quote(c.midCta.cta)}</div>
            </div>
          </aside>
        </div>
      </section>

      <section id="excluderi" className="pi-section pi-wrap pi-split" data-reveal>
        <div className="pi-split-aside">
          <Tile name="lock" />
          <Eyebrow>{c.exclusions.eyebrow}</Eyebrow>
          <h2>{c.exclusions.title}</h2>
          <p><Lines text={c.exclusions.intro} /></p>
          <p className="pi-note-link">
            {cyber.slice(0, -1).map((s) => <span key={s} className="pi-line">{s}</span>)}
            <span className="pi-line">{cyber[cyber.length - 1]}<Link to="/servicii/asigurare-cyber-moldova">{c.exclusions.cyberLink}</Link>.</span>
          </p>
        </div>
        <ol className="pi-numbered">{c.exclusions.items.map((item) => <li key={item}>{item}</li>)}</ol>
      </section>

      <section id="conditii" className="pi-section pi-band">
        <div className="pi-wrap" data-reveal>
          <Head eyebrow={c.terms.eyebrow} title={c.terms.title} />
          <dl className="pi-sheet">
            {c.terms.rows.map((row) => <div key={row.label}><dt>{row.label}</dt><dd><Lines text={row.text} /></dd></div>)}
          </dl>
        </div>
      </section>

      <section id="oferta" className="pi-section pi-wrap" data-reveal>
        <Head eyebrow={c.offer.eyebrow} title={c.offer.title} />
        <ol className="pi-cards">
          {c.offer.steps.map((step, i) => <li key={step.title} className="pi-card"><Tile name={stepIcons[i]} /><span className="pi-step">{String(i + 1).padStart(2, '0')}</span><span className="pi-title">{step.title}</span><p><Lines text={step.text} /></p></li>)}
        </ol>
        <div className="pi-docs">
          <h3>{c.offer.docsTitle}</h3>
          <ul>{c.offer.docs.map((doc) => <li key={doc}><Check size={18} aria-hidden="true" />{doc}</li>)}</ul>
          <p className="pi-note"><Lines text={c.offer.note} /></p>
        </div>
      </section>

      <section id="intrebari" className="pi-section pi-band pi-faq">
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

      <section className="pi-section pi-wrap pi-final" aria-labelledby="pi-final-title">
        <div className="pi-final-card" data-reveal>
          <div className="pi-final-main">
            <h2 id="pi-final-title">{c.final.title}</h2>
            <div>
              <p className="pi-final-text"><Lines text={c.final.text} /></p>
              <div className="pi-actions">{quote(c.final.cta)}{phone}</div>
            </div>
          </div>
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
