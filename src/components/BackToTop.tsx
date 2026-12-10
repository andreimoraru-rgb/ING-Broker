// 10.12.2026: butonul „Sus”, la cererea lui Andrei: nu mai e rotund. Plăcuță verticală cu colțuri de 4px,
// săgeată în sus și o bară roșie care arată cât din pagină a fost citit.
import React from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import type { Language } from '../translations';

export const BackToTop: React.FC<{ lang: Language; visible: boolean }> = ({ lang, visible }) => {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });
  const label = lang === 'ro' ? 'Înapoi sus' : lang === 'ru' ? 'Наверх' : 'Back to top';
  return (
    <motion.button
      type="button"
      aria-label={label}
      title={label}
      initial={false}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 16, pointerEvents: visible ? 'auto' : 'none' }}
      transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })}
      className="group fixed bottom-8 right-8 z-50 flex h-16 w-12 flex-col items-center justify-center gap-1 overflow-hidden rounded border border-gray-200 bg-white text-secondary shadow-lg transition-colors duration-300 hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <ArrowUp size={18} strokeWidth={2.2} className="transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
      <span className="font-display text-[9px] font-bold uppercase tracking-[0.18em]" aria-hidden="true">{lang === 'ro' ? 'Sus' : lang === 'ru' ? 'Вверх' : 'Top'}</span>
      <motion.span aria-hidden="true" className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-primary" style={{ scaleX: reduce ? scrollYProgress : fill }} />
    </motion.button>
  );
};
