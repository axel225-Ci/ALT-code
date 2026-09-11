import React, { useState } from 'react';
import { TECHNOLOGIES } from '../../data/technologies';
import { AltCodeMark } from '../common/AltCodeLogo';
import { Layers, Terminal, Sparkles, Filter, Code2, Database, Cloud } from 'lucide-react';
import { motion } from 'motion/react';

export const TechStackSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeTech, setActiveTech] = useState<string>('React');

  const categories = [
    { id: 'all', label: 'Toutes les technos' },
    { id: 'frontend', label: 'Frontend & Creative' },
    { id: 'mobile', label: 'Mobile' },
    { id: 'backend', label: 'Backend & Data' },
    { id: 'cloud', label: 'Cloud & DevOps' },
  ];

  const filteredTech =
    selectedCategory === 'all'
      ? TECHNOLOGIES
      : TECHNOLOGIES.filter((t) => t.category === selectedCategory);

  const currentTechData = TECHNOLOGIES.find((t) => t.name === activeTech) || TECHNOLOGIES[0];

  return (
    <section
      id="tech"
      className="relative py-28 sm:py-36 px-5 sm:px-8 bg-[#08080a] border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-16 border-b border-white/[0.08]">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#0066ff]" />
              <span className="text-xs font-mono uppercase tracking-widest text-[#8e92a4]">
                05 / ECOSYSTÈME TECHNOLOGIQUE
              </span>
            </div>
            <h2 className="text-5xl sm:text-7xl lg:text-8xl font-display font-extrabold uppercase tracking-tighter text-white">
              ENGINEERING <span className="text-[#0066ff]">STACK.</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-[#8e92a4] text-sm sm:text-base leading-relaxed">
              Nous sélectionnons chaque brique logicielle pour sa vitesse, sa robustesse et sa
              pérennité. Pas d'effet de mode éphémère : uniquement des outils de production éprouvés.
            </p>
          </div>
        </div>

        {/* Category Filter Chips */}
        <div className="flex items-center gap-2 py-8 overflow-x-auto no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-200 ${
                selectedCategory === cat.id
                  ? 'bg-[#0066ff] text-white font-semibold shadow-lg shadow-[#0066ff]/25'
                  : 'bg-white/[0.04] text-[#8e92a4] hover:text-white hover:bg-white/[0.08]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Central ALT-code Core + Satellite Technology Constellation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8 items-center">
          {/* Central Orbit / Interactive Node Map (Left) */}
          <div className="lg:col-span-8 p-8 sm:p-12 rounded-3xl bg-[#0d0e13] border border-white/[0.08] relative overflow-hidden min-h-[460px] flex flex-col justify-between">
            {/* Background circular radar rings */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
              <div className="w-[320px] h-[320px] rounded-full border border-[#0066ff]/40 animate-pulse" />
              <div className="w-[480px] h-[480px] rounded-full border border-white/10 absolute" />
              <div className="w-[640px] h-[640px] rounded-full border border-white/5 absolute" />
            </div>

            {/* Central ALT-code Studio Hub Core */}
            <div className="flex items-center justify-center py-6 relative z-10">
              <div className="p-5 rounded-3xl bg-[#14151d] border-2 border-[#0066ff] shadow-2xl shadow-[#0066ff]/30 flex flex-col items-center text-center">
                <AltCodeMark size={44} showGlow animated />
                <span className="font-display font-bold text-xs uppercase tracking-widest text-white mt-2">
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
                        ? 'bg-white text-black border-white font-bold shadow-xl shadow-white/10'
                        : tech.highlight
                        ? 'bg-white/[0.06] text-white border-[#0066ff]/40 hover:border-[#0066ff]'
                        : 'bg-white/[0.02] text-[#8e92a4] border-white/[0.06] hover:bg-white/[0.05] hover:text-white'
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
            <div className="flex items-center justify-between text-[11px] font-mono text-[#8e92a4] border-t border-white/[0.06] pt-4 relative z-10">
              <span>Sélectionnez ou survolez un outil pour afficher son rôle</span>
              <span className="text-[#0066ff]">{filteredTech.length} technologies actives</span>
            </div>
          </div>

          {/* Technology Focus Inspector Panel (Right) */}
          <div className="lg:col-span-4 p-8 rounded-3xl bg-[#101116] border border-white/[0.08] shadow-xl">
            <div className="flex items-center justify-between pb-6 border-b border-white/[0.08] mb-6">
              <span className="text-xs font-mono uppercase tracking-widest text-[#0066ff]">
                TECH INSPECTOR
              </span>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase bg-white/[0.06] text-white/80 border border-white/10">
                Niveau : {currentTechData.level}
              </span>
            </div>

            <div className="space-y-4">
              <h3 className="text-3xl font-display font-extrabold text-white">
                {currentTechData.name}
              </h3>

              <div className="inline-block px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-[#0066ff]/10 text-[#0066ff] border border-[#0066ff]/20">
                Catégorie : {currentTechData.category}
              </div>

              <p className="text-sm text-[#8e92a4] leading-relaxed pt-2">
                {currentTechData.description}
              </p>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.05] space-y-2 mt-6">
                <div className="text-xs font-mono text-white/80 flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-[#0066ff]" />
                  <span>Standard ALT-code :</span>
                </div>
                <p className="text-xs text-[#8e92a4]">
                  Utilisé dans nos case studies de référence avec CI/CD automatisé, tests unitaires et
                  monitoring de performance en direct.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
