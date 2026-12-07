import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import type { Language } from '../translations';

export const offerDetailPaths = [
  '/servicii/asigurare-raspundere-profesionala', '/renewable-energy',
  '/business/benefits', '/oferte/flote-auto', '/oferte/transportatori-auto',
  '/business/transport-logistica', '/servicii/asigurare-cyber-moldova',
  '/construction-shield', '/servicii/asigurari-constructii-car-ear',
];

// 07.12.2026: orice pagină fără buton propriu primește „Înapoi la ...”, sus-stânga, doar text (fără săgeți).
const backTargets: { paths: string[]; to: string; label: Record<Language, string> }[] = [
  { paths: offerDetailPaths, to: '/oferte', label: { ro: 'Înapoi la oferte', ru: 'Назад к предложениям', en: 'Back to offers' } },
  { paths: ['/business/raspundere-produs', '/business/pachet-imm', '/business/raspundere-hoteluri-horeca', '/servicii/asigurare-do-directori-administratori'], to: '/business', label: { ro: 'Înapoi la Business', ru: 'Назад к Бизнесу', en: 'Back to Business' } },
  { paths: ['/reinsurance/london-market'], to: '/reinsurance', label: { ro: 'Înapoi la Reasigurare', ru: 'Назад к Перестрахованию', en: 'Back to Reinsurance' } },
  { paths: ['/oferte', '/politica-de-confidentialitate', '/termeni-si-conditii'], to: '/', label: { ro: 'Înapoi la Acasă', ru: 'Назад на Главную', en: 'Back to Home' } },
];

export function OfferReturnLink({lang}: {lang: Language}) {
  const {pathname}=useLocation();
  const path = pathname.replace(/\/$/,'');
  const target = backTargets.find(t => t.paths.includes(path));
  if (!target) return null;
  return <Link className="offer-return-link" to={target.to}><span>{target.label[lang]}</span></Link>;
}
