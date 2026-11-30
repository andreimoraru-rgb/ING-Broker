import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import type { Language } from '../translations';

export const offerDetailPaths = [
  '/servicii/asigurare-raspundere-profesionala', '/renewable-energy',
  '/business/benefits', '/oferte/flote-auto', '/oferte/transportatori-auto',
  '/business/transport-logistica', '/servicii/asigurare-cyber-moldova',
  '/construction-shield', '/servicii/asigurari-constructii-car-ear',
];

export function OfferReturnLink({lang}: {lang: Language}) {
  const {pathname}=useLocation();
  if (!offerDetailPaths.includes(pathname.replace(/\/$/,''))) return null;
  const label=lang==='ro'?'Înapoi la oferte':lang==='ru'?'Назад к предложениям':'Back to offers';
  return <Link className="offer-return-link" to="/oferte">
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5m7-7-7 7 7 7"/></svg>
    <span>{label}</span>
  </Link>;
}
