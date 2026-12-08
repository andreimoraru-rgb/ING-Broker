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
  XCircle
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { Language } from '../translations';
import { cyberContent, cyberSeo } from '../data/cyberPageContent';
import { cyberCoverage, cyberImages, caseImages, caseAlts, whoImages } from '../data/cyberCoverageContent';
import { localizedPath } from '../utils/localizedRoutes';
import { CyberContactSection } from '../components/CyberContactSection';
import './cyber-offer.css';

const londonBand: Record<Language, { title: string; text: string; cta: string }> = {
  ro: { title: 'Limite mai mari decât oferă piața locală?', text: 'Pentru companiile cu clienți din UE sau cu cerințe de la finanțatori, cerem cotații și în piața de asigurări din Londra, prin partenerul Gallagher Specialty.', cta: 'Riscuri speciale și piața londoneză' },
  ru: { title: 'Нужны лимиты выше, чем на местном рынке?', text: 'Для компаний с клиентами из ЕС или с требованиями кредиторов мы запрашиваем котировки и на страховом рынке Лондона через партнера Gallagher Specialty.', cta: 'Особые риски и лондонский рынок' },
  en: { title: 'Need higher limits than the local market offers?', text: 'For companies with EU clients or lender requirements, we also request quotes from the London insurance market through our partner Gallagher Specialty.', cta: 'Specialty risks and the London market' },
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


      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden pt-52 pb-12">
        <div className="absolute inset-0 z-0">
          <img
            src={cyberImages.hero}
            alt={x.heroAlt}
            width={1536}
            height={864}
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/55" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/40 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 text-white px-4 py-1.5 rounded-full text-xs font-bold mb-8 backdrop-blur-md">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              {c.badge}
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tighter leading-[0.95] mb-4">
              {c.heroTitle}
            </h1>
            <p className="text-2xl md:text-3xl font-light text-primary mb-6">{c.heroSubtitle}</p>
            <p className="text-lg text-white/70 font-light leading-relaxed mb-10 max-w-2xl">
              {c.heroDesc}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-16">
              <button
                data-cyber-quote-trigger
                onClick={requestQuote}
                className="cyber-action cyber-action--primary"
              >
                <span className="cyber-action__label">{c.cta}</span>
              </button>
              <a
                href="tel:+37369526003"
                className="cyber-action cyber-action--on-dark"
              >
                <Phone size={18} aria-hidden="true" /><span className="cyber-action__label">+37369526003</span>
              </a>
            </div>
            <div className="grid grid-cols-3 gap-4 sm:gap-8 border-t border-white/10 pt-10">
              {c.stats.map((stat, i) => (
                <div key={i}>
                  <div className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.val}</div>
                  <div className="text-[10px] text-white/70 uppercase tracking-widest font-bold">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tipuri de riscuri */}
      <section className="py-24 md:py-32 bg-slate-900" aria-labelledby="cyber-risks-title">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-14">
            <h2 id="cyber-risks-title" className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-6">{x.risksTitle}</h2>
            <p className="text-lg text-white/75 leading-relaxed">{x.risksLead}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {x.risks.map((r, i) => {
              const Icon = riskIcons[i];
              return (
                <div key={r.title} className="cyber-risk-card bg-white/5 border border-white/10 p-7 rounded-2xl hover:bg-white/10 hover:border-primary/40 transition-colors">
                  <div className="cyber-icon-tile mb-6" aria-hidden="true"><Icon /></div>
                  <h3 className="text-lg font-bold text-white mb-2">{r.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">{r.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ce poate acoperi */}
      <section className="py-24 md:py-32 bg-white" aria-labelledby="cyber-cover-title">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-14">
            <h2 id="cyber-cover-title" className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6">
              {x.coverTitle}
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">{x.coverLead}</p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            {x.coverGroups.map((g) => (
              <div key={g.title} className="bg-slate-50 border border-slate-200 rounded-2xl p-8">
                <h3 className="font-bold text-slate-900 text-xl mb-6 pb-4 border-b border-slate-200">{g.title}</h3>
                <div className="space-y-6">
                  {g.items.map((it) => (
                    <div key={it.title} className="flex gap-3">
                      <CheckCircle2 size={18} className="text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />
                      <div>
                        <h4 className="font-semibold text-slate-900 text-sm mb-1">{it.title}</h4>
                        <p className="text-slate-600 text-sm leading-relaxed">{it.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Primul răspuns */}
      <section className="py-24 md:py-32 bg-slate-900" aria-labelledby="cyber-response-title">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <img src={cyberImages.response} alt={x.responseAlt} width={1280} height={960} loading="lazy" decoding="async" className="w-full aspect-[4/3] object-cover rounded-2xl" />
          <div>
            <h2 id="cyber-response-title" className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-6">{x.responseTitle}</h2>
            <p className="text-lg text-white/75 leading-relaxed mb-10">{x.responseLead}</p>
            <ol className="space-y-7">
              {x.responseSteps.map((s, i) => (
                <li key={s.title} className="flex gap-5">
                  <span className="flex-none w-10 h-10 rounded-full bg-primary text-white font-bold grid place-items-center" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3 className="font-bold text-white mb-1">{s.title}</h3>
                    <p className="text-white/70 text-sm leading-relaxed">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Excluderi */}
      <section className="py-24 md:py-32 bg-slate-50" aria-labelledby="cyber-excl-title">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-14">
            <h2 id="cyber-excl-title" className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6">{x.exclTitle}</h2>
            <p className="text-lg text-slate-600 leading-relaxed">{x.exclLead}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
            {x.exclusions.map((e) => (
              <div key={e.title} className="flex gap-3 border-b border-slate-200 pb-6">
                <XCircle size={20} className="text-slate-500 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">{e.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{e.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cazuri */}
      <section className="py-24 md:py-32 bg-white" aria-labelledby="cyber-cases-title">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-14">
            <h2 id="cyber-cases-title" className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6">{x.casesTitle}</h2>
            <p className="text-lg text-slate-600 leading-relaxed">{x.casesLead}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {x.cases.map((k, i) => (
              <motion.article
                key={k.title}
                {...reveal(i % 3)}
                className="group flex flex-col bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden transition-[box-shadow,border-color] duration-300 hover:shadow-xl hover:border-primary/30"
              >
                <div className="overflow-hidden">
                  <img src={caseImages[i]} alt={caseAlts[lang][i]} width={1280} height={720} loading="lazy" decoding="async" className="w-full aspect-[16/9] object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
                </div>
                <div className="p-7 flex flex-col gap-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-primary">{k.sector}</span>
                  <h3 className="text-xl font-bold text-slate-900">{k.title}</h3>
                  <p className="text-slate-700 text-sm leading-relaxed">{k.story}</p>
                  <p className="text-slate-600 text-sm leading-relaxed border-l-2 border-primary pl-4">{k.response}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Cine are nevoie */}
      <section className="py-24 md:py-32 bg-slate-50" aria-labelledby="cyber-who-title">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[2fr_3fr] gap-12 lg:gap-16 items-start">
          <div className="lg:sticky lg:top-36">
            <h2 id="cyber-who-title" className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6">{x.whoTitle}</h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">{x.whoLead}</p>
            <img src={cyberImages.clinic} alt={x.whoAlt} width={1280} height={960} loading="lazy" decoding="async" className="w-full aspect-[4/3] object-cover rounded-2xl" />
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {x.who.map((w, i) => (
              <motion.div
                key={w.title}
                {...reveal(i % 2)}
                className="group flex gap-4 bg-white border border-slate-200 rounded-2xl p-5 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-primary/40 motion-reduce:hover:translate-y-0"
              >
                <div className="flex-none w-16 h-16 rounded-xl overflow-hidden ring-1 ring-slate-200">
                  <img src={whoImages[i]} alt="" aria-hidden="true" width={320} height={320} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-slate-900 mb-1.5 transition-colors group-hover:text-red-700">{w.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{w.text}</p>
                  {i === 1 && <a href={localizedPath('/servicii/asigurare-raspundere-profesionala', lang)} className="inline-block mt-3 text-sm font-semibold text-red-700 no-underline hover:text-red-900">{x.whoLink}</a>}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Prevenire */}
      <section className="py-24 md:py-32 bg-white" aria-labelledby="cyber-services-title">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-14">
            <h2 id="cyber-services-title" className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6">{x.servicesTitle}</h2>
            <p className="text-lg text-slate-600 leading-relaxed">{x.servicesLead}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {x.services.map((s) => (
              <div key={s.title} className="border-t-2 border-primary pt-5">
                <h3 className="font-bold text-slate-900 mb-2">{s.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{s.text}</p>
              </div>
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
