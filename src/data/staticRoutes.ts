// Explicit real routes, shared by rendering and the edge handler. No wildcard
// /servicii/ fallback: unknown product pages must return a genuine 404.
export const serviceRoutes = [
  '/servicii/asigurari-constructii-car-ear',
  '/servicii/asigurari-corporative-moldova',
  '/servicii/asigurare-raspundere-profesionala',
  '/servicii/asigurare-cyber-moldova',
  '/servicii/asigurare-do-directori-administratori',
];
export const renderedRoutes = [
  '/business', '/news', '/contact',
  '/servicii/asigurare-raspundere-profesionala', '/servicii/asigurare-cyber-moldova',
  '/servicii/asigurare-do-directori-administratori', '/reinsurance/london-market',
  // 06.12.2026: pagini noi /business cu text complet RO/RU/EN.
  '/business/raspundere-produs', '/business/pachet-imm', '/business/raspundere-hoteluri-horeca',
];

// 05.12.2026: pagina londoneză a fost mutată sub Reasigurări (secțiunea există în RO/RU/EN).
// Redirect 301 în toate limbile, cu prefixul limbii păstrat.
export const movedRoutes: Record<string, string> = {
  '/servicii/riscuri-speciale-piata-londoneza': '/reinsurance/london-market',
  // 09.12.2026: un cuvânt cheie = o pagină. Cardurile scurte /business/do și /business/cyber
  // dublau paginile complete /servicii/ (RO/RU/EN, FAQ, schema); 301 în toate limbile.
  '/business/do': '/servicii/asigurare-do-directori-administratori',
  '/business/cyber': '/servicii/asigurare-cyber-moldova',
};

// These existing commercial pages have been reviewed in Romanian. Do not
// declare their hardcoded or partial locale variants equivalent by prerendering.
export const additionalRoRenderedRoutes = [
  '/oferte/flote-auto', '/reinsurance', '/construction-shield',
  '/renewable-energy', '/property-assets', '/oferte',
  '/servicii/asigurari-constructii-car-ear', '/servicii/asigurari-corporative-moldova',
  '/business/liability', '/business/professional',
  '/business/cargo', '/business/fleet',
  '/business/credit', '/business/construction', '/business/benefits',
  '/business/agriculture', '/despre-noi', '/termeni-si-conditii', '/politica-de-confidentialitate',
];

export const businessRouteAliases: Record<string, string> = {
  '/business/property': '/property-assets',
  '/business/renewable': '/renewable-energy',
  '/business/do': '/servicii/asigurare-do-directori-administratori',
  '/business/cyber': '/servicii/asigurare-cyber-moldova',
};

// Romanian-only consolidation. Do not create redirects to unreviewed locales.
export const romanianRouteRedirects: Record<string, string> = {
  '/oferte/pi-insurance-it': '/servicii/asigurare-raspundere-profesionala',
  '/business/transport-logistica': '/oferte/flote-auto',
};

export const canonicalCommercialRoutes = ['/oferte/flote-auto', '/saloane-auto'];

// Paginile de produs /business/* au dicționare RU și EN complete, deci primesc HTML inițial și în aceste limbi.
export const localeBusinessRoutes = additionalRoRenderedRoutes.filter(path => path.startsWith('/business/'));

// 03.12.2026: /oferte are conținut complet RU și EN în OffersPage, iar hreflang-ul paginii RO trimite deja aici.
export const localeReviewedRoutes = ['/oferte'];

export function renderedRoutesFor(lang: string) {
  return lang === 'ro' ? [...renderedRoutes, ...additionalRoRenderedRoutes] : [...renderedRoutes, ...localeBusinessRoutes, ...localeReviewedRoutes];
}
