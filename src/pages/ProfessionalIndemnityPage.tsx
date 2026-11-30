import React from 'react';
import { SEO } from '../components/SEO';
import type { Language } from '../translations';
import { piLandingContent } from '../data/piLandingContent';
import { localizedPath } from '../utils/localizedRoutes';
import './pi-landing.css';

const path = '/servicii/asigurare-raspundere-profesionala';
const origin = 'https://www.ingbroker.md';
const image = origin + '/images/pi-it-20261128/hero.webp';
const keywords = {
 ro: 'asigurare raspundere profesionala IT Moldova, asigurare companii IT, Professional Indemnity, E&O, Computer Crime, General Liability',
 en: 'professional indemnity insurance IT companies Moldova, technology errors and omissions, computer crime insurance, general liability',
 ru: 'страхование профессиональной ответственности IT-компаний Молдова, Professional Indemnity, компьютерное мошенничество, гражданская ответственность',
};

export const ProfessionalIndemnityPage: React.FC<{lang: Language}> = ({lang}) => {
 const content = piLandingContent[lang];
 const url = origin + localizedPath(path,lang);
 const schema = {'@context':'https://schema.org','@graph':[
  {'@type':'Service','name':content.h1,'description':content.description,'serviceType':'Insurance brokerage for technology companies','url':url,'provider':{'@type':'InsuranceAgency','name':'Insurance ING Broker SRL','url':origin,'telephone':'+37369526003'},'areaServed':{'@type':'Country','name':'Moldova'}},
  {'@type':'FAQPage','mainEntity':content.faq.map(f=>({'@type':'Question','name':f.question,'acceptedAnswer':{'@type':'Answer','text':f.answer}}))}
 ]};
 return <main className="pi-landing" lang={lang}>
  <SEO title={content.title} description={content.description} lang={lang} keywords={keywords[lang]} image={image} schema={schema} />
  {/* This is reviewed static content generated from the owner's approved preview; never pass user input here. */}
  <div dangerouslySetInnerHTML={{__html:content.html}} />
 </main>;
};
