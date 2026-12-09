import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Shield,
  CheckCircle2,
  Lock,
  AlertTriangle,
  Server,
  Database,
  Plus,
  Phone,
  Eye,
  Wifi,
  Mail,
  KeyRound,
  Cloud,
  FileText,
  XCircle,
  ShoppingCart,
  Code2,
  Stethoscope,
  Briefcase,
  Truck,
  Factory,
  Landmark,
  Globe
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { Language } from '../translations';
import { cyberContent, cyberSeo } from '../data/cyberPageContent';
import { cyberCoverage, cyberImages, caseImages, caseAlts } from '../data/cyberCoverageContent';
import { localizedPath } from '../utils/localizedRoutes';
import { CyberContactSection } from '../components/CyberContactSection';
import './cyber-offer.css';

const londonBand: Record<Language, { title: string; text: string; cta: string }> = {
  ro: { title: 'Limite mai mari decât oferă piața locală?', text: 'Pentru companiile cu clienți din UE sau cu cerințe de la finanțatori, cerem cotații și în piața de asigurări din Londra, prin partenerul Gallagher Specialty.', cta: 'Riscuri speciale și piața londoneză' },
  ru: { title: 'Нужны лимиты выше, чем на местном рынке?', text: 'Для компаний с клиентами из ЕС или с требованиями кредиторов мы запрашиваем котировки и на страховом рынке Лондона через партнера Gallagher Specialty.', cta: 'Особые риски и лондонский рынок' },
  en: { title: 'Need higher limits than the local market offers?', text: 'For companies with EU clients or lender requirements, we also request quotes from the London insurance market through our partner Gallagher Specialty.', cta: 'Specialty risks and the London market' },
};

// Declarația mare de după hero, cu imaginea verticală.
const statement: Record<Language, { lead: string; accent: string; alt: string }> = {
  ro: { lead: 'Un e-mail fals, o parolă furată sau un server criptat pot opri facturarea și livrările într-o singură noapte.', accent: 'O poliță cyber poate acoperi costurile de după și aduce specialiști din primele ore.', alt: 'Telefon cu alertă de securitate roșie, ținut seara într-un birou din Chișinău' },
  ru: { lead: 'Поддельное письмо, украденный пароль или зашифрованный сервер могут за одну ночь остановить выставление счетов и отгрузки.', accent: 'Киберполис может покрыть последующие расходы и привлечь специалистов с первых часов.', alt: 'Телефон с красным предупреждением безопасности вечером в офисе в Кишиневе' },
  en: { lead: 'A fake email, a stolen password or an encrypted server can stop invoicing and deliveries overnight.', accent: 'A cyber policy can cover the costs that follow and bring in specialists from the first hours.', alt: 'Phone showing a red security alert in an office in Chișinău at night' },
};

interface CyberInsurancePageProps {
  lang: Language;
}

export const CyberInsurancePage: React.FC<CyberInsurancePageProps> = ({ lang }) => {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const content = cyberContent;
  const seoData = cyberSeo;

  const c = content[lang];
  const seo = seoData[lang];
  const requestQuote = () => {
    const section = document.getElementById('solicita-oferta');
    section?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    document.getElementById('cyber-quote-email')?.focus({ preventScroll: true });
  };

  const x = cyberCoverage[lang];
  const reduceMotion = useReducedMotion();
  // Apariție la derulare, o singură dată; fără deplasare când utilizatorul cere mișcare redusă.
  const reveal = (step: number) => reduceMotion ? {} : {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.55, delay: step * 0.08, ease: [0.22, 1, 0.36, 1] as const },
  };
  // ordinea urmează x.risks: ransomware, phishing, date, DDoS, parole, furnizor, eroare, șantaj, conținut
  // ordinea urmează x.who: magazine, IT, clinici, contabili, logistică, producție, financiar, UE
  const whoIcons = [ShoppingCart, Code2, Stethoscope, Briefcase, Truck, Factory, Landmark, Globe];
  const riskIcons = [Lock, Mail, Database, Wifi, KeyRound, Cloud, Server, AlertTriangle, FileText];

  const cyberSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": lang === 'ro' ? "Asigurare Cyber Moldova" : lang === 'ru' ? "Киберстрахование Молдова" : "Cyber Insurance Moldova",
    "provider": {
      "@type": "InsuranceAgency",
      "name": "Insurance ING Broker SRL",
      "url": "https://www.ingbroker.md",
      "telephone": "+37369526003"
    },
    "areaServed": { "@type": "Country", "name": "Moldova" },
    "serviceType": "Cyber Insurance",
    "url": `https://www.ingbroker.md${localizedPath('/servicii/asigurare-cyber-moldova', lang)}`
  };

  return (
    <main className="product-review cyber-page bg-slate-50 min-h-screen font-sans text-slate-900">
      <SEO
        title={seo.title}
        description={seo.description}
        lang={lang}
        keywords={seo.keywords}
        schema={cyberSchema}
      />

      {/* Back button */}


      {/* Hero pe tot ecranul, text ancorat jos */}
      <section className="relative min-h-[100dvh] flex items-end overflow-hidden pt-44 pb-16 md:pb-20">
        <div className="absolute inset-0 z-0">
          <img
            src={cyberImages.hero}
            alt={x.heroAlt}
            width={1536}
            height={864}
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-950/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/55 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white px-4 py-1.5 rounded-full text-xs font-bold mb-8 backdrop-blur-md">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              {c.badge}
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tighter leading-[0.92] mb-6 max-w-5xl">
              {c.heroTitle}
            </h1>
            <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-16 items-end">
              <div>
                <p className="text-2xl md:text-3xl font-light text-white mb-4">{c.heroSubtitle}</p>
                <p className="text-lg text-white/75 font-light leading-relaxed max-w-2xl">{c.heroDesc}</p>
              </div>
              <div className="flex flex-col sm:flex-row lg:justify-end gap-4">
                <button data-cyber-quote-trigger onClick={requestQuote} className="cyber-action cyber-action--primary">
                  <span className="cyber-action__label">{c.cta}</span>
                </button>
                <a href="tel:+37369526003" className="cyber-action cyber-action--on-dark">
                  <Phone size={18} aria-hidden="true" /><span className="cyber-action__label">+37369526003</span>
                </a>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 sm:gap-8 border-t border-white/15 mt-12 pt-8">
              {c.stats.map((stat, i) => (
                <div key={i}>
                  <div className="text-xl md:text-3xl font-bold text-white mb-1">{stat.val}</div>
                  <div className="text-[10px] text-white/70 uppercase tracking-widest font-bold">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Declarație mare cu imagine verticală pe un sfert din lățime */}
      <section className="py-24 md:py-32 bg-stone-100" aria-labelledby="cyber-statement">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-[3fr_1fr] gap-10 lg:gap-16 items-center">
          <motion.p id="cyber-statement" {...reveal(0)} className="text-3xl md:text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight leading-[1.15] text-balance">
            {statement[lang].lead} <span className="text-primary">{statement[lang].accent}</span>
          </motion.p>
          <motion.div {...reveal(1)} className="mx-auto w-2/3 md:w-full max-w-[320px]">
            <img src={cyberImages.alert} alt={statement[lang].alt} width={720} height={960} loading="lazy" decoding="async" className="w-full aspect-[3/4] object-cover rounded-t-full rounded-b-3xl" />
          </motion.div>
        </div>
      </section>

      {/* Tipuri de riscuri: grilă bento, primul card mare cu imagine */}
      <section className="py-24 md:py-32 bg-slate-950" aria-labelledby="cyber-risks-title">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-16 items-end mb-14">
            <h2 id="cyber-risks-title" className="text-4xl md:text-6xl font-bold text-white tracking-tight">{x.risksTitle}</h2>
            <p className="text-lg text-white/75 leading-relaxed">{x.risksLead}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {x.risks.map((r, i) => {
              const Icon = riskIcons[i];
              if (i === 0) return (
                <motion.div key={r.title} {...reveal(0)} className="group relative isolate sm:col-span-2 lg:row-span-2 min-h-[340px] rounded-3xl overflow-hidden flex flex-col justify-between p-8 bg-primary">
                  <Icon className="absolute -right-10 -top-10 -z-10 text-white/10 transition-transform duration-700 group-hover:rotate-6 motion-reduce:transition-none" size={300} strokeWidth={1} aria-hidden="true" />
                  <span className="grid place-items-center w-14 h-14 rounded-full bg-white text-primary" aria-hidden="true"><Icon size={26} /></span>
                  <div>
                    <h3 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-4">{r.title}</h3>
                    <p className="text-white/90 text-lg leading-relaxed max-w-xl">{r.text}</p>
                  </div>
                </motion.div>
              );
              return (
                <motion.div key={r.title} {...reveal(i % 4)} className="cyber-risk-card bg-white/5 border border-white/10 p-6 rounded-3xl hover:bg-white/10 hover:border-primary/40 transition-colors">
                  <Icon className="text-primary mb-5" size={26} aria-hidden="true" />
                  <h3 className="text-lg font-bold text-white mb-2">{r.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">{r.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ce poate acoperi: trei coloane, cea din mijloc închisă */}
      <section className="py-24 md:py-32 bg-white" aria-labelledby="cyber-cover-title">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-14">
            <h2 id="cyber-cover-title" className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight mb-6">{x.coverTitle}</h2>
            <p className="text-lg text-slate-600 leading-relaxed">{x.coverLead}</p>
          </div>
          <div className="grid lg:grid-cols-3 gap-6 lg:items-start">
            {x.coverGroups.map((g, gi) => {
              const dark = gi === 1;
              return (
                <motion.div key={g.title} {...reveal(gi)} className={`rounded-3xl p-8 ${dark ? 'bg-slate-950 text-white lg:-mt-8' : 'bg-stone-100'}`}>
                  <span className="text-sm font-bold text-primary">{String(gi + 1).padStart(2, '0')}</span>
                  <h3 className={`font-bold text-2xl mt-2 mb-6 ${dark ? 'text-white' : 'text-slate-900'}`}>{g.title}</h3>
                  <div className="space-y-5">
                    {g.items.map((it) => (
                      <div key={it.title} className={`pt-5 border-t ${dark ? 'border-white/15' : 'border-slate-300/70'}`}>
                        <h4 className={`font-semibold text-sm mb-1 ${dark ? 'text-white' : 'text-slate-900'}`}>{it.title}</h4>
                        <p className={`text-sm leading-relaxed ${dark ? 'text-white/70' : 'text-slate-600'}`}>{it.text}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Primul răspuns: imagine panoramică, pașii pe orizontală */}
      <section className="py-24 md:py-32 bg-slate-900" aria-labelledby="cyber-response-title">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-16 items-end mb-12">
            <h2 id="cyber-response-title" className="text-4xl md:text-6xl font-bold text-white tracking-tight">{x.responseTitle}</h2>
            <p className="text-lg text-white/75 leading-relaxed">{x.responseLead}</p>
          </div>
          <motion.img {...reveal(0)} src={cyberImages.response} alt={x.responseAlt} width={1280} height={960} loading="lazy" decoding="async" className="w-full aspect-[16/9] md:aspect-[21/8] object-cover rounded-[2rem]" />
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {x.responseSteps.map((s, i) => (
              <motion.li key={s.title} {...reveal(i)} className="relative pt-8 border-t border-white/20">
                <span className="absolute -top-[9px] left-0 w-4 h-4 rounded-full bg-primary ring-4 ring-slate-900" aria-hidden="true" />
                <span className="text-sm font-bold text-primary">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-bold text-white text-lg mt-2 mb-2">{s.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed">{s.text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* Cazuri: unul mare, apoi două late și trei cu formă diferită */}
      <section className="py-24 md:py-32 bg-white" aria-labelledby="cyber-cases-title">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-14">
            <h2 id="cyber-cases-title" className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight mb-6">{x.casesTitle}</h2>
            <p className="text-lg text-slate-600 leading-relaxed">{x.casesLead}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-x-8 gap-y-14">
            {x.cases.map((k, i) => {
              const layout = i === 0 ? 'md:col-span-2 lg:col-span-6 lg:grid lg:grid-cols-[3fr_2fr] lg:gap-12 lg:items-center' : i < 3 ? 'lg:col-span-3' : 'lg:col-span-2';
              const shape = i === 0 ? 'aspect-[16/10] rounded-[2rem]' : i < 3 ? 'aspect-[16/9] rounded-3xl' : 'aspect-[4/3] rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-lg rounded-bl-lg';
              return (
                <motion.article key={k.title} {...reveal(i === 0 ? 0 : (i - 1) % 3)} className={`group ${layout}`}>
                  <div className={`overflow-hidden ${shape}`}>
                    <img src={caseImages[i]} alt={caseAlts[lang][i]} width={1280} height={720} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
                  </div>
                  <div className={`flex flex-col gap-3 ${i === 0 ? 'mt-8 lg:mt-0' : 'mt-6'}`}>
                    <span className="text-xs font-bold uppercase tracking-widest text-primary">{k.sector}</span>
                    <h3 className={`font-bold text-slate-900 ${i === 0 ? 'text-3xl md:text-4xl tracking-tight' : 'text-xl'}`}>{k.title}</h3>
                    <p className={`text-slate-700 leading-relaxed ${i === 0 ? 'text-lg' : 'text-sm'}`}>{k.story}</p>
                    <p className="text-slate-600 text-sm leading-relaxed bg-stone-100 rounded-2xl p-5">{k.response}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Excluderi: titlu fix în stânga, listă numerotată în dreapta */}
      <section className="py-24 md:py-32 bg-stone-100" aria-labelledby="cyber-excl-title">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16 items-start">
          <div className="lg:sticky lg:top-36">
            <h2 id="cyber-excl-title" className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6">{x.exclTitle}</h2>
            <p className="text-lg text-slate-600 leading-relaxed">{x.exclLead}</p>
          </div>
          <ol className="grid sm:grid-cols-2 gap-x-10">
            {x.exclusions.map((e, i) => (
              <motion.li key={e.title} {...reveal(i % 2)} className="flex gap-4 py-5 border-b border-slate-300/70">
                <span className="flex-none w-8 text-sm font-bold text-primary tabular-nums" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">{e.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{e.text}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* Cine are nevoie */}
      <section className="py-20 md:py-24 bg-white" aria-labelledby="cyber-who-title">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16 items-start">
          <div>
            <h2 id="cyber-who-title" className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-5">{x.whoTitle}</h2>
            <p className="text-lg text-slate-600 leading-relaxed">{x.whoLead}</p>
          </div>
          <ul className="grid sm:grid-cols-2 gap-x-8">
            {x.who.map((w, i) => {
              const Icon = whoIcons[i];
              return (
                <motion.li key={w.title} {...reveal(i % 2)} className="group flex gap-4 py-5 border-b border-slate-200">
                  <span className="flex-none grid place-items-center w-11 h-11 rounded-full bg-stone-100 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white" aria-hidden="true"><Icon size={20} /></span>
                  <div className="min-w-0">
                    <h3 className="font-bold text-slate-900 leading-snug">{w.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed mt-1">{w.text}</p>
                    {i === 1 && <a href={localizedPath('/servicii/asigurare-raspundere-profesionala', lang)} className="inline-block mt-2 text-sm font-semibold text-red-700 no-underline hover:text-red-900">{x.whoLink}</a>}
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Prevenire: bandă închisă, numere mari */}
      <section className="py-24 md:py-32 bg-slate-950" aria-labelledby="cyber-services-title">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-16 items-end mb-14">
            <h2 id="cyber-services-title" className="text-4xl md:text-6xl font-bold text-white tracking-tight">{x.servicesTitle}</h2>
            <p className="text-lg text-white/75 leading-relaxed">{x.servicesLead}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {x.services.map((s, i) => (
              <motion.div key={s.title} {...reveal(i % 4)}>
                <span className="block text-5xl font-bold text-primary/90 tracking-tight mb-4" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-bold text-white mb-2">{s.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed">{s.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Free assessment */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="h-px w-12 bg-primary" />
                <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary">
                  {lang === 'ro' ? 'Pregătirea analizei' : lang === 'ru' ? 'Подготовка анализа' : 'Preparing the assessment'}
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-8 leading-tight">
                {c.assessTitle}
              </h2>
              <p className="text-lg text-slate-600 font-light leading-relaxed mb-10">
                {c.assessDesc}
              </p>
              <button
                data-cyber-quote-trigger
                onClick={requestQuote}
                className="cyber-action cyber-action--primary"
              >
                <span className="cyber-action__label">{c.cta}</span>
              </button>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {c.assessItems.map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -4 }}
                  className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center mb-4">
                    {[<Eye size={20} className="text-primary" />, <Lock size={20} className="text-primary" />, <Shield size={20} className="text-primary" />, <Wifi size={20} className="text-primary" />][i]}
                  </div>
                  <h4 className="font-bold text-slate-900 mb-2 text-sm">{item.title}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-8">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6">{c.pricingTitle}</h2>
            <p className="text-lg text-slate-500 font-light max-w-2xl mx-auto">{c.pricingDesc}</p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {c.pricingItems.map((plan, i) => (
              <div
                key={i}
                className={`bg-white p-10 rounded-3xl border transition-all relative ${plan.popular ? 'border-primary shadow-xl scale-105 z-10' : 'border-slate-200 shadow-sm'}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-full">
                    {lang === 'ro' ? 'Cel mai solicitat' : lang === 'ru' ? 'Наиболее востребован' : 'Most requested'}
                  </div>
                )}
                <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.segment}</h3>
                <div className="text-sm text-slate-400 mb-4">{plan.ca}</div>
                <div className="text-2xl font-bold text-primary mb-2">{plan.range}</div>
                <div className="text-xs text-slate-400 mb-6">{plan.note}</div>
                <div className="h-px bg-slate-100 mb-6" />
                <button
                  data-cyber-quote-trigger
                onClick={requestQuote}
                  className={`cyber-action cyber-action--block ${plan.popular ? 'cyber-action--primary' : 'cyber-action--secondary'}`}
                >
                  <span className="cyber-action__label">{c.cta}</span>
                </button>
              </div>
            ))}
          </div>

          {/* Discounts */}
          <div className="bg-slate-50 rounded-2xl p-8 max-w-3xl mx-auto">
            <h3 className="font-bold text-slate-900 mb-6 text-lg">{c.discountTitle}</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {c.discounts.map((d, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 size={16} className="text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-slate-600">{d}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="text-center text-sm text-slate-400 italic mt-6">{c.pricingNote}</p>
        </div>
      </section>

      {/* Trimitere către hub-ul pentru limite mari plasate și la Londra */}
      <section className="bg-white py-16 border-t border-slate-100" aria-labelledby="cyber-london-title">
        <div className="max-w-5xl mx-auto px-6 grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 id="cyber-london-title" className="text-2xl font-bold text-slate-900 tracking-tight">{londonBand[lang].title}</h2>
            <p className="mt-3 text-slate-600 leading-relaxed max-w-2xl">{londonBand[lang].text}</p>
          </div>
          <a href={localizedPath('/reinsurance/london-market', lang)} className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-bold text-white no-underline transition-colors hover:bg-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600">{londonBand[lang].cta}</a>
        </div>
      </section>

      {/* FAQ */}
      <section className="cyber-faq bg-slate-50" aria-labelledby="cyber-faq-title">
        <div className="cyber-faq__inner">
          <h2 id="cyber-faq-title" className="text-4xl font-bold text-slate-900 tracking-tight">{c.faqTitle}</h2>
          <div>
            {c.faqs.map((faq, i) => (
              <div key={i} className="cyber-faq__item">
                <button
                  onClick={() => setActiveIdx(activeIdx === i ? null : i)}
                  aria-expanded={activeIdx === i}
                  aria-controls={`cyber-answer-${i}`}
                  id={`cyber-question-${i}`}
                  type="button"
                  className="cyber-faq__question"
                >
                  <span>
                    {faq.q}
                  </span>
                  <div className="cyber-faq__icon" aria-hidden="true">
                    <Plus size={16} />
                  </div>
                </button>
                <div id={`cyber-answer-${i}`} role="region" aria-labelledby={`cyber-question-${i}`} hidden={activeIdx !== i} className="cyber-faq__answer">{faq.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CyberContactSection lang={lang} description={c.ctaDesc} />

    </main>
  );
};
