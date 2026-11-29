import { doLanding } from '../data/doLandingContent';
import type { Language } from '../translations';
import { NicheLanding, type NicheLandingConfig } from './ProfessionalIndemnityLanding';

// Landingul D&O folosește șablonul paginii E&O IT, cu text, poze și adresă proprii.
// Unsplash iPheGw7_UaI (semnarea unui contract) și ob1oe1CGQ1s (masă de consiliu), ambele de Vitaly Gariev, licența Unsplash, uz comercial gratuit. Alese de Andrei pe 30.11.2026.
const doConfig: NicheLandingConfig = {
  basePath: '/servicii/asigurare-do-directori-administratori',
  serviceType: 'Directors and Officers Liability Insurance',
  heroImage: 'do-hero-consiliu-2026',
  finalImage: 'do-final-sala-consiliu-2026',
  crossHref: '/servicii/asigurare-raspundere-profesionala',
  content: doLanding,
};

export const DirectorsOfficersLanding = ({ lang }: { lang: Language }) => <NicheLanding lang={lang} config={doConfig} />;
