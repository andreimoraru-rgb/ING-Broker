import React from 'react';
import { SEO } from '../components/SEO';
import type { Language } from '../translations';
import { productLiabilityContent, smePackageContent, hotelLiabilityContent, businessLandingImages, type BusinessLanding } from '../data/businessLandingContent';
import { localizedPath } from '../utils/localizedRoutes';
import './pi-landing.css';
import './london-market.css';
import './business-landing.css';

// Două pagini /business (06.12.2026) pe același schelet ca LondonMarketPage: HTML static revizuit, stilizat de pi-landing.css.
const origin = 'https://www.ingbroker.md';
const parentName = { ro: 'Pentru companii', ru: 'Для бизнеса', en: 'For business' };

type Variant = {
  path: string; image: string; serviceType: string;
  content: Record<Language, BusinessLanding>;
  keywords: Record<Language, string>;
};

const variants: Record<'productLiability' | 'smePackage' | 'hotelLiability', Variant> = {
  productLiability: {
    path: '/business/raspundere-produs',
    image: businessLandingImages.productLiability,
    serviceType: 'Product liability insurance brokerage',
    content: productLiabilityContent,
    keywords: {
      ro: 'asigurare răspundere civilă pentru produse, răspunderea pentru produsele defectuoase, asigurare răspundere civilă produs Moldova, product liability Moldova, asigurare export UE, Directiva 2024/2853, asigurare retragere produs, broker asigurări Chișinău',
      ru: 'страхование ответственности производителя, страхование ответственности за продукцию, ответственность товаропроизводителя Молдова, product liability Молдова, экспорт в ЕС страхование, директива 2024/2853, отзыв продукции страхование',
      en: 'product liability insurance Moldova, product liability exporters, EU Directive 2024/2853, export insurance EU, product recall insurance Moldova, insurance broker Chisinau',
    },
  },
  smePackage: {
    path: '/business/pachet-imm',
    image: businessLandingImages.smePackage,
    serviceType: 'Small and medium business insurance brokerage',
    content: smePackageContent,
    keywords: {
      ro: 'asigurare IMM Moldova, asigurare firmă mică, pachet asigurare firmă, asigurare bunuri firmă, asigurare răspundere civilă firmă, asigurare accidente angajați, broker asigurări Chișinău',
      ru: 'страхование МСП Молдова, страхование малого бизнеса, страхование имущества фирмы, гражданская ответственность фирмы, страхование сотрудников от несчастных случаев, страховой брокер Кишинёв',
      en: 'SME insurance Moldova, small business insurance Moldova, business property insurance, general liability insurance Moldova, employee accident insurance, insurance broker Chisinau',
    },
  },
  hotelLiability: {
    path: '/business/raspundere-hoteluri-horeca',
    image: businessLandingImages.hotelLiability,
    serviceType: 'Hotel and hospitality liability insurance brokerage',
    content: hotelLiabilityContent,
    keywords: {
      ro: 'asigurare răspundere civilă hotel, asigurare hotel Moldova, asigurare pensiune, asigurare restaurant, asigurare HoReCa, răspunderea hotelierului, bunurile clienților hotel, intoxicație alimentară asigurare, broker asigurări Chișinău',
      ru: 'страхование ответственности отеля, страхование гостиницы Молдова, страхование ресторана, страхование HoReCa, ответственность гостиницы за вещи гостей, пищевое отравление страхование, страховой брокер Кишинёв',
      en: 'hotel liability insurance Moldova, hospitality insurance Moldova, restaurant liability insurance, HoReCa insurance, guest property liability, food poisoning liability, insurance broker Chisinau',
    },
  },
};

export const BusinessLandingPage: React.FC<{ lang: Language; variant: keyof typeof variants }> = ({ lang, variant }) => {
  const v = variants[variant];
  const content = v.content[lang];
  const url = origin + localizedPath(v.path, lang);
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Service', 'name': content.h1, 'description': content.description, 'serviceType': v.serviceType, 'url': url, 'provider': { '@type': 'InsuranceAgency', 'name': 'Insurance ING Broker SRL', 'url': origin, 'telephone': '+37369526003' }, 'areaServed': { '@type': 'Country', 'name': 'Moldova' } },
    { '@type': 'BreadcrumbList', 'itemListElement': [
      { '@type': 'ListItem', 'position': 1, 'name': 'ING Broker', 'item': origin + localizedPath('/', lang) },
      { '@type': 'ListItem', 'position': 2, 'name': parentName[lang], 'item': origin + localizedPath('/business', lang) },
      { '@type': 'ListItem', 'position': 3, 'name': content.h1, 'item': url }] },
    { '@type': 'FAQPage', 'mainEntity': content.faq.map(f => ({ '@type': 'Question', 'name': f.question, 'acceptedAnswer': { '@type': 'Answer', 'text': f.answer } })) },
  ] };
  return <main className="pi-landing lm-landing bl-landing" lang={lang}>
    <SEO title={content.title} description={content.description} lang={lang} keywords={v.keywords[lang]} image={origin + v.image} schema={schema} />
    {/* Reviewed static content from businessLandingContent; never pass user input here. */}
    <div dangerouslySetInnerHTML={{ __html: content.html }} />
  </main>;
};
