import React, { useState } from 'react';
import { Project } from '../../types';
import { ArrowUpRight, Sparkles, Filter, ExternalLink, Github } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SplitTextReveal } from '../../animations/typography/SplitTextReveal';
import { ProjectParallaxImage } from '../../animations/projects/ProjectParallaxImage';
import { useLanguage } from '../../context/LanguageContext';

interface WorkSectionProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
  onOpenProjectModal: () => void;
}

export const WorkSection: React.FC<WorkSectionProps> = ({
  projects,
  onSelectProject,
  onOpenProjectModal,
}) => {
  const { t, isFrench } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    {
      id: 'all',
      label: isFrench ? 'Tous les projets' : 'All Projects',
      match: () => true,
    },
    {
      id: 'education',
      label: isFrench ? 'Éducation' : 'Education',
      match: (cat: string) => cat.toLowerCase().includes('educ') || cat.toLowerCase().includes('éduc'),
    },
    {
      id: 'mobile',
      label: isFrench ? 'Mobile' : 'Mobile',
      match: (cat: string) => cat.toLowerCase().includes('mobile'),
    },
    {
      id: 'fintech',
      label: isFrench ? 'Fintech' : 'Fintech',
      match: (cat: string) => cat.toLowerCase().includes('finan') || cat.toLowerCase().includes('gestion'),
    },
    {
      id: 'iot',
      label: isFrench ? 'IoT & Smart City' : 'IoT & Smart City',
      match: (cat: string) => cat.toLowerCase().includes('urban') || cat.toLowerCase().includes('urbaine'),
    },
    {
      id: 'hospitality',
      label: isFrench ? 'Hospitality & Luxury' : 'Hospitality & Luxury',
      match: (cat: string) => cat.toLowerCase().includes('luxury') || cat.toLowerCase().includes('luxe') || cat.toLowerCase().includes('hôtellerie'),
    },
  ];

  const currentFilter = categories.find((c) => c.id === selectedCategory) || categories[0];
  const filteredProjects = projects.filter((p) => currentFilter.match(p.category));

  return (
    <section id="work" className="relative py-28 sm:py-36 px-5 sm:px-8 bg-[#f6f7f9] dark:bg-[#08080a] border-t border-black/[0.08] dark:border-white/[0.08] transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        {/* Section Header with Massive Editorial Hierarchy */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-16 border-b border-black/[0.08] dark:border-white/[0.08]">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#0066ff]" />
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-[#8e92a4]">
                {t.work.sectionNumber}
              </span>
            </div>
            <SplitTextReveal
              as="h2"
              className="text-5xl sm:text-7xl lg:text-8xl font-display font-extrabold uppercase tracking-tighter text-[#0a0b0e] dark:text-white"
            >
              {isFrench ? 'PROJETS CHOISIS.' : 'SELECTED WORK.'}
            </SplitTextReveal>
          </div>

          <div className="max-w-md">
            <p className="text-neutral-600 dark:text-[#8e92a4] text-sm sm:text-base leading-relaxed">
              {t.work.description}
            </p>
          </div>
        </div>

        {/* Category Filters Bar */}
        <div className="flex items-center gap-2 py-8 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-1 text-xs font-mono text-neutral-500 dark:text-[#8e92a4] mr-3 shrink-0">
            <Filter className="w-3.5 h-3.5 text-[#0066ff]" />
            <span>{isFrench ? 'FILTRER :' : 'FILTER :'}</span>
          </div>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`shrink-0 px-4 py-1.5 rounded-full text-xs tracking-wider transition-all duration-200 ${
                selectedCategory === cat.id
                  ? 'bg-neutral-900 text-white dark:bg-white dark:text-black font-semibold shadow-md'
                  : 'bg-black/[0.04] text-neutral-600 hover:text-black hover:bg-black/[0.08] dark:bg-white/[0.04] dark:text-[#8e92a4] dark:hover:text-white dark:hover:bg-white/[0.08]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Editorial Project Compositions */}
        <div className="space-y-32 sm:space-y-44 pt-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const formattedIndex = (index + 1).toString().padStart(2, '0');
              const isEven = index % 2 === 0;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative"
                  id={`project-${project.id}`}
                >
                  {/* Composition Grid: Asymmetrical Layout */}
                  <div
                    className={`grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center ${
                      isEven ? '' : 'lg:flex-row-reverse'
                    }`}
                  >
                    {/* Left/Right Text Column */}
                    <div
                      className={`lg:col-span-5 ${
                        isEven ? 'lg:order-1' : 'lg:order-2'
                      } flex flex-col justify-between`}
                    >
                      {/* Project Index & Category */}
                      <div className="flex items-baseline justify-between border-b border-black/[0.08] dark:border-white/[0.08] pb-4 mb-6">
                        <span className="font-mono text-3xl sm:text-4xl font-bold text-neutral-300 dark:text-white/30 group-hover:text-[#0066ff] transition-colors duration-300">
                          {formattedIndex}
                        </span>
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-mono uppercase tracking-widest text-[#0066ff] font-medium">
                            {project.category}
                          </span>
                          <span className="text-xs font-mono text-black/30 dark:text-white/30">•</span>
                          <span className="text-xs font-mono text-neutral-500 dark:text-white/40">{project.year}</span>
                        </div>
                      </div>

                      {/* Project Title */}
                      <h3
                        onClick={() => onSelectProject(project)}
                        className="text-4xl sm:text-6xl font-display font-extrabold uppercase tracking-tight text-[#0a0b0e] dark:text-white group-hover:text-[#0066ff] cursor-pointer transition-colors duration-300"
                        data-cursor="project"
                        data-cursor-label="VIEW CASE"
                      >
                        {project.title}
                      </h3>

                      <p className="font-heading text-sm text-neutral-500 dark:text-[#8e92a4] tracking-wide mt-2 mb-6">
                        {project.subtitle}
                      </p>

                      <p className="text-sm sm:text-base text-neutral-600 dark:text-[#8e92a4] leading-relaxed mb-8">
                        {project.shortDescription}
                      </p>

                      {/* Tech Pills */}
                      <div className="flex flex-wrap gap-2 mb-8">
                        {project.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 rounded-full text-xs font-mono bg-black/[0.03] text-neutral-700 dark:bg-white/[0.03] dark:text-[#8e92a4] border border-black/[0.06] dark:border-white/[0.06]"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 4 && (
                          <span className="px-2 py-1 rounded-full text-xs font-mono text-neutral-400 dark:text-white/40">
                            +{project.technologies.length - 4}
                          </span>
                        )}
                      </div>

                      {/* Case Study Trigger Link */}
                      <div className="flex items-center gap-6 pt-2">
                        <button
                          onClick={() => onSelectProject(project)}
                          className="group/btn inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-[#0a0b0e] dark:text-white hover:text-[#0066ff] transition-colors focus:outline-none"
                          data-cursor="project"
                          data-cursor-label="OPEN"
                        >
                          <span className="border-b border-black/30 dark:border-white/30 group-hover/btn:border-[#0066ff] pb-1 transition-colors">
                            {isFrench ? 'Explorer la Case Study' : 'Explore Case Study'}
                          </span>
                          <div className="w-8 h-8 rounded-full bg-black/[0.06] dark:bg-white/[0.06] group-hover/btn:bg-[#0066ff] flex items-center justify-center transition-all duration-300 group-hover/btn:scale-110">
                            <ArrowUpRight className="w-4 h-4 text-[#0a0b0e] dark:text-white group-hover/btn:text-white transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                          </div>
                        </button>

                        {project.websiteUrl && (
                          <a
                            href={project.websiteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-mono text-neutral-500 dark:text-[#8e92a4] hover:text-[#0a0b0e] dark:hover:text-white flex items-center gap-1.5 transition-colors"
                            title={isFrench ? 'Visiter la plateforme en direct' : 'Visit live platform'}
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>Live</span>
                          </a>
                        )}

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-mono text-neutral-500 dark:text-[#8e92a4] hover:text-[#0a0b0e] dark:hover:text-white flex items-center gap-1.5 transition-colors"
                            title={isFrench ? 'Consulter le code source' : 'View source code'}
                          >
                            <Github className="w-3.5 h-3.5" />
                            <span>Code</span>
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Right/Left Large Editorial Visual Column */}
                    <div
                      className={`lg:col-span-7 ${
                        isEven ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div
                        onClick={() => onSelectProject(project)}
                        className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-neutral-200 dark:bg-[#101116] border border-black/[0.08] dark:border-white/[0.08] cursor-pointer group/img shadow-2xl transition-all duration-500 hover:border-[#0066ff]/40 hover:shadow-black/20 dark:hover:shadow-black/80"
                        data-cursor="project"
                        data-cursor-label="VIEW CASE"
                      >
                        {/* Aspect Ratio Box with GSAP Scroll Parallax */}
                        <div className="w-full overflow-hidden relative">
                          <ProjectParallaxImage
                            src={project.coverImage}
                            alt={`Projet ${project.title}`}
                            aspectRatio="aspect-[16/10] sm:aspect-[16/9]"
                          />

                          {/* Atmospheric Gradient Layer */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover/img:opacity-30 transition-opacity duration-300" />

                          {/* Bottom corner badge */}
                          <div className="absolute bottom-5 left-5 sm:bottom-6 sm:left-6 flex items-center gap-3">
                            <div className="px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/10 text-[11px] font-mono text-white/90">
                              Client : {project.client}
                            </div>
                          </div>

                          {/* Hover Action Badge */}
                          <div className="absolute top-5 right-5 sm:top-6 sm:right-6 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300">
                            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0066ff] text-white text-xs font-semibold uppercase tracking-wider shadow-lg shadow-[#0066ff]/40">
                              <span>{isFrench ? 'Voir le projet' : 'Read Case'}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* End of Portfolio Editorial CTA */}
        <div className="mt-32 p-8 sm:p-12 rounded-3xl bg-neutral-100 dark:bg-gradient-to-br dark:from-[#0f1015] dark:to-[#14151d] border border-black/[0.08] dark:border-white/[0.08] flex flex-col md:flex-row items-center justify-between gap-8 transition-colors">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#0066ff] font-medium block mb-2">
              {isFrench ? 'VOTRE PROJET ICI' : 'YOUR PROJECT HERE'}
            </span>
            <h4 className="text-2xl sm:text-3xl font-display font-bold text-[#0a0b0e] dark:text-white">
              {isFrench
                ? 'Vous avez un produit digital ambitieux à lancer ?'
                : 'Have an ambitious digital product to launch?'}
            </h4>
            <p className="text-sm text-neutral-600 dark:text-[#8e92a4] mt-2 max-w-lg">
              {isFrench
                ? 'Nous construisons des architectures pérennes et des expériences dont vos utilisateurs se souviendront.'
                : 'We engineer enduring architectures and immersive experiences that your users will remember.'}
            </p>
          </div>

          <button
            onClick={onOpenProjectModal}
            className="shrink-0 px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#0066ff] hover:bg-[#1a75ff] transition-all shadow-xl shadow-[#0066ff]/25 hover:shadow-[#0066ff]/40 flex items-center gap-3"
          >
            <Sparkles className="w-4 h-4" />
            <span>{isFrench ? 'Lancer un projet ensemble' : 'Launch a project together'}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
