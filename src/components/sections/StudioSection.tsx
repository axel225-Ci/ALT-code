import React from 'react';
import { AltCodeMark } from '../common/AltCodeLogo';
import { Compass, ShieldCheck, Terminal, Zap, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface StudioSectionProps {
  onOpenProjectModal: () => void;
}

export const StudioSection: React.FC<StudioSectionProps> = ({ onOpenProjectModal }) => {
  const { t, isFrench } = useLanguage();

  const values = [
    {
      icon: <Terminal className="w-5 h-5 text-[#0066ff]" />,
      title: isFrench ? 'Craft & Code Rigueur' : 'Craft & Code Rigor',
      description: isFrench
        ? 'Nous ne déléguons pas notre ingénierie à des générateurs génériques. Chaque ligne de code TypeScript, chaque requête SQL et chaque animation est écrite et maîtrisée par nos soins.'
        : 'We never delegate our engineering to generic generators. Every line of TypeScript, SQL query, and animation is purposefully authored and mastered in-house.',
    },
    {
      icon: <Zap className="w-5 h-5 text-[#38BDF8]" />,
      title: isFrench ? 'Zéro Futilité (Anti-Slop)' : 'Zero Fluff (Anti-Slop)',
      description: isFrench
        ? 'Nous bannissons les fioritures inutiles, les templates réchauffés et les effets gratuits. Le design chez ALT-code sert une fonction précise : accélérer la compréhension et maximiser la conversion.'
        : 'We banish gratuitous effects, tired templates, and visual clutter. At ALT-code, design serves a precise purpose: accelerating comprehension and maximizing conversion.',
    },
    {
      icon: <Compass className="w-5 h-5 text-[#10B981]" />,
      title: isFrench ? 'Implication Partenaire' : 'True Partner Engagement',
      description: isFrench
        ? 'Nous ne fonctionnons pas comme un prestataire d’exécution anonyme, mais comme votre bras droit technologique et créatif. Nous questionnons les postulats pour démultiplier l’impact.'
        : 'We do not operate as anonymous ticket-takers, but as your senior technological and creative co-pilots. We challenge assumptions to amplify your business impact.',
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-[#F59E0B]" />,
      title: isFrench ? 'Pérennité & Scalabilité' : 'Longevity & Scalability',
      description: isFrench
        ? 'Nos architectures sont pensées dès le jour 1 pour supporter la charge, respecter les audits de sécurité et évoluer sereinement sur 5 ans sans nécessiter de réécriture complète.'
        : 'Our architectures are engineered from day one to handle high loads, pass rigorous security audits, and scale smoothly for 5+ years without full rewrites.',
    },
  ];

  return (
    <section
      id="studio"
      className="relative py-14 sm:py-24 lg:py-36 bg-[#f6f7f9] dark:bg-[#08080a] border-t border-black/[0.08] dark:border-white/[0.08] transition-colors duration-300"
    >
      <div className="container-fluid">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 pb-8 sm:pb-16 border-b border-black/[0.08] dark:border-white/[0.08]">
          <div>
            <div className="flex items-center gap-2.5 sm:gap-3 mb-3 sm:mb-4">
              <span className="w-2 h-2 rounded-full bg-[#0066ff]" />
              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-[#8e92a4]">
                {t.studio.sectionNumber}
              </span>
            </div>
            <h2 className="text-mobile-section-title sm:text-fluid-section-title font-display font-extrabold uppercase tracking-tighter text-[#0a0b0e] dark:text-white">
              {isFrench ? (
                <>
                  LE <span className="text-[#0066ff]">STUDIO.</span>
                </>
              ) : (
                <>
                  THE <span className="text-[#0066ff]">STUDIO.</span>
                </>
              )}
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-neutral-600 dark:text-[#8e92a4] text-xs sm:text-base leading-relaxed">
              {t.studio.description}
            </p>
          </div>
        </div>

        {/* Studio Manifesto & Asymmetrical Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-8 sm:pt-16 items-start">
          {/* Left Manifesto */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <h3 className="text-2xl sm:text-4xl lg:text-5xl font-display font-bold text-[#0a0b0e] dark:text-white tracking-tight leading-snug">
              {isFrench ? (
                <>
                  Nous concevons, développons et expérimentons pour transformer des idées brutes en{' '}
                  <span className="text-[#0066ff] underline underline-offset-8 decoration-[#0066ff]/40">
                    produits digitaux durables
                  </span>
                  .
                </>
              ) : (
                <>
                  We design, engineer, and experiment to transform raw ideas into{' '}
                  <span className="text-[#0066ff] underline underline-offset-8 decoration-[#0066ff]/40">
                    enduring digital products
                  </span>
                  .
                </>
              )}
            </h3>

            <p className="text-sm sm:text-base lg:text-lg text-neutral-600 dark:text-[#8e92a4] leading-relaxed font-light">
              {isFrench
                ? 'ALT-code est né d’un constat sans appel : le web mondial est saturé d’interfaces uniformes, lentes et interchangeables. Nous avons fondé le studio pour redonner au web son ambition créative et sa rigueur mathématique.'
                : 'ALT-code was founded on an unmistakable realization: the web is flooded with uniform, sluggish, and interchangeable templates. We created the studio to restore creative ambition and mathematical precision to modern software.'}
            </p>

            <p className="text-sm sm:text-base lg:text-lg text-neutral-600 dark:text-[#8e92a4] leading-relaxed font-light">
              {isFrench
                ? 'Basée à Abidjan, notre équipe rassemble des designers d’interaction, des développeurs créatifs et des ingénieurs systèmes qui partagent le même culte du détail : des courbes d’accélération de 60fps à la résilience des microservices cloud.'
                : 'Based in Abidjan, our collective unites interaction designers, creative technologists, and system engineers dedicated to obsessive craft: from 60fps easing curves to resilient cloud microservices.'}
            </p>

            {/* Core Values 2x2 Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-4 sm:pt-6">
              {values.map((v, i) => (
                <div
                  key={i}
                  className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-white/[0.02] border border-black/[0.06] dark:border-white/[0.06] hover:border-black/15 dark:hover:border-white/15 transition-all shadow-sm dark:shadow-none"
                >
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] flex items-center justify-center mb-3 sm:mb-4">
                    {v.icon}
                  </div>
                  <h4 className="text-sm sm:text-base font-display font-bold text-[#0a0b0e] dark:text-white mb-1.5 sm:mb-2">{v.title}</h4>
                  <p className="text-xs text-neutral-600 dark:text-[#8e92a4] leading-relaxed">{v.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual Composition & Honest Metrics */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8">
            {/* Visual Studio Card */}
            <div className="rounded-2xl sm:rounded-3xl overflow-hidden bg-neutral-200 dark:bg-[#101116] border border-black/[0.08] dark:border-white/[0.08] shadow-2xl relative">
              <div className="aspect-[4/3] sm:aspect-[16/10] relative overflow-hidden group">
                <img
                  id="studio-lead-image"
                  src="/studio-lead.jpg"
                  alt={isFrench ? "Direction créative et ingénierie logicielle - ALT-code Studio" : "Creative Direction & Software Engineering - ALT-code Studio"}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />
                <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] sm:text-xs font-mono text-[#0066ff] uppercase tracking-widest block font-medium">
                      {isFrench ? 'SIÈGE DU STUDIO' : 'STUDIO HEADQUARTERS'}
                    </span>
                    <span className="text-white font-display font-bold text-base sm:text-lg drop-shadow-sm">
                      Abidjan, Côte d'Ivoire
                    </span>
                  </div>
                  <div className="p-2.5 sm:p-3 rounded-2xl bg-black/60 backdrop-blur-md border border-white/10 shadow-lg">
                    <AltCodeMark size={28} showGlow />
                  </div>
                </div>
              </div>
            </div>

            {/* Section 15: Honest Metrics Strip */}
            <div className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-white dark:bg-white/[0.02] border border-black/[0.08] dark:border-white/[0.08] shadow-sm dark:shadow-none">
              <div className="flex items-center justify-between pb-4 sm:pb-6 border-b border-black/[0.08] dark:border-white/[0.08] mb-4 sm:mb-6">
                <span className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-[#8e92a4]">
                  {isFrench ? 'MÉTRIQUES STUDIO (DONNÉES FACTUELLES)' : 'STUDIO METRICS (HONEST DATA)'}
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
              </div>

              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <div className="text-3xl sm:text-4xl font-display font-extrabold text-[#0a0b0e] dark:text-white">05+</div>
                  <div className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-[#0066ff] mt-1">
                    {isFrench ? 'Projets Majeurs' : 'Major Projects'}
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-neutral-500 dark:text-[#8e92a4] mt-0.5">
                    {isFrench ? 'Produits en production' : 'Products in production'}
                  </div>
                </div>

                <div>
                  <div className="text-3xl sm:text-4xl font-display font-extrabold text-[#0a0b0e] dark:text-white">04+</div>
                  <div className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-[#0066ff] mt-1">
                    {isFrench ? 'Plateformes' : 'Platforms'}
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-neutral-500 dark:text-[#8e92a4] mt-0.5">
                    {isFrench ? 'Écosystèmes déployés' : 'Deployed ecosystems'}
                  </div>
                </div>

                <div>
                  <div className="text-3xl sm:text-4xl font-display font-extrabold text-[#0a0b0e] dark:text-white">18+</div>
                  <div className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-[#0066ff] mt-1">
                    {isFrench ? 'Technologies' : 'Technologies'}
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-neutral-500 dark:text-[#8e92a4] mt-0.5">
                    {isFrench ? 'Maîtrisées au code' : 'Mastered in code'}
                  </div>
                </div>

                <div>
                  <div className="text-3xl sm:text-4xl font-display font-extrabold text-[#0a0b0e] dark:text-white">01</div>
                  <div className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-[#0066ff] mt-1">
                    {isFrench ? 'Atelier Dédié' : 'Creative Studio'}
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-neutral-500 dark:text-[#8e92a4] mt-0.5">
                    {isFrench ? 'Équipe dédiée sans sous-traitance' : 'Dedicated in-house collective'}
                  </div>
                </div>
              </div>

              <div className="pt-4 sm:pt-6 mt-4 sm:mt-6 border-t border-black/[0.08] dark:border-white/[0.08]">
                <button
                  onClick={onOpenProjectModal}
                  className="w-full py-3.5 rounded-xl text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-white bg-black/[0.04] dark:bg-white/[0.06] hover:bg-[#0066ff] hover:text-white border border-black/10 dark:border-white/10 hover:border-transparent transition-all flex items-center justify-center gap-2"
                >
                  <span>{isFrench ? 'Rejoindre notre carnet de projets' : 'Join our project roster'}</span>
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
