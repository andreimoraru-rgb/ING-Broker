import React from 'react';
import { SEO } from '../components/SEO';
import type { Language } from '../translations';
import { londonMarketContent } from '../data/londonMarketContent';
import { localizedPath } from '../utils/localizedRoutes';
import './pi-landing.css';
import './london-market.css';

// Same shell as DirectorsOfficersPage: static reviewed HTML styled by pi-landing.css.
// Subpagină a /reinsurance (05.12.2026); vechea adresă /servicii/... face 301 aici, vezi movedRoutes.
const path = '/reinsurance/london-market';
const parentName = { ro: 'Reasigurări', ru: 'Перестрахование', en: 'Reinsurance' };
const origin = 'https://www.ingbroker.md';
const image = origin + '/images/london-20261205/hero.webp';
const keywords = {
 ro: "riscuri speciale Moldova, piața de asigurări Londra, Lloyd's Moldova, asigurare CAR EAR, asigurare cyber Moldova, reasigurare Londra, broker riscuri mari Chișinău",
 en: "specialty insurance Moldova, London insurance market, Lloyd's Moldova, CAR EAR insurance Moldova, cyber insurance Moldova, large risk broker Chisinau",
 ru: "особые риски Молдова, лондонский страховой рынок, Lloyd's Молдова, страхование CAR EAR, киберстрахование Молдова, брокер крупных рисков Кишинёв",
};

export const LondonMarketPage: React.FC<{lang: Language}> = ({lang}) => {
 const content = londonMarketContent[lang];
 const url = origin + localizedPath(path,lang);
 const schema = {'@context':'https://schema.org','@graph':[
  {'@type':'Service','name':content.h1,'description':content.description,'serviceType':'Specialty and London market insurance brokerage','url':url,'provider':{'@type':'InsuranceAgency','name':'Insurance ING Broker SRL','url':origin,'telephone':'+37369526003'},'areaServed':{'@type':'Country','name':'Moldova'}},
  {'@type':'BreadcrumbList','itemListElement':[
   {'@type':'ListItem','position':1,'name':'ING Broker','item':origin+localizedPath('/',lang)},
   {'@type':'ListItem','position':2,'name':parentName[lang],'item':origin+localizedPath('/reinsurance',lang)},
   {'@type':'ListItem','position':3,'name':content.h1,'item':url}]},
  {'@type':'FAQPage','mainEntity':content.faq.map(f=>({'@type':'Question','name':f.question,'acceptedAnswer':{'@type':'Answer','text':f.answer}}))}
 ]};
 return <main className="pi-landing lm-landing" lang={lang}>
  <SEO title={content.title} description={content.description} lang={lang} keywords={keywords[lang]} image={image} schema={schema} />
  {/* Reviewed static content from londonMarketContent; never pass user input here. */}
  <div dangerouslySetInnerHTML={{__html:content.html}} />
 </main>;
};
