import { doLanding } from '../data/doLandingContent';
import type { Language } from '../translations';
import { NicheLanding, type NicheLandingConfig } from './ProfessionalIndemnityLanding';

// Landingul D&O folosește șablonul paginii E&O IT, cu text, poze și adresă proprii.
// Unsplash _4tpElFQemQ, Vitaly Gariev (patru manageri la o ședință, birou luminos) și 0sT9YhNgSEs (sală de consiliu goală), licența Unsplash, uz comercial gratuit.
const doConfig: NicheLandingConfig = {
  basePath: '/servicii/asigurare-do-directori-administratori',
  serviceType: 'Directors and Officers Liability Insurance',
  heroImage: 'do-hero-consiliu-2026',
  finalImage: 'do-final-sala-consiliu-2026',
  crossHref: '/servicii/asigurare-raspundere-profesionala',
  content: doLanding,
};

export const DirectorsOfficersLanding = ({ lang }: { lang: Language }) => <NicheLanding lang={lang} config={doConfig} />;
