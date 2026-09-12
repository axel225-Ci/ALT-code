import React, { useState } from 'react';
import { getTechnologies } from '../../data/technologies';
import { AltCodeMark } from '../common/AltCodeLogo';
import { Layers, Terminal, Sparkles, Filter, Code2, Database, Cloud } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';

export const TechStackSection: React.FC = () => {
  const { t, language, isFrench } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeTech, setActiveTech] = useState<string>('React');

  const technologies = getTechnologies(language);

  const categories = [
    { id: 'all', label: isFrench ? 'Toutes les technos' : 'All Technologies' },
    { id: 'frontend', label: 'Frontend & Creative' },
    { id: 'mobile', label: 'Mobile' },
    { id: 'backend', label: 'Backend & Data' },
    { id: 'cloud', label: 'Cloud & DevOps' },
  ];

  const filteredTech =
    selectedCategory === 'all'
      ? technologies
      : technologies.filter((t) => t.category === selectedCategory);

  const currentTechData = technologies.find((t) => t.name === activeTech) || technologies[0];

  return (
    <section
      id="tech"
      className="relative py-14 sm:py-24 lg:py-36 bg-[#f6f7f9] dark:bg-[#08080a] border-t border-black/[0.08] dark:border-white/[0.08] transition-colors duration-300"
    >
      <div className="container-fluid">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 pb-8 sm:pb-16 border-b border-black/[0.08] dark:border-white/[0.08]">
          <div>
            <div className="flex items-center gap-2.5 sm:gap-3 mb-3 sm:mb-4">
              <span className="w-2 h-2 rounded-full bg-[#0066ff]" />
              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-[#8e92a4]">
                {t.tech.sectionNumber}
              </span>
            </div>
            <h2 className="text-mobile-section-title sm:text-fluid-section-title font-display font-extrabold uppercase tracking-tighter text-[#0a0b0e] dark:text-white">
              {isFrench ? (
                <>
                  STACK <span className="text-[#0066ff]">TECHNIQUE.</span>
                </>
              ) : (
                <>
                  ENGINEERING <span className="text-[#0066ff]">STACK.</span>
                </>
              )}
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-neutral-600 dark:text-[#8e92a4] text-xs sm:text-base leading-relaxed">
              {t.tech.description}
            </p>
          </div>
        </div>

        {/* Category Filter Chips */}
        <div className="flex items-center gap-2 py-5 sm:py-8 overflow-x-auto no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-200 ${
                selectedCategory === cat.id
                  ? 'bg-[#0066ff] text-white font-semibold shadow-lg shadow-[#0066ff]/25'
                  : 'bg-black/[0.04] text-neutral-600 hover:text-black hover:bg-black/[0.08] dark:bg-white/[0.04] dark:text-[#8e92a4] dark:hover:text-white dark:hover:bg-white/[0.08]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Central ALT-code Core + Satellite Technology Constellation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8 items-center">
          {/* Central Orbit / Interactive Node Map (Left) */}
          <div className="lg:col-span-8 p-8 sm:p-12 rounded-3xl bg-white dark:bg-[#0d0e13] border border-black/[0.08] dark:border-white/[0.08] relative overflow-hidden min-h-[460px] flex flex-col justify-between shadow-sm dark:shadow-none transition-colors">
            {/* Background circular radar rings */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
              <div className="w-[320px] h-[320px] rounded-full border border-[#0066ff]/40 animate-pulse" />
              <div className="w-[480px] h-[480px] rounded-full border border-black/10 dark:border-white/10 absolute" />
              <div className="w-[640px] h-[640px] rounded-full border border-black/5 dark:border-white/5 absolute" />
            </div>

            {/* Central ALT-code Studio Hub Core */}
            <div className="flex items-center justify-center py-6 relative z-10">
              <div className="p-5 rounded-3xl bg-neutral-100 dark:bg-[#14151d] border-2 border-[#0066ff] shadow-2xl shadow-[#0066ff]/20 flex flex-col items-center text-center">
                <AltCodeMark size={44} showGlow animated />
                <span className="font-display font-bold text-xs uppercase tracking-widest text-[#0a0b0e] dark:text-white mt-2">
                  ALT-CODE CORE
                </span>
                <span className="text-[10px] font-mono text-[#0066ff]">Central Hub</span>
              </div>
            </div>

            {/* Interactive Grid of Tech Orbit Nodes */}
            <div className="relative z-10 flex flex-wrap justify-center gap-3 py-6">
              {filteredTech.map((tech) => {
                const isActive = activeTech === tech.name;

                return (
                  <motion.button
                    key={tech.name}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveTech(tech.name)}
                    onMouseEnter={() => setActiveTech(tech.name)}
                    className={`px-4 py-2.5 rounded-xl font-mono text-xs transition-all duration-200 flex items-center gap-2 border ${
                      isActive
                        ? 'bg-neutral-900 text-white dark:bg-white dark:text-black border-transparent font-bold shadow-md'
                        : tech.highlight
                        ? 'bg-[#0066ff]/10 text-[#0066ff] border-[#0066ff]/30 dark:bg-white/[0.06] dark:text-white dark:border-[#0066ff]/40'
                        : 'bg-black/[0.03] text-neutral-600 border-black/[0.06] hover:bg-black/[0.06] hover:text-black dark:bg-white/[0.02] dark:text-[#8e92a4] dark:border-white/[0.06] dark:hover:bg-white/[0.05] dark:hover:text-white'
                    }`}
                  >
                    {tech.highlight && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0066ff]" />
                    )}
                    <span>{tech.name}</span>
                  </motion.button>
                );
              })}
            </div>

            {/* Footer indicator */}
            <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500 dark:text-[#8e92a4] border-t border-black/[0.06] dark:border-white/[0.06] pt-4 relative z-10">
              <span>
                {isFrench
                  ? 'Sélectionnez ou survolez un outil pour afficher son rôle'
                  : 'Select or hover an engineering component to inspect its role'}
              </span>
              <span className="text-[#0066ff]">
                {filteredTech.length} {isFrench ? 'technologies actives' : 'active technologies'}
              </span>
            </div>
          </div>

          {/* Technology Focus Inspector Panel (Right) */}
          <div className="lg:col-span-4 p-8 rounded-3xl bg-white dark:bg-[#101116] border border-black/[0.08] dark:border-white/[0.08] shadow-xl transition-colors">
            <div className="flex items-center justify-between pb-6 border-b border-black/[0.08] dark:border-white/[0.08] mb-6">
              <span className="text-xs font-mono uppercase tracking-widest text-[#0066ff]">
                {isFrench ? 'INSPECTEUR TECHNIQUE' : 'TECH INSPECTOR'}
              </span>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase bg-black/[0.04] text-neutral-700 border border-black/10 dark:bg-white/[0.06] dark:text-white/80 dark:border-white/10">
                {isFrench ? 'Niveau :' : 'Level :'} {currentTechData.level}
              </span>
            </div>

            <div className="space-y-4">
              <h3 className="text-3xl font-display font-extrabold text-[#0a0b0e] dark:text-white">
                {currentTechData.name}
              </h3>

              <div className="inline-block px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-[#0066ff]/10 text-[#0066ff] border border-[#0066ff]/20">
                {isFrench ? 'Catégorie :' : 'Category :'} {currentTechData.category}
              </div>

              <p className="text-sm text-neutral-600 dark:text-[#8e92a4] leading-relaxed pt-2">
                {currentTechData.description}
              </p>

              <div className="p-4 rounded-xl bg-black/[0.02] dark:bg-white/[0.02] border border-black/[0.05] dark:border-white/[0.05] space-y-2 mt-6">
                <div className="text-xs font-mono text-neutral-800 dark:text-white/80 flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-[#0066ff]" />
                  <span>{isFrench ? 'Standard ALT-code :' : 'ALT-code Standard :'}</span>
                </div>
                <p className="text-xs text-neutral-600 dark:text-[#8e92a4]">
                  {isFrench
                    ? 'Utilisé dans nos case studies de référence avec CI/CD automatisé, tests unitaires et monitoring de performance en direct.'
                    : 'Standardized across benchmark commissions with automated CI/CD pipelines, unit testing, and live APM performance monitoring.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
