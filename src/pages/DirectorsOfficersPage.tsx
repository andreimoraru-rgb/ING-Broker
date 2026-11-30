import React from 'react';
import { SEO } from '../components/SEO';
import type { Language } from '../translations';
import { doLandingContent } from '../data/doLandingContent';
import { localizedPath } from '../utils/localizedRoutes';
import './pi-landing.css';

// Same shell as ProfessionalIndemnityPage: static reviewed HTML styled by pi-landing.css.
const path = '/servicii/asigurare-do-directori-administratori';
const origin = 'https://www.ingbroker.md';
const image = origin + '/images/do-20261130/hero.webp';
const keywords = {
 ro: 'asigurare D&O, asigurare D&O Moldova, asigurare D&O Chișinău, asigurare răspundere directori, asigurare răspundere administratori, răspunderea administratorului SRL, poliță D&O, Directors and Officers',
 en: 'D&O insurance Moldova, directors and officers liability insurance, management liability Moldova, D&O policy Chisinau, director personal liability Moldova',
 ru: 'страхование D&O, страхование D&O Молдова, страхование ответственности директоров, страхование ответственности руководителей, полис D&O, ответственность директора ООО Молдова',
};

export const DirectorsOfficersPage: React.FC<{lang: Language}> = ({lang}) => {
 const content = doLandingContent[lang];
 const url = origin + localizedPath(path,lang);
 const schema = {'@context':'https://schema.org','@graph':[
  {'@type':'Service','name':content.h1,'description':content.description,'serviceType':'Directors and officers liability insurance brokerage','url':url,'provider':{'@type':'InsuranceAgency','name':'Insurance ING Broker SRL','url':origin,'telephone':'+37369526003'},'areaServed':{'@type':'Country','name':'Moldova'}},
  {'@type':'FAQPage','mainEntity':content.faq.map(f=>({'@type':'Question','name':f.question,'acceptedAnswer':{'@type':'Answer','text':f.answer}}))}
 ]};
 return <main className="pi-landing" lang={lang}>
  <SEO title={content.title} description={content.description} lang={lang} keywords={keywords[lang]} image={image} schema={schema} />
  {/* Reviewed static content from doLandingContent; never pass user input here. */}
  <div dangerouslySetInnerHTML={{__html:content.html}} />
 </main>;
};
