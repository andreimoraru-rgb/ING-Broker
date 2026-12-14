// 09.12.2026: piese animate ale landingului cyber. Fără iconițe clasice (scut, cheie, plic):
// vizualurile sunt interfețe mici construite în cod, plus fotografii reale.
import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { Plus } from 'lucide-react';
import type { CyberItem, CyberLandingUi, CyberQa } from '../data/cyberCoverageContent';

const ease = [0.22, 1, 0.36, 1] as const;

/** Consola ilustrativă de incident din hero: rândurile se evidențiază o singură dată. */
export const HeroConsole: React.FC<{ ui: CyberLandingUi }> = ({ ui }) => {
  const reduce = useReducedMotion();
  const total = ui.console.length;
  const [shown, setShown] = useState(reduce ? total : 1);
  useEffect(() => {
    if (reduce) { setShown(total); return; }
    // Evidențiere graduală, fără repetare automată.
    const timers = Array.from({ length: total - 1 }, (_, i) => window.setTimeout(() => setShown(i + 2), (i + 1) * 1100));
    return () => timers.forEach(window.clearTimeout);
  }, [reduce, total]);
  const visible = Math.min(shown, total);
  const done = visible === total;
  return (
    <div className="cy-console" role="img" aria-label={`${ui.consoleTitle}. ${ui.consoleBadge}.`}>
      <div className="cy-console__bar">
        <span className="cy-console__dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="cy-console__title">{ui.consoleTitle}</span>
        <span className={`cy-console__status ${done ? 'is-done' : ''}`}>{done ? ui.consoleBadge : ui.consoleStatus}</span>
      </div>
      <ol className="cy-console__log" aria-hidden="true">
        {ui.console.map(([time, text], i) => (
          <li key={time} className={`${i < visible ? 'is-on' : ''} ${i === 0 ? 'is-alert' : ''} ${i === total - 1 ? 'is-ok' : ''}`}>
            <span className="cy-console__time">{time}</span>
            <span>{text}</span>
          </li>
        ))}
      </ol>
      <div className="cy-console__foot">
        <span className="cy-console__badge">{ui.consoleBadge}</span>
        <span className="cy-console__progress" aria-hidden="true"><span style={{ transform: `scaleX(${visible / total})` }} /></span>
      </div>
    </div>
  );
};

/** Tab-uri cu tipurile de risc: fotografie, alertă și text. Se schimbă doar la interacțiunea vizitatorului. */
export const RiskTabs: React.FC<{ risks: CyberItem[]; ui: CyberLandingUi; images: string[]; label: string }> = ({ risks, ui, images, label }) => {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const pick = (i: number) => setActive(i);
  const listRef = useRef<HTMLDivElement>(null);
  // pe mobil lista se derulează orizontal: aducem tab-ul activ în vedere, fără să mișcăm pagina
  useEffect(() => {
    const list = listRef.current, tab = list?.children[active] as HTMLElement | undefined;
    if (list && tab && list.scrollWidth > list.clientWidth) list.scrollTo({ left: tab.offsetLeft - 20, behavior: reduce ? 'auto' : 'smooth' });
  }, [active, reduce]);
  const r = risks[active];
  return (
    <div className="cy-tabs">
      <div ref={listRef} className="cy-tabs__list" role="tablist" aria-label={label}>
        {risks.map((it, i) => (
          <button
            key={it.title}
            type="button"
            role="tab"
            id={`cy-tab-${i}`}
            aria-selected={i === active}
            aria-controls="cy-tab-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => pick(i)}
            onKeyDown={(e) => {
              if (!['ArrowRight','ArrowLeft','ArrowDown','ArrowUp','Home','End'].includes(e.key)) return;
              e.preventDefault();
              const next = e.key === 'Home' ? 0 : e.key === 'End' ? risks.length - 1 : (active + (['ArrowRight','ArrowDown'].includes(e.key) ? 1 : risks.length - 1)) % risks.length;
              pick(next);
              document.getElementById(`cy-tab-${next}`)?.focus({ preventScroll: true });
            }}
            className={`cy-tabs__tab ${i === active ? 'is-active' : ''}`}
          >
            {it.title}
          </button>
        ))}
      </div>
      <div className="cy-tabs__panel" role="tabpanel" id="cy-tab-panel" aria-labelledby={`cy-tab-${active}`}>
        <div className="cy-tabs__media">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.img
              key={images[active]}
              src={images[active]}
              alt={ui.riskImageAlt[active]}
              width={1280}
              height={853}
              loading="lazy"
              decoding="async"
              initial={reduce ? false : { opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease }}
            />
          </AnimatePresence>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              className="cy-alert"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, delay: reduce ? 0 : 0.25, ease }}
            >
              <span className="cy-alert__pulse" aria-hidden="true" />
              <span className="cy-alert__label">{ui.alertLabel}</span>
              <span className="cy-alert__text">{ui.alerts[active]}</span>
            </motion.div>
          </AnimatePresence>

        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            className="cy-tabs__copy"
            initial={reduce ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.4, ease }}
          >
            <span className="cy-tabs__count">{String(active + 1).padStart(2, '0')} / {String(risks.length).padStart(2, '0')}</span>
            <h3>{r.title}</h3>
            <p>{r.text}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

/** Mini-vizualuri animate pentru cele trei părți ale poliței. */
export const MiniVisual: React.FC<{ kind: 'liability' | 'loss' | 'response' }> = ({ kind }) => {
  return <div className={`cy-product-visual cy-product-visual--${kind}`} aria-hidden="true"><img src={`/images/cyber-premium/${kind}.webp`} alt="" width={520} height={520} loading="lazy" decoding="async" /></div>;
};

/** Bandă derulantă cu sectoarele; se oprește la hover și când utilizatorul cere mișcare redusă. */
export const SectorMarquee: React.FC<{ items: string[]; label: string }> = ({ items, label }) => (
  <div className="cy-marquee" aria-label={label}>
    <ul className="sr-only">{items.map((t) => <li key={t}>{t}</li>)}</ul>
    <div className="cy-marquee__track" aria-hidden="true">
      {[...items, ...items].map((t, i) => <span key={i}>{t}</span>)}
    </div>
  </div>
);

/** Fiecare propoziție începe pe rând nou: nu rămâne niciun cuvânt singur după punct, la capăt de rând. */
export const Sentences: React.FC<{ text: string }> = ({ text }) => (
  <>{text.split(/(?<=[.!?])\s+(?=[A-ZĂÂÎȘȚА-ЯЁ0-9])/u).map((s, i) => <span key={i} className="cy-sentence">{s}</span>)}</>
);

/** Întrebări frecvente în carduri individuale; răspunsurile rămân în DOM. */
export const CyFaq: React.FC<{ title: string; lead: string; items: CyberQa[] }> = ({ title, lead, items }) => {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="cy-faq" aria-labelledby="cyber-faq-title">
      <div className="cy-faq__grid">
        <div className="cy-faq__intro">
          <h2 id="cyber-faq-title">{title}</h2>
          <p><Sentences text={lead} /></p>
        </div>
        <div className="cy-faq__list">
          {items.map((f, i) => (
            <div key={f.q} className={`cy-faq__item ${open === i ? 'is-open' : ''}`}>
              <h3>
                <button
                  type="button"
                  id={`cyber-question-${i}`}
                  className="cyber-faq__question"
                  aria-expanded={open === i}
                  aria-controls={`cyber-answer-${i}`}
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  <span>{f.q}</span>
                  <span className="cy-faq__icon" aria-hidden="true"><Plus size={17} strokeWidth={1.65} /></span>
                </button>
              </h3>
              <div id={`cyber-answer-${i}`} role="region" aria-labelledby={`cyber-question-${i}`} aria-hidden={open !== i} className="cy-faq__answer">
                <div className="cy-faq__answer-inner"><p><Sentences text={f.a} /></p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Word: React.FC<{ word: string; progress: MotionValue<number>; range: [number, number] }> = ({ word, progress, range }) => {
  const opacity = useTransform(progress, range, [0.78, 1]);
  return <motion.span style={{ opacity }}>{word} </motion.span>;
};

/** Bandă foto care se deschide pe tot ecranul la derulare; textul se aprinde cuvânt cu cuvânt. */
export const BreachBand: React.FC<{ text: string; image: string; alt: string }> = ({ text, image, alt }) => {
  const ref = React.useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const inset = useTransform(scrollYProgress, [0, 0.35], ['8%', '0%']);
  const radius = useTransform(scrollYProgress, [0, 0.35], [8, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);
  const { scrollYProgress: words } = useScroll({ target: ref, offset: ['start 70%', 'center 45%'] });
  // fiecare propoziție pe rândul ei; cuvintele se aprind în ordine, de la prima la ultima propoziție
  const sentences = text.split(/(?<=[.!?])\s+/).map((s) => s.split(' '));
  const total = sentences.reduce((n, s) => n + s.length, 0);
  let k = 0;
  return (
    <section ref={ref} className="cy-band" aria-label={text}>
      <motion.div className="cy-band__frame" style={reduce ? undefined : { marginInline: inset, borderRadius: radius }}>
        <motion.img src={image} alt={alt} width={1280} height={720} loading="lazy" decoding="async" style={reduce ? undefined : { scale }} />
        <p className="cy-band__text" aria-hidden="true">
          {sentences.map((s, si) => (
            <span key={si} className="cy-sentence">
              {reduce ? s.join(' ') : s.map((w) => { const i = k++; return <Word key={i} word={w} progress={words} range={[i / total, (i + 1) / total]} />; })}
            </span>
          ))}
        </p>
      </motion.div>
    </section>
  );
};

/** Lumina care urmărește cursorul pe cardurile marcate cu .cy-spot (doar pe dispozitive cu mouse). */
export const useSpotlight = () => {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return;
    const move = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.('.cy-spot') as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);
};
