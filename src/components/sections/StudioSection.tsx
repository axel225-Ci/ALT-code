import React from 'react';
import { AltCodeMark } from '../common/AltCodeLogo';
import { Compass, ShieldCheck, Terminal, Zap, ArrowUpRight } from 'lucide-react';

interface StudioSectionProps {
  onOpenProjectModal: () => void;
}

export const StudioSection: React.FC<StudioSectionProps> = ({ onOpenProjectModal }) => {
  const values = [
    {
      icon: <Terminal className="w-5 h-5 text-[#0066ff]" />,
      title: 'Craft & Code Rigueur',
      description:
        'Nous ne déléguons pas notre ingénierie à des générateurs génériques. Chaque ligne de code TypeScript, chaque requête SQL et chaque animation est écrite et maîtrisée par nos soins.',
    },
    {
      icon: <Zap className="w-5 h-5 text-[#38BDF8]" />,
      title: 'Zéro Futilité (Anti-Slop)',
      description:
        'Nous bannissons les fioritures inutiles, les templates réchauffés et les effets gratuits. Le design chez ALT-code sert une fonction précise : accélérer la compréhension et maximiser la conversion.',
    },
    {
      icon: <Compass className="w-5 h-5 text-[#10B981]" />,
      title: 'Implication Partenaire',
      description:
        'Nous ne fonctionnons pas comme un prestataire d’exécution anonyme, mais comme votre bras droit technologique et créatif. Nous questionnons les postulats pour démultiplier l’impact.',
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-[#F59E0B]" />,
      title: 'Pérennité & Scalabilité',
      description:
        'Nos architectures sont pensées dès le jour 1 pour supporter la charge, respecter les audits de sécurité et évoluer sereinement sur 5 ans sans nécessiter de réécriture complète.',
    },
  ];

  return (
    <section
      id="studio"
      className="relative py-28 sm:py-36 px-5 sm:px-8 bg-[#f6f7f9] dark:bg-[#08080a] border-t border-black/[0.08] dark:border-white/[0.08] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-16 border-b border-black/[0.08] dark:border-white/[0.08]">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#0066ff]" />
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-[#8e92a4]">
                03 / CULTURE &amp; ADN
              </span>
            </div>
            <h2 className="text-5xl sm:text-7xl lg:text-8xl font-display font-extrabold uppercase tracking-tighter text-[#0a0b0e] dark:text-white">
              THE <span className="text-[#0066ff]">STUDIO.</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-neutral-600 dark:text-[#8e92a4] text-sm sm:text-base leading-relaxed">
              Ni usine à templates, ni agence traditionnelle boursouflée. ALT-code est un atelier de
              haute technologie pour visionnaires exigeants.
            </p>
          </div>
        </div>

        {/* Studio Manifesto & Asymmetrical Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-16 items-start">
          {/* Left Manifesto */}
          <div className="lg:col-span-7 space-y-8">
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-[#0a0b0e] dark:text-white tracking-tight leading-snug">
              Nous concevons, développons et expérimentons pour transformer des idées brutes en{' '}
              <span className="text-[#0066ff] underline underline-offset-8 decoration-[#0066ff]/40">
                produits digitaux durables
              </span>
              .
            </h3>

            <p className="text-base sm:text-lg text-neutral-600 dark:text-[#8e92a4] leading-relaxed font-light">
              ALT-code est né d’un constat sans appel : le web mondial est saturé d’interfaces
              uniformes, lentes et interchangeables. Nous avons fondé le studio pour redonner au web
              son ambition créative et sa rigueur mathématique.
            </p>

            <p className="text-base sm:text-lg text-neutral-600 dark:text-[#8e92a4] leading-relaxed font-light">
              De Paris à Abidjan, notre équipe rassemble des designers d’interaction, des développeurs
              créatifs et des ingénieurs systèmes qui partagent le même culte du détail : des
              courbes d’accélération de 60fps à la résilience des microservices cloud.
            </p>

            {/* Core Values 2x2 Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
              {values.map((v, i) => (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-white dark:bg-white/[0.02] border border-black/[0.06] dark:border-white/[0.06] hover:border-black/15 dark:hover:border-white/15 transition-all shadow-sm dark:shadow-none"
                >
                  <div className="w-10 h-10 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] flex items-center justify-center mb-4">
                    {v.icon}
                  </div>
                  <h4 className="text-base font-display font-bold text-[#0a0b0e] dark:text-white mb-2">{v.title}</h4>
                  <p className="text-xs text-neutral-600 dark:text-[#8e92a4] leading-relaxed">{v.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual Composition & Honest Metrics */}
          <div className="lg:col-span-5 space-y-8">
            {/* Visual Studio Card */}
            <div className="rounded-3xl overflow-hidden bg-neutral-200 dark:bg-[#101116] border border-black/[0.08] dark:border-white/[0.08] shadow-2xl relative">
              <div className="aspect-[4/3] relative">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop"
                  alt="ALT-code Creative Studio environment"
                  className="w-full h-full object-cover object-center filter grayscale contrast-125"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-mono text-[#0066ff] uppercase tracking-widest block">
                      STUDIO HUB
                    </span>
                    <span className="text-white font-display font-bold text-lg">
                      Paris • Abidjan
                    </span>
                  </div>
                  <div className="p-3 rounded-2xl bg-black/60 backdrop-blur-md border border-white/10">
                    <AltCodeMark size={32} showGlow />
                  </div>
                </div>
              </div>
            </div>

            {/* Section 15: Honest Metrics Strip */}
            <div className="p-8 rounded-3xl bg-white dark:bg-white/[0.02] border border-black/[0.08] dark:border-white/[0.08] shadow-sm dark:shadow-none">
              <div className="flex items-center justify-between pb-6 border-b border-black/[0.08] dark:border-white/[0.08] mb-6">
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-[#8e92a4]">
                  STUDIO METRICS (HONEST DATA)
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="text-4xl font-display font-extrabold text-[#0a0b0e] dark:text-white">05+</div>
                  <div className="text-xs font-mono uppercase tracking-wider text-[#0066ff] mt-1">
                    Major Projects
                  </div>
                  <div className="text-[11px] text-neutral-500 dark:text-[#8e92a4] mt-0.5">Produits en production</div>
                </div>

                <div>
                  <div className="text-4xl font-display font-extrabold text-[#0a0b0e] dark:text-white">04+</div>
                  <div className="text-xs font-mono uppercase tracking-wider text-[#0066ff] mt-1">
                    Platforms
                  </div>
                  <div className="text-[11px] text-neutral-500 dark:text-[#8e92a4] mt-0.5">Écosystèmes déployés</div>
                </div>

                <div>
                  <div className="text-4xl font-display font-extrabold text-[#0a0b0e] dark:text-white">18+</div>
                  <div className="text-xs font-mono uppercase tracking-wider text-[#0066ff] mt-1">
                    Technologies
                  </div>
                  <div className="text-[11px] text-neutral-500 dark:text-[#8e92a4] mt-0.5">Maîtrisées au code</div>
                </div>

                <div>
                  <div className="text-4xl font-display font-extrabold text-[#0a0b0e] dark:text-white">01</div>
                  <div className="text-xs font-mono uppercase tracking-wider text-[#0066ff] mt-1">
                    Creative Studio
                  </div>
                  <div className="text-[11px] text-neutral-500 dark:text-[#8e92a4] mt-0.5">Équipe dédiée sans sous-traitance</div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-black/[0.08] dark:border-white/[0.08]">
                <button
                  onClick={onOpenProjectModal}
                  className="w-full py-3.5 rounded-xl text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-white bg-black/[0.04] dark:bg-white/[0.06] hover:bg-[#0066ff] hover:text-white border border-black/10 dark:border-white/10 hover:border-transparent transition-all flex items-center justify-center gap-2"
                >
                  <span>Rejoindre notre carnet de projets</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
