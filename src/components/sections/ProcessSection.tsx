import React, { useState } from 'react';
import { getProcessSteps } from '../../data/process';
import { Clock, CheckCircle, ArrowRight, Layers, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';

export const ProcessSection: React.FC = () => {
  const { t, language, isFrench } = useLanguage();
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const steps = getProcessSteps(language);
  const activeStep = steps[activeStepIndex] || steps[0];

  return (
    <section
      id="process"
      className="relative py-14 sm:py-24 lg:py-36 bg-[#f6f7f9] dark:bg-[#08080a] border-t border-black/[0.08] dark:border-white/[0.08] transition-colors duration-300"
    >
      <div className="container-fluid">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 pb-8 sm:pb-16 border-b border-black/[0.08] dark:border-white/[0.08]">
          <div>
            <div className="flex items-center gap-2.5 sm:gap-3 mb-3 sm:mb-4">
              <span className="w-2 h-2 rounded-full bg-[#0066ff]" />
              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-[#8e92a4]">
                {t.process.sectionNumber}
              </span>
            </div>
            <h2 className="text-mobile-section-title sm:text-fluid-section-title font-display font-extrabold uppercase tracking-tighter text-[#0a0b0e] dark:text-white">
              {isFrench ? (
                <>
                  NOTRE <span className="text-[#0066ff]">MÉTHODE.</span>
                </>
              ) : (
                <>
                  HOW WE <span className="text-[#0066ff]">WORK.</span>
                </>
              )}
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-neutral-600 dark:text-[#8e92a4] text-xs sm:text-base leading-relaxed">
              {t.process.description}
            </p>
          </div>
        </div>

        {/* Step Progress Navigation Bar */}
        <div className="pt-6 sm:pt-12 pb-6 sm:pb-8">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-3">
            {steps.map((step, idx) => {
              const isCurrent = idx === activeStepIndex;
              const isPast = idx < activeStepIndex;

              return (
                <button
                  key={step.number}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`p-3 sm:p-4 rounded-xl sm:rounded-2xl text-left transition-all duration-300 border ${
                    isCurrent
                      ? 'bg-white dark:bg-[#101116] border-[#0066ff] shadow-lg shadow-[#0066ff]/15'
                      : 'bg-black/[0.02] dark:bg-white/[0.02] border-black/[0.06] dark:border-white/[0.06] hover:bg-black/[0.04] dark:hover:bg-white/[0.05] hover:border-black/10 dark:hover:border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                    <span
                      className={`text-xs font-mono font-bold ${
                        isCurrent ? 'text-[#0066ff]' : isPast ? 'text-emerald-500 dark:text-emerald-400' : 'text-neutral-400 dark:text-white/30'
                      }`}
                    >
                      {step.number}
                    </span>
                    {isPast ? (
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
                    ) : (
                      <span className="text-[10px] font-mono text-neutral-400 dark:text-white/30">{step.duration}</span>
                    )}
                  </div>
                  <div
                    className={`text-xs sm:text-base font-display font-bold uppercase tracking-tight line-clamp-1 sm:line-clamp-none ${
                      isCurrent ? 'text-[#0a0b0e] dark:text-white' : 'text-neutral-500 dark:text-[#8e92a4]'
                    }`}
                  >
                    {step.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Detailed Stage Visualizer */}
        <div className="mt-4 sm:mt-8 p-5 sm:p-14 rounded-2xl sm:rounded-3xl bg-white dark:bg-gradient-to-br dark:from-[#0f1015] dark:to-[#14151d] border border-black/[0.09] dark:border-white/[0.09] shadow-2xl relative overflow-hidden transition-colors">
          <div className="absolute top-0 right-0 p-6 sm:p-12 opacity-5 pointer-events-none select-none">
            <span className="font-display font-extrabold text-[24vw] sm:text-[18vw] text-black dark:text-white leading-none">
              {activeStep.number}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.number}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
              className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
            >
              {/* Left Details */}
              <div className="lg:col-span-7 space-y-4 sm:space-y-6">
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[11px] sm:text-xs font-mono bg-[#0066ff]/15 dark:bg-[#0066ff]/20 text-[#0066ff] border border-[#0066ff]/30 font-semibold">
                    PHASE {activeStep.number}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] sm:text-xs font-mono text-neutral-500 dark:text-[#8e92a4]">
                    <Clock className="w-3.5 h-3.5" />
                    {activeStep.duration}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-4xl lg:text-5xl font-display font-extrabold uppercase text-[#0a0b0e] dark:text-white tracking-tight">
                    {activeStep.title}
                  </h3>
                  <p className="text-sm sm:text-lg text-[#0066ff] font-heading mt-1">
                    {activeStep.subtitle}
                  </p>
                </div>

                <p className="text-xs sm:text-base text-neutral-600 dark:text-[#8e92a4] leading-relaxed max-w-xl font-light">
                  {activeStep.description}
                </p>

                {/* Deliverables Checklist */}
                <div className="pt-2 sm:pt-4 space-y-2 sm:space-y-3">
                  <h4 className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-[#8e92a4]">
                    {t.process.deliverablesTitle}
                  </h4>
                  {activeStep.deliverables.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 sm:gap-3 p-3 sm:p-3.5 rounded-xl bg-black/[0.02] dark:bg-white/[0.03] border border-black/[0.05] dark:border-white/[0.05]"
                    >
                      <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#0066ff]/15 dark:bg-[#0066ff]/20 flex items-center justify-center shrink-0">
                        <CheckCircle className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-[#0066ff]" />
                      </div>
                      <span className="text-xs sm:text-sm text-neutral-800 dark:text-white/90 font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Step Visual Card / Interaction */}
              <div className="lg:col-span-5 flex flex-col justify-between h-full bg-black/[0.02] dark:bg-white/[0.02] p-5 sm:p-8 rounded-2xl border border-black/[0.06] dark:border-white/[0.06]">
                <div>
                  <span className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-[#8e92a4] block mb-3 sm:mb-4">
                    {isFrench ? 'ENGAGEMENT ALT-CODE' : 'ALT-CODE COMMITMENT'}
                  </span>
                  <div className="text-base sm:text-lg font-display text-[#0a0b0e] dark:text-white font-semibold leading-relaxed mb-3 sm:mb-4">
                    {isFrench
                      ? 'Pas d’effet tunnel. Démos interactives hebdomadaires et accès continu au dépôt de code et aux maquettes.'
                      : 'Zero black box. Weekly interactive demos, continuous staging deployments, and direct repository access.'}
                  </div>
                  <p className="text-xs text-neutral-600 dark:text-[#8e92a4] leading-relaxed">
                    {isFrench
                      ? 'Vous interagissez directement avec les concepteurs et développeurs de votre produit, sans filtre managérial.'
                      : 'You collaborate directly with the engineers and designers building your product, without managerial intermediaries.'}
                  </p>
                </div>

                <div className="pt-6 sm:pt-8 flex items-center justify-between border-t border-black/[0.06] dark:border-white/[0.06] mt-6 sm:mt-8 gap-2">
                  <button
                    disabled={activeStepIndex === 0}
                    onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
                    className="px-3 sm:px-4 py-2 rounded-lg text-xs font-mono text-neutral-500 dark:text-[#8e92a4] hover:text-[#0a0b0e] dark:hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  >
                    {isFrench ? '← Précédent' : '← Previous'}
                  </button>

                  <button
                    disabled={activeStepIndex === steps.length - 1}
                    onClick={() =>
                      setActiveStepIndex((prev) => Math.min(steps.length - 1, prev + 1))
                    }
                    className="px-4 sm:px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-[#0066ff] hover:bg-[#1a75ff] disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center gap-1.5 sm:gap-2"
                  >
                    <span>{isFrench ? 'Suivant' : 'Next'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
