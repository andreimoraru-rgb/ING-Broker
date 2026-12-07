import React, { useState, useEffect } from 'react';
import { translations, Language } from '../translations';
import { SEO } from '../components/SEO';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, ArrowLeft, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { localizedPath } from '../utils/localizedRoutes';

// Secțiunea care leagă subpagina /reinsurance/london-market (05.12.2026).
// Formulări aliniate cu pagina londoneză: plasare prin Gallagher Specialty, fără acces direct la Lloyd's.
const londonMarket: Record<Language, { eyebrow: string; title: string; text: string; lines: string[]; cta: string }> = {
  ro: {
    eyebrow: 'Riscuri speciale · Piața londoneză',
    title: 'Când piața locală nu are capacitate',
    text: 'Pentru proiecte CAR/EAR, riscuri cyber, energie și alte riscuri mari, plasăm acoperirea și în piața de asigurări din Londra, prin partenerul Gallagher Specialty. ING Broker rămâne interlocutorul tău de la dosar până la daună.',
    lines: ['Construcții și montaj CAR/EAR', 'Asigurare cyber', 'Energie și proprietăți mari'],
    cta: 'Vezi riscurile speciale',
  },
  ru: {
    eyebrow: 'Особые риски · Лондонский рынок',
    title: 'Когда у местного рынка нет емкости',
    text: 'Для проектов CAR/EAR, киберрисков, энергетики и других крупных рисков мы размещаем покрытие и на лондонском страховом рынке через партнера Gallagher Specialty. ING Broker остается вашим контактом от досье до убытка.',
    lines: ['Строительство и монтаж CAR/EAR', 'Киберстрахование', 'Энергетика и крупное имущество'],
    cta: 'Смотреть особые риски',
  },
  en: {
    eyebrow: 'Specialty risks · London market',
    title: 'When the local market lacks capacity',
    text: 'For CAR/EAR projects, cyber, energy and other large risks, we also place cover in the London insurance market through our partner Gallagher Specialty. ING Broker stays your contact from the file to the claim.',
    lines: ['CAR/EAR construction and erection', 'Cyber insurance', 'Energy and large property'],
    cta: 'See specialty risks',
  },
};

interface ReinsurancePageProps {
  lang: Language;
}

export const ReinsurancePage: React.FC<ReinsurancePageProps> = ({ lang }) => {
  const t = translations[lang].reinsurance;
  const seo = translations[lang].seo.reinsurance;
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeFaqIdx, setActiveFaqIdx] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "name": seo.title,
        "description": seo.description,
        "provider": {
          "@type": "Organization",
          "name": "Insurance ING Broker SRL"
        }
      },
      {
        "@type": "FAQPage",
        "mainEntity": t.faq?.items.map(item => ({
          "@type": "Question",
          "name": item.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": item.a
          }
        })) || []
      }
    ]
  };

  return (
    <main className="bg-gray-50 min-h-screen">
      <SEO 
        title={seo.title} 
        description={seo.description} 
        lang={lang} 
        schema={schema}
      />

      {/* Back Button */}
      {/* Apare după derulare: în hero acoperea titlul pe ecranele sub ~1500px lățime. */}
      <div className={`fixed top-32 left-6 md:left-12 z-50 transition-opacity duration-300 ${isScrolled ? 'opacity-100' : 'opacity-0 invisible pointer-events-none'}`}>
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/')}
          className={`flex items-center gap-4 px-6 py-3 backdrop-blur-md border rounded-none text-[10px] font-bold uppercase tracking-[0.2em] transition-all shadow-lg hover:shadow-xl group ${
            isScrolled 
              ? 'bg-white border-gray-200 text-secondary hover:bg-gray-50' 
              : 'bg-white/10 hover:bg-white/20 border-white/20 text-white'
          }`}
        >
          <div className={`p-1 group-hover:-translate-x-1 transition-transform ${
            isScrolled ? 'text-primary' : 'text-primary'
          }`}>
            <ArrowLeft size={16} strokeWidth={3} />
          </div>
          <span>
            {lang === 'ro' ? 'Înapoi la Acasă' : lang === 'ru' ? 'Назад на Главную' : 'Back to Home'}
          </span>
        </motion.button>
      </div>
      
      {/* Full-screen Hero Section */}
      {/* Înălțime după conținut: titlul, textul și butonul încap în primul ecran și pe monitoare joase. */}
      <section className="relative min-h-[100svh] flex items-center pt-32 pb-16 md:pt-36 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/optimized-20261121-v1/reinsurance-4.webp"
            alt="Reinsurance" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-[#0a192f]/50 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/20 to-transparent opacity-70" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-5xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="h-px w-12 bg-primary" />
              <span className="text-[10px] font-display font-bold uppercase tracking-[0.4em] text-white/60">
                {lang === 'ro' ? 'Reasigurare Globală' : lang === 'ru' ? 'Глобальное Перестрахование' : 'Global Reinsurance'}
              </span>
            </motion.div>

            {/* Titlul crește cu lățimea și înălțimea ecranului (72px la minim, 128px la maxim), ca să încapă tot în primul ecran. */}
            <h1 className="text-5xl md:text-[clamp(4.5rem,min(7.2vw,13vh),8rem)] font-heading font-bold text-white tracking-tighter mb-6 leading-[0.9]">
              {t.title} <br />
              <span className="text-primary italic font-serif normal-case">{t.titleItalic}</span>
            </h1>
            <p className="text-lg md:text-xl md:[@media(min-height:900px)]:text-2xl text-white/75 font-display font-light leading-relaxed mb-10 max-w-2xl">
              {t.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <motion.button 
                onClick={() => navigate('/contact')}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="px-12 py-5 bg-primary text-white font-display font-bold uppercase text-[10px] tracking-[0.3em] transition-all shadow-xl shadow-primary/20 hover:bg-primary-dark"
              >
                {t.cta1}
              </motion.button>
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {t.lines.map((line, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                whileHover={{ y: -8, scale: 1.015 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                onClick={() => {
                  if (line.link && line.link !== '#') {
                    if (line.link.startsWith('http')) {
                      window.open(line.link, '_blank');
                    } else {
                      navigate(line.link);
                    }
                  } else {
                    navigate(`/product/reinsurance/${line.id}`);
                  }
                }}
                className="group bg-white border border-gray-100 overflow-hidden flex flex-col h-full transition-all duration-500 hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.08)] z-10 cursor-pointer"
              >
                <div className="relative h-80 overflow-hidden">
                  <img 
                    src={line.image} 
                    alt={line.title} 
                    className="w-full h-full object-cover transition-all duration-1000 ease-out group-hover:scale-110 group-hover:brightness-110"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute top-6 left-6">
                    <span className="px-4 py-1.5 bg-white/90 backdrop-blur-md text-secondary text-[9px] font-bold uppercase tracking-[0.2em] shadow-sm">
                      REINSURANCE
                    </span>
                  </div>
                </div>
                <div className="p-12 flex flex-col flex-grow">
                  <h3 className="text-4xl font-bold text-secondary tracking-tighter group-hover:text-primary transition-colors duration-300 mb-6 leading-[0.9]">{line.title}</h3>
                  <p className="text-gray-600 font-light leading-relaxed mb-10 flex-grow text-lg">{line.desc}</p>
                  <div className="mt-auto pt-6 border-t border-gray-100">
                     <span className="inline-flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.3em] text-secondary group-hover:text-primary transition-colors">
                      {lang === 'ro' ? 'AFLĂ MAI MULTE' : lang === 'ru' ? 'УЗНАТЬ БОЛЬШЕ' : 'LEARN MORE'}
                      <div className="w-10 h-[1px] bg-primary group-hover:w-16 transition-all duration-500" />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Riscuri speciale și piața londoneză: subpagina /reinsurance/london-market */}
      <section className="bg-[#f6f9fb] border-t border-gray-100" aria-labelledby="reins-london-title">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[260px] lg:min-h-[520px] overflow-hidden">
            <img
              src="/images/london-20261206/city-of-london.webp"
              width={1194}
              height={652}
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
            {/* Trecere lină din imagine în fundalul deschis al textului, ca pe hero-ul subpaginii */}
            <div className="hidden lg:block absolute inset-y-0 right-0 w-1/4 bg-gradient-to-r from-transparent to-[#f6f9fb]" aria-hidden="true" />
            <div className="lg:hidden absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-[#f6f9fb]" aria-hidden="true" />
          </div>
          <div className="px-6 py-16 md:px-16 md:py-24 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px w-12 bg-primary" />
              <span className="text-[10px] font-display font-bold uppercase tracking-[0.3em] text-primary">
                {londonMarket[lang].eyebrow}
              </span>
            </div>
            <h2 id="reins-london-title" className="text-4xl md:text-5xl font-bold text-secondary tracking-tighter leading-[0.95] mb-8">
              {londonMarket[lang].title}
            </h2>
            <p className="text-lg text-gray-600 font-light leading-relaxed mb-10 max-w-xl">
              {londonMarket[lang].text}
            </p>
            <ul className="mb-12 space-y-3">
              {londonMarket[lang].lines.map(line => (
                <li key={line} className="flex items-center gap-4 text-secondary text-base">
                  <span className="w-2 h-2 bg-primary shrink-0" aria-hidden="true" />
                  {line}
                </li>
              ))}
            </ul>
            <a
              href={localizedPath('/reinsurance/london-market', lang)}
              className="self-start inline-flex items-center gap-4 px-10 py-5 bg-primary text-white font-display font-bold uppercase text-[10px] tracking-[0.3em] no-underline transition-colors hover:bg-secondary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
            >
              {londonMarket[lang].cta}
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-secondary tracking-tighter mb-6">
              {t.faq?.title || 'FAQ'}
            </h2>
          </div>
          <div className="space-y-4">
            {t.faq?.items.map((item, i) => (
              <div key={i} className={`border-b border-gray-100 transition-all duration-500 ${activeFaqIdx === i ? 'bg-white px-4 -mx-4 shadow-inner rounded-xl' : 'hover:bg-white/50'}`}>
                <button 
                  onClick={() => setActiveFaqIdx(activeFaqIdx === i ? null : i)}
                  className="w-full py-7 flex justify-between items-center text-left group"
                >
                  <span className={`text-lg font-bold tracking-tight transition-all duration-500 ${activeFaqIdx === i ? 'text-primary translate-x-4' : 'text-secondary group-hover:text-primary group-hover:translate-x-2'}`}>
                    {item.q}
                  </span>
                  <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-500 ${activeFaqIdx === i ? 'bg-primary border-primary text-white rotate-180 shadow-lg shadow-primary/30' : 'border-gray-200 text-gray-400 group-hover:border-primary group-hover:text-primary'}`}>
                    <ChevronDown size={16} />
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {activeFaqIdx === i && (
                    <motion.div 
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ 
                        height: 'auto', 
                        opacity: 1,
                        transition: {
                          height: { duration: 0.5, ease: [0.04, 0.62, 0.23, 0.98] },
                          opacity: { duration: 0.3, delay: 0.1 }
                        }
                      }}
                      exit={{ 
                        height: 0, 
                        opacity: 0,
                        transition: {
                          height: { duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] },
                          opacity: { duration: 0.2 }
                        }
                      }}
                      className="overflow-hidden"
                    >
                      <div className={`pb-8 text-gray-500 leading-relaxed font-light max-w-3xl transition-all duration-700 ${activeFaqIdx === i ? 'translate-x-2' : ''}`}>
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-secondary tracking-tighter mb-16">
            {lang === 'ro' ? 'Organizații și resurse publice' : lang === 'ru' ? 'Организации и открытые ресурсы' : 'Organisations and public resources'}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-center">
            {[
              { name: 'GALLAGHER', url: 'https://www.ajg.com/', img: '/gallagherre_horizontallarge-3d.png', scale: 'scale-[1.15]' },
              { name: 'RENOMIA', url: 'https://www.renomia.com/', img: '/renomia_black.webp', scale: 'scale-[1.05]' },
              { name: 'CEBA', url: '#', img: '/CEBA.jpg', scale: 'scale-[1.4]' },
              { name: 'EPIC', url: 'https://epicbrokers.com/', img: '/images/optimized-20261121-v1/epic.webp', scale: 'scale-[1.8]' },
              { name: 'HUB INTERNATIONAL', url: 'https://www.hubinternational.com/', img: '/HUB-Horizontal-Full-Color-Logo-Test.webp', scale: 'scale-100' },
              { name: 'LIBERTY MUTUAL', url: 'https://www.libertymutual.com/', img: '/Liberty_Mutual-Logo.wine.png', scale: 'scale-[2.8]' },
              { name: 'B&B', url: 'https://www.bbinsurance.com/', img: '/BB-Horizontal-Logo1-414x276.webp', scale: 'scale-[1.8]' },
              { name: 'HYLANT', url: 'https://www.hylant.com/', img: '/images/optimized-20261121-v1/hylant.webp', scale: 'scale-[1.8]' }
            ].map((partner, index) => (
              <motion.a
                key={index}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, borderColor: '#E31E24' }}
                className="flex items-center justify-center p-4 sm:p-6 bg-gray-50 border border-gray-100 rounded-xl hover:shadow-xl transition-all duration-300 grayscale hover:grayscale-0 h-32"
              >
                <img 
                  src={partner.img} 
                  alt={partner.name} 
                  className={`max-w-full h-full object-contain mix-blend-multiply ${partner.scale || ''} max-sm:scale-100`}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `https://placehold.co/400x200/f9fafb/111827?text=${encodeURIComponent(partner.name)}&font=Montserrat`;
                  }}
                />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-secondary tracking-tighter mb-12">
            {lang === 'ro' ? 'Discută cerințele programului de reasigurare' : lang === 'ru' ? 'Обсудить требования программы перестрахования' : 'Discuss reinsurance programme requirements'}
          </h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <motion.a 
              href="tel:+37369526003"
              whileHover={{ y: -8, scale: 1.05, boxShadow: "0 20px 40px -10px rgba(0,0,0,0.15)" }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-6 bg-gray-50 border border-gray-100 p-6 pr-12 rounded-xl hover:border-primary/30 transition-all duration-300 w-full md:w-auto group"
            >
              <div className="w-16 h-16 bg-white shadow-sm flex items-center justify-center rounded-lg group-hover:bg-primary transition-colors duration-300">
                <Phone className="text-primary group-hover:text-white transition-colors duration-300" size={28} />
              </div>
              <div className="text-left">
                <div className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">{lang === 'ro' ? 'Telefon' : lang === 'ru' ? 'Телефон' : 'Phone'}</div>
                <div className="font-bold text-2xl text-secondary group-hover:text-primary transition-colors">+373 69 526 003</div>
              </div>
            </motion.a>

            <motion.a 
              href="mailto:andrei.moraru@ingbroker.md"
              whileHover={{ y: -8, scale: 1.05, boxShadow: "0 20px 40px -10px rgba(0,0,0,0.15)" }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-6 bg-gray-50 border border-gray-100 p-6 pr-12 rounded-xl hover:border-primary/30 transition-all duration-300 w-full md:w-auto group"
            >
              <div className="w-16 h-16 bg-white shadow-sm flex items-center justify-center rounded-lg group-hover:bg-primary transition-colors duration-300">
                <Mail className="text-primary group-hover:text-white transition-colors duration-300" size={28} />
              </div>
              <div className="text-left min-w-0">
                <div className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">Email</div>
                <div className="font-bold text-2xl text-secondary group-hover:text-primary transition-colors break-all">andrei.moraru@ingbroker.md</div>
              </div>
            </motion.a>
          </div>
        </div>
      </section>


    </main>
  );
};

