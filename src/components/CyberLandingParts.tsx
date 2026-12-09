// 09.12.2026: piese animate ale landingului cyber. Fără iconițe clasice (scut, cheie, plic):
// vizualurile sunt interfețe mici construite în cod, plus fotografii reale.
import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { CyberItem, CyberLandingUi } from '../data/cyberCoverageContent';

const ease = [0.22, 1, 0.36, 1] as const;

/** Consola de incident din hero: rândurile apar unul câte unul, apoi ciclul reîncepe. */
export const HeroConsole: React.FC<{ ui: CyberLandingUi }> = ({ ui }) => {
  const reduce = useReducedMotion();
  const total = ui.console.length;
  const [shown, setShown] = useState(reduce ? total : 1);
  useEffect(() => {
    if (reduce) { setShown(total); return; }
    // un rând nou la 1,4 s; după ultimul rând, o pauză și reluare
    const id = window.setInterval(() => setShown((n) => (n >= total + 2 ? 1 : n + 1)), 1400);
    return () => window.clearInterval(id);
  }, [reduce, total]);
  const visible = Math.min(shown, total);
  const done = visible === total;
  return (
    <div className="cy-console" role="img" aria-label={`${ui.consoleTitle}. ${ui.consoleBadge}.`}>
      <div className="cy-console__bar">
        <span className="cy-console__dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="cy-console__title">{ui.consoleTitle}</span>
        <span className={`cy-console__status ${done ? 'is-done' : ''}`}>{ui.consoleStatus}</span>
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

/** Tab-uri cu tipurile de risc: fotografie, alertă animată și text. Se schimbă singure până la primul clic. */
export const RiskTabs: React.FC<{ risks: CyberItem[]; ui: CyberLandingUi; images: string[]; label: string }> = ({ risks, ui, images, label }) => {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(!reduce);
  useEffect(() => {
    if (!auto || reduce) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % risks.length), 5200);
    return () => window.clearInterval(id);
  }, [auto, reduce, risks.length]);
  const pick = (i: number) => { setAuto(false); setActive(i); };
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
              if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
              const next = (active + (e.key === 'ArrowRight' ? 1 : risks.length - 1)) % risks.length;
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
              width={1920}
              height={1280}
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
          {auto && !reduce && <span key={`bar-${active}`} className="cy-tabs__timer" aria-hidden="true" />}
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
  if (kind === 'loss') return (
    <div className="cy-mini cy-mini--bars" aria-hidden="true">
      {[62, 70, 66, 74, 18, 12, 40, 68].map((h, i) => <span key={i} style={{ '--h': `${h}%`, '--d': `${i * 90}ms` } as React.CSSProperties} className={i === 4 || i === 5 ? 'is-down' : ''} />)}
    </div>
  );
  if (kind === 'response') return (
    <div className="cy-mini cy-mini--rings" aria-hidden="true">
      <span /><span /><span /><b>24/7</b>
    </div>
  );
  return (
    <div className="cy-mini cy-mini--doc" aria-hidden="true">
      <span /><span className="is-mark" /><span /><span className="is-short" />
    </div>
  );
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
