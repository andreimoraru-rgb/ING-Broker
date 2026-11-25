import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown, Mail, MapPin, Phone } from 'lucide-react';
import { SEO } from '../components/SEO';
import { piLanding } from '../data/piLandingContent';
import type { Language } from '../translations';
import { localizedPath } from '../utils/localizedRoutes';
import './pi-landing.css';

const img = '/images/articles';
const hero = `${img}/moldova/pi-landing-laptop-2026.webp`;
const scene = `${img}/moldova/pi-landing-lampa-2026.webp`;
const basePath = '/servicii/asigurare-raspundere-profesionala';

// Fiecare propoziție începe pe rând nou; tăietura e doar după punct urmat de majusculă, deci „art. 5” rămâne întreg.
const sentences = (text: string) => text.split(/(?<=[.!?])\s+(?=[A-ZĂÂÎȘȚА-ЯЁ„«“])/u);
const Lines = ({ text }: { text: string }) => <>{sentences(text).map((s) => <span key={s} className="pi-line">{s}</span>)}</>;

const Head = ({ title, intro }: { title: string; intro?: string }) => (
  <div className="pi-head"><h2>{title}</h2>{intro && <p><Lines text={intro} /></p>}</div>
);

export const ProfessionalIndemnityLanding = ({ lang }: { lang: Language }) => {
  const c = piLanding[lang];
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
  const quote = (label: string, tone: 'dark' | 'light') => (
    <Link to="/contact" className={`pi-btn pi-btn-${tone}`}>{label} <ArrowRight size={18} aria-hidden="true" /></Link>
  );
  const phone = <a href="tel:+37369526003" className="pi-btn pi-btn-outline-light"><Phone size={17} aria-hidden="true" /> +373 69 526 003</a>;

  return (
    <main className="pi-landing" lang={lang}>
      <SEO title={c.seo.title} description={c.seo.description} lang={lang} keywords={c.seo.keywords} schema={schema} image={`https://www.ingbroker.md${hero}`} />

      <header className="pi-hero pi-wrap">
        <div className="pi-stage">
          <picture>
            <source media="(max-width: 640px)" srcSet={`${img}/responsive/pi-landing-laptop-2026-720.webp`} width={720} height={900} />
            <source media="(max-width: 1100px)" srcSet={`${img}/responsive/pi-landing-laptop-2026-1280.webp`} width={1280} height={960} />
            <img src={hero} width={1920} height={960} alt={c.hero.imageAlt} fetchPriority="high" decoding="async" />
          </picture>
          <div className="pi-stage-copy">
            <p className="pi-kicker">{c.hero.eyebrow}</p>
            <h1>{c.hero.title}</h1>
            <p className="pi-lead"><Lines text={c.hero.lead} /></p>
            <div className="pi-actions">{quote(c.hero.cta, 'light')}{phone}</div>
          </div>
        </div>
        <dl className="pi-proof">
          {c.hero.facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
        </dl>
      </header>

      <nav className="pi-subnav" aria-label={c.ui.navLabel}>
        <div className="pi-wrap">
          <ul>{c.nav.map((item) => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}</ul>
          <Link to="/contact" className="pi-btn pi-btn-dark pi-subnav-cta">{c.hero.cta}</Link>
        </div>
      </nav>

      <section id="cerere" className="pi-section pi-wrap">
        <Head title={c.demand.title} intro={c.demand.intro} />
        <ul className="pi-cards">
          {c.demand.rows.map((row) => <li key={row.who} className="pi-card"><span className="pi-title">{row.who}</span><p>{row.rule}</p></li>)}
        </ul>
      </section>

      <section id="riscuri" className="pi-section pi-inverse">
        <div className="pi-wrap">
          <Head title={c.risks.title} intro={c.risks.intro} />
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

      <section id="acoperiri" className="pi-section pi-wrap">
        <Head title={c.coverage.title} />
        <div className="pi-cover-grid">
          <div className="pi-cover-col pi-cover-dark">
            <h3>{c.coverage.coreTitle}</h3>
            <ul className="pi-cover-list">
              {c.coverage.core.map((item) => <li key={item.title}><strong>{item.title}</strong><p><Lines text={item.text} /></p></li>)}
            </ul>
          </div>
          <div className="pi-cover-col">
            <h3>{c.coverage.optionsTitle}</h3>
            <ul className="pi-cover-list">
              {c.coverage.options.map((item) => <li key={item.title}><strong>{item.title}</strong><p><Lines text={item.text} /></p></li>)}
            </ul>
          </div>
        </div>
        <aside className="pi-scene" aria-label={c.midCta.title}>
          <picture>
            <source media="(max-width: 640px)" srcSet={`${img}/responsive/pi-landing-lampa-2026-800.webp`} width={800} height={600} />
            <img src={scene} width={1600} height={800} alt="" loading="lazy" decoding="async" />
          </picture>
          <div className="pi-scene-copy">
            <p className="pi-title">{c.midCta.title}</p>
            <p className="pi-scene-text"><Lines text={c.midCta.text} /></p>
            <div className="pi-actions">{quote(c.midCta.cta, 'light')}</div>
          </div>
        </aside>
      </section>

      <section id="excluderi" className="pi-section pi-wrap pi-split">
        <div className="pi-split-aside">
          <h2>{c.exclusions.title}</h2>
          <p><Lines text={c.exclusions.intro} /></p>
          <p className="pi-note-link">
            {cyber.slice(0, -1).map((s) => <span key={s} className="pi-line">{s}</span>)}
            <span className="pi-line">{cyber[cyber.length - 1]}<Link to="/servicii/asigurare-cyber-moldova">{c.exclusions.cyberLink}</Link>.</span>
          </p>
        </div>
        <ol className="pi-numbered">{c.exclusions.items.map((item) => <li key={item}>{item}</li>)}</ol>
      </section>

      <section id="conditii" className="pi-section pi-soft">
        <div className="pi-wrap">
          <Head title={c.terms.title} />
          <dl className="pi-sheet">
            {c.terms.rows.map((row) => <div key={row.label}><dt>{row.label}</dt><dd><Lines text={row.text} /></dd></div>)}
          </dl>
        </div>
      </section>

      <section id="oferta" className="pi-section pi-wrap">
        <Head title={c.offer.title} />
        <ol className="pi-cards pi-cards-outline">
          {c.offer.steps.map((step, i) => <li key={step.title} className="pi-card"><span className="pi-card-num" aria-hidden="true">{i + 1}</span><span className="pi-title">{step.title}</span><p><Lines text={step.text} /></p></li>)}
        </ol>
        <div className="pi-docs">
          <h3>{c.offer.docsTitle}</h3>
          <ul>{c.offer.docs.map((doc) => <li key={doc}><Check size={18} aria-hidden="true" />{doc}</li>)}</ul>
          <p className="pi-note"><Lines text={c.offer.note} /></p>
        </div>
      </section>

      <section id="intrebari" className="pi-section pi-wrap pi-faq">
        <h2>{c.faq.title}</h2>
        <div className="pi-faq-list">
          {c.faq.items.map((item) => (
            <details key={item.q}>
              <summary><span>{item.q}</span><span className="pi-faq-icon" aria-hidden="true"><ChevronDown size={16} /></span></summary>
              <div><Lines text={item.a} /></div>
            </details>
          ))}
        </div>
      </section>

      <section className="pi-final pi-inverse" aria-labelledby="pi-final-title">
        <div className="pi-wrap">
          <div className="pi-final-main">
            <h2 id="pi-final-title">{c.final.title}</h2>
            <div>
              <p className="pi-final-text"><Lines text={c.final.text} /></p>
              <div className="pi-actions">{quote(c.final.cta, 'light')}{phone}</div>
            </div>
          </div>
          <address className="pi-contacts">
            <a href="tel:+37379526003"><Phone size={17} aria-hidden="true" /> +373 79 526 003</a>
            <a href="mailto:andrei.moraru@ingbroker.md"><Mail size={17} aria-hidden="true" /> andrei.moraru@ingbroker.md</a>
            <span><MapPin size={17} aria-hidden="true" /> str. Pan Halippa 9, MD-2009, Chișinău</span>
          </address>
          <div className="pi-dir">
            <div>
              <p>{c.ui.relatedTitle}</p>
              <ul>{c.related.map((link) => <li key={link.href}><Link to={link.href}>{link.label}</Link></li>)}</ul>
            </div>
            <div>
              <p>{c.ui.sourcesTitle}</p>
              <ul>{c.sources.map(([label, href]) => <li key={href}><a href={href} target="_blank" rel="noopener noreferrer">{label}</a></li>)}</ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
