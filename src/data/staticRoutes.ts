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
  '/servicii/asigurare-do-directori-administratori',
];

// These existing commercial pages have been reviewed in Romanian. Do not
// declare their hardcoded or partial locale variants equivalent by prerendering.
export const additionalRoRenderedRoutes = [
  '/oferte/flote-auto', '/reinsurance', '/construction-shield',
  '/renewable-energy', '/property-assets', '/oferte',
  '/servicii/asigurari-constructii-car-ear', '/servicii/asigurari-corporative-moldova',
  '/business/liability', '/business/professional',
  '/business/do', '/business/cyber', '/business/cargo', '/business/fleet',
  '/business/credit', '/business/construction', '/business/benefits',
  '/business/agriculture', '/despre-noi', '/termeni-si-conditii', '/politica-de-confidentialitate',
];

export const businessRouteAliases: Record<string, string> = {
  '/business/property': '/property-assets',
  '/business/renewable': '/renewable-energy',
};

// Romanian-only consolidation. Do not create redirects to unreviewed locales.
export const romanianRouteRedirects: Record<string, string> = {
  '/oferte/pi-insurance-it': '/servicii/asigurare-raspundere-profesionala',
  '/business/transport-logistica': '/oferte/flote-auto',
};

export const canonicalCommercialRoutes = ['/oferte/flote-auto', '/saloane-auto'];

// Paginile de produs /business/* au dicționare RU și EN complete, deci primesc HTML inițial și în aceste limbi.
export const localeBusinessRoutes = additionalRoRenderedRoutes.filter(path => path.startsWith('/business/'));

export function renderedRoutesFor(lang: string) {
  return lang === 'ro' ? [...renderedRoutes, ...additionalRoRenderedRoutes] : [...renderedRoutes, ...localeBusinessRoutes];
}
