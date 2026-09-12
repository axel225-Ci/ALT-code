import React, { useState } from 'react';
import { getServices } from '../../data/services';
import { ArrowUpRight, Check, Sparkles, Code2, Smartphone, Layout, Cpu, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';

interface ServicesSectionProps {
  onOpenProjectModal: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenProjectModal }) => {
  const { t, language, isFrench } = useLanguage();
  const services = getServices(language);
  const [activeServiceId, setActiveServiceId] = useState<string>(services[0].id);

  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'web-experiences':
        return <Globe className="w-5 h-5 text-[#0066ff]" />;
      case 'mobile-apps':
        return <Smartphone className="w-5 h-5 text-[#38BDF8]" />;
      case 'digital-products':
        return <Cpu className="w-5 h-5 text-[#10B981]" />;
      case 'ui-ux-design':
        return <Layout className="w-5 h-5 text-[#F59E0B]" />;
      case 'custom-platforms':
        return <Code2 className="w-5 h-5 text-[#8B5CF6]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#0066ff]" />;
    }
  };

  const activeService = services.find((s) => s.id === activeServiceId) || services[0];

  return (
    <section
      id="services"
      className="relative py-14 sm:py-24 lg:py-36 bg-[#f6f7f9] dark:bg-[#08080a] border-t border-black/[0.08] dark:border-white/[0.08] transition-colors duration-300"
    >
      <div className="container-fluid">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 pb-8 sm:pb-16 border-b border-black/[0.08] dark:border-white/[0.08]">
          <div>
            <div className="flex items-center gap-2.5 sm:gap-3 mb-3 sm:mb-4">
              <span className="w-2 h-2 rounded-full bg-[#0066ff]" />
              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-[#8e92a4]">
                {t.services.sectionNumber}
              </span>
            </div>
            <h2 className="text-mobile-section-title sm:text-fluid-section-title font-display font-extrabold uppercase tracking-tighter text-[#0a0b0e] dark:text-white">
              {isFrench ? (
                <>
                  CE QUE NOUS <span className="text-[#0066ff]">CRÉONS.</span>
                </>
              ) : (
                <>
                  WHAT WE <span className="text-[#0066ff]">BUILD.</span>
                </>
              )}
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-neutral-600 dark:text-[#8e92a4] text-xs sm:text-base leading-relaxed">
              {t.services.description}
            </p>
          </div>
        </div>

        {/* ====================================================================
            MOBILE ACCORDION VIEW (< lg)
            Direct inline exploration for mobile screens
            ==================================================================== */}
        <div className="lg:hidden space-y-3 pt-6">
          {services.map((service) => {
            const isSelected = activeServiceId === service.id;

            return (
              <div
                key={service.id}
                className={`rounded-2xl transition-all duration-300 border overflow-hidden ${
                  isSelected
                    ? 'bg-white dark:bg-[#101116] border-black/15 dark:border-white/20 shadow-lg'
                    : 'bg-black/[0.02] dark:bg-white/[0.02] border-black/[0.06] dark:border-white/[0.06]'
                }`}
              >
                <div
                  onClick={() => setActiveServiceId(isSelected ? '' : service.id)}
                  className="p-4 sm:p-5 flex items-center justify-between cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-xs font-mono font-bold tracking-wider ${
                        isSelected ? 'text-[#0066ff]' : 'text-neutral-400 dark:text-white/30'
                      }`}
                    >
                      {service.number}
                    </span>
                    <h3
                      className={`text-base sm:text-lg font-display font-bold uppercase tracking-tight ${
                        isSelected ? 'text-[#0a0b0e] dark:text-white' : 'text-neutral-700 dark:text-white/75'
                      }`}
                    >
                      {service.title}
                    </h3>
                  </div>

                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-[#0066ff] text-white'
                        : 'bg-black/[0.04] text-neutral-500 dark:bg-white/[0.05] dark:text-white/40'
                    }`}
                  >
                    {getServiceIcon(service.id)}
                  </div>
                </div>

                {/* Collapsed short description snippet */}
                {!isSelected && (
                  <p className="px-4 pb-4 text-xs text-neutral-500 dark:text-[#8e92a4] line-clamp-2">
                    {service.shortSummary}
                  </p>
                )}

                {/* Expanded Detailed Accordion Content */}
                <AnimatePresence>
                  {isSelected && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-4 pb-5 pt-1 border-t border-black/[0.06] dark:border-white/[0.06] space-y-4"
                    >
                      <p className="text-xs sm:text-sm text-neutral-600 dark:text-[#8e92a4] leading-relaxed pt-2">
                        {service.description}
                      </p>

                      {/* Deliverables */}
                      <div>
                        <div className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 dark:text-white/40 mb-2">
                          {t.services.deliverablesTitle}
                        </div>
                        <ul className="space-y-2">
                          {service.deliverables.map((item, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-xs text-neutral-800 dark:text-white/90">
                              <div className="w-4 h-4 rounded-full bg-[#0066ff]/15 flex items-center justify-center shrink-0">
                                <Check className="w-2.5 h-2.5 text-[#0066ff]" />
                              </div>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tech stack */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {service.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-black/[0.03] text-neutral-700 dark:bg-white/[0.04] dark:text-white/80 border border-black/[0.06] dark:border-white/[0.06]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* CTA */}
                      <div className="pt-2">
                        <button
                          onClick={onOpenProjectModal}
                          className="w-full py-3 rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-[#0066ff] flex items-center justify-center gap-2 shadow-md shadow-[#0066ff]/25 active:bg-[#0052cc]"
                        >
                          <span>{isFrench ? 'Démarrer ce projet' : 'Start this project'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* ====================================================================
            DESKTOP MASTER-DETAIL VIEW (hidden on mobile, visible on lg:)
            ==================================================================== */}
        <div className="hidden lg:grid grid-cols-12 gap-12 pt-14">
          {/* Services Accordion List (Left Column) */}
          <div className="lg:col-span-6 space-y-3">
            {services.map((service) => {
              const isSelected = activeServiceId === service.id;

              return (
                <div
                  key={service.id}
                  onClick={() => setActiveServiceId(service.id)}
                  onMouseEnter={() => setActiveServiceId(service.id)}
                  className={`p-6 sm:p-7 rounded-2xl cursor-pointer transition-all duration-300 border ${
                    isSelected
                      ? 'bg-white dark:bg-[#101116] border-black/15 dark:border-white/20 shadow-xl shadow-black/5 dark:shadow-black/40'
                      : 'bg-black/[0.02] dark:bg-white/[0.02] border-black/[0.05] dark:border-white/[0.05] hover:bg-black/[0.04] dark:hover:bg-white/[0.04] hover:border-black/10 dark:hover:border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span
                        className={`text-xs font-mono font-bold tracking-widest ${
                          isSelected ? 'text-[#0066ff]' : 'text-neutral-400 dark:text-white/30'
                        }`}
                      >
                        {service.number}
                      </span>
                      <h3
                        className={`text-2xl sm:text-3xl font-display font-bold uppercase tracking-tight transition-colors ${
                          isSelected ? 'text-[#0a0b0e] dark:text-white' : 'text-neutral-700 dark:text-white/70'
                        }`}
                      >
                        {service.title}
                      </h3>
                    </div>

                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                        isSelected
                          ? 'bg-[#0066ff] text-white'
                          : 'bg-black/[0.04] text-neutral-500 dark:bg-white/[0.04] dark:text-white/40'
                      }`}
                    >
                      {getServiceIcon(service.id)}
                    </div>
                  </div>

                  <p className="text-sm text-neutral-600 dark:text-[#8e92a4] mt-3 pl-8 leading-relaxed line-clamp-2">
                    {service.shortSummary}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Active Service Detailed Display (Right Column) */}
          <div className="lg:col-span-6">
            <div className="sticky top-28 p-8 sm:p-10 rounded-3xl bg-white dark:bg-gradient-to-br dark:from-[#101116] dark:to-[#14151d] border border-black/[0.08] dark:border-white/10 shadow-2xl relative overflow-hidden transition-colors">
              <div
                className="absolute -right-16 -top-16 w-64 h-64 rounded-full blur-3xl opacity-20 pointer-events-none"
                style={{ backgroundColor: activeService.accentColor }}
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-8"
                >
                  <div className="flex items-center justify-between pb-6 border-b border-black/[0.08] dark:border-white/[0.08]">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono uppercase tracking-widest text-[#0066ff] font-medium">
                        SERVICE SPEC // {activeService.number}
                      </span>
                    </div>
                    {activeService.stats && (
                      <span className="px-3 py-1 rounded-full text-xs font-mono bg-black/[0.04] text-neutral-800 border border-black/10 dark:bg-white/[0.06] dark:text-white/90 dark:border-white/10">
                        {activeService.stats}
                      </span>
                    )}
                  </div>

                  <div>
                    <h4 className="text-3xl sm:text-4xl font-display font-extrabold text-[#0a0b0e] dark:text-white uppercase tracking-tight mb-4">
                      {activeService.title}
                    </h4>
                    <p className="text-base text-neutral-600 dark:text-[#8e92a4] leading-relaxed">
                      {activeService.description}
                    </p>
                  </div>

                  {/* Deliverables List */}
                  <div>
                    <h5 className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-[#8e92a4] mb-4">
                      {t.services.deliverablesTitle}
                    </h5>
                    <ul className="space-y-3">
                      {activeService.deliverables.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-center gap-3 text-sm text-neutral-800 dark:text-white/90"
                        >
                          <div className="w-5 h-5 rounded-full bg-[#0066ff]/15 dark:bg-[#0066ff]/20 flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 text-[#0066ff]" />
                          </div>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech stack badges */}
                  <div>
                    <h5 className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-[#8e92a4] mb-3">
                      {t.services.technologiesTitle}
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {activeService.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full text-xs font-mono bg-black/[0.03] text-neutral-700 border border-black/[0.06] dark:bg-white/[0.04] dark:text-white/80 dark:border-white/[0.08]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Direct Action */}
                  <div className="pt-4">
                    <button
                      onClick={onOpenProjectModal}
                      className="w-full py-4 rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-[#0066ff] hover:bg-[#1a75ff] transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#0066ff]/30"
                    >
                      <span>
                        {isFrench
                          ? `Initier un projet ${activeService.title}`
                          : `Start a ${activeService.title} project`}
                      </span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
