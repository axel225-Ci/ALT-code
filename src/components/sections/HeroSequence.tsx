import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AltCodeMark } from '../common/AltCodeLogo';
import { useLanguage } from '../../context/LanguageContext';

interface PhaseData {
  verbEn: string;
  verbFr: string;
  accentEn: string;
  accentFr: string;
  taglineEn: string;
  taglineFr: string;
  color: string;
}

const PHASES: PhaseData[] = [
  {
    verbEn: 'ARCHITECT',
    verbFr: 'CONCEVONS',
    accentEn: '& BUILD',
    accentFr: '& BÂTISSONS',
    taglineEn: 'DIGITAL EXPERIENCES.',
    taglineFr: 'PRODUITS DIGITAUX.',
    color: '#0066ff',
  },
  {
    verbEn: 'DESIGN',
    verbFr: 'DESIGNONS',
    accentEn: '& REFINE',
    accentFr: '& AFFINONS',
    taglineEn: 'HIGH-CRAFT SYSTEMS.',
    taglineFr: 'SYSTÈMES SUR-MESURE.',
    color: '#38bdf8',
  },
  {
    verbEn: 'ENGINEER',
    verbFr: 'INGÉNIONS',
    accentEn: '& OPTIMIZE',
    accentFr: '& DÉPLOYONS',
    taglineEn: 'RESILIENT PLATFORMS.',
    taglineFr: 'PLATEFORMES ROBUSTES.',
    color: '#10b981',
  },
  {
    verbEn: 'BUILD',
    verbFr: 'BÂTISSONS',
    accentEn: '& DELIVER',
    accentFr: '& PROPULSONS',
    taglineEn: 'THAT MATTER.',
    taglineFr: 'D’EXCEPTION.',
    color: '#0066ff',
  },
];

export const HeroSequence: React.FC = () => {
  const { isFrench } = useLanguage();
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    // Slow, cinematic rhythm (~4.4s per phase)
    const timer = setInterval(() => {
      setPhaseIndex((prev) => (prev + 1) % PHASES.length);
    }, 4400);

    return () => clearInterval(timer);
  }, [isPaused]);

  const current = PHASES[phaseIndex];
  const verb = isFrench ? current.verbFr : current.verbEn;
  const prefix = isFrench ? 'NOUS' : 'WE';
  const accent = isFrench ? current.accentFr : current.accentEn;
  const tagline = isFrench ? current.taglineFr : current.taglineEn;

  return (
    <div
      className="w-full select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      id="hero-wow-sequence"
    >
      {/* Dynamic Kinetic Row 1: WE [VERB] & BUILD */}
      <div className="overflow-hidden pb-1">
        <div className="text-mobile-hero sm:text-fluid-hero font-display font-extrabold uppercase text-[#0a0b0e] dark:text-white flex flex-wrap items-baseline gap-x-2.5 sm:gap-x-6 lg:gap-x-8">
          <span className="shrink-0">{prefix}</span>

          {/* Morphing Animated Verb with Masked Slice */}
          <div className="relative inline-block overflow-hidden min-w-[4.5ch] sm:min-w-[7ch]">
            <AnimatePresence mode="wait">
              <motion.span
                key={`${phaseIndex}-${verb}`}
                initial={{ y: '110%', opacity: 0, filter: 'blur(6px)', scale: 0.96 }}
                animate={{ y: '0%', opacity: 1, filter: 'blur(0px)', scale: 1 }}
                exit={{ y: '-110%', opacity: 0, filter: 'blur(4px)', scale: 1.02 }}
                transition={{
                  duration: 0.75,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block text-[#0066ff] dark:text-[#3385ff] will-change-transform"
                style={{ textShadow: '0 0 40px rgba(0, 102, 255, 0.25)' }}
              >
                {verb}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Connected Secondary Phrase */}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0a0b0e] via-[#0a0b0e]/70 to-[#0a0b0e]/40 dark:from-white dark:via-white/80 dark:to-white/40 hidden sm:inline-block">
            {accent}
          </span>
        </div>
      </div>

      {/* Row 2: ALT-code Mark + Digital Experiences / Products */}
      <div className="overflow-hidden pt-1.5 sm:pt-3 lg:pt-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="text-mobile-hero sm:text-fluid-hero font-display font-extrabold uppercase text-[#0a0b0e] dark:text-white flex items-center gap-2 sm:gap-4 lg:gap-5 flex-wrap"
        >
          {/* Integrated Interactive Brand Mark with Autonomous Motion */}
          <div
            className="inline-flex items-center justify-center p-1.5 sm:p-3 rounded-xl sm:rounded-3xl bg-black/[0.04] dark:bg-white/[0.05] border border-black/10 dark:border-white/10 backdrop-blur-md shadow-sm group hover:border-[#0066ff]/50 transition-colors shrink-0"
            data-cursor="logo"
            data-cursor-label="ALT"
          >
            <div className="sm:hidden">
              <AltCodeMark size={30} variant="hero" showGlow animated />
            </div>
            <div className="hidden sm:block">
              <AltCodeMark size={46} variant="hero" showGlow animated />
            </div>
          </div>

          <span className="text-[#0a0b0e] dark:text-white">
            {isFrench ? 'PRODUITS' : 'DIGITAL'}
          </span>

          <span className="italic font-light text-neutral-800 dark:text-white/85">
            {isFrench ? 'DIGITAUX' : 'EXPERIENCES'}
          </span>
        </motion.div>
      </div>

      {/* Row 3: Tagline Statement with Changing Climax */}
      <div className="overflow-hidden pt-1.5 sm:pt-3 lg:pt-4">
        <div className="text-mobile-hero sm:text-fluid-hero font-display font-extrabold uppercase tracking-tighter text-[#0a0b0e]/95 dark:text-white/95">
          <AnimatePresence mode="wait">
            <motion.span
              key={`tagline-${phaseIndex}-${tagline}`}
              initial={{ y: '100%', opacity: 0, filter: 'blur(4px)' }}
              animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
              exit={{ y: '-80%', opacity: 0, filter: 'blur(4px)' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="inline-block"
            >
              {tagline.slice(0, -1)}
              <span className="text-[#0066ff]">.</span>
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      {/* Subtle Interactive Phase Indicators (Control Dots) */}
      <div className="flex items-center gap-1.5 sm:gap-2 pt-4 sm:pt-6">
        {PHASES.map((p, idx) => {
          const isActive = idx === phaseIndex;
          const label = isFrench ? p.verbFr : p.verbEn;

          return (
            <button
              key={idx}
              onClick={() => setPhaseIndex(idx)}
              className={`group flex items-center gap-2 py-1.5 px-3 rounded-full text-[11px] font-mono uppercase tracking-wider transition-all duration-300 ${
                isActive
                  ? 'bg-black/10 dark:bg-white/15 text-[#0066ff] dark:text-[#38bdf8] font-bold border border-[#0066ff]/40 shadow-sm'
                  : 'text-neutral-500 dark:text-[#8e92a4] hover:text-black dark:hover:text-white opacity-60 hover:opacity-100'
              }`}
              aria-label={`Aller à la phase ${label}`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  isActive ? 'bg-[#0066ff] scale-125' : 'bg-neutral-400 dark:bg-white/40'
                }`}
              />
              <span className="hidden sm:inline">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
