import React, { useEffect } from 'react';
import { Project } from '../../types';
import { X, ArrowRight, ArrowLeft, ExternalLink, Github, CheckCircle2, Award, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onNextProject: (nextId: string) => void;
  onPrevProject: (prevId: string) => void;
  allProjects: Project[];
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onNextProject,
  onPrevProject,
  allProjects,
}) => {
  const { isFrench } = useLanguage();

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    // Prevent body scroll when case study is open
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];
  const prevProject = allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
        className="fixed inset-0 z-50 overflow-y-auto bg-[#f6f7f9] dark:bg-[#08080a] text-[#0a0b0e] dark:text-[#f5f5f7] transition-colors duration-300"
        id="case-study-overlay"
      >
        {/* Sticky Floating Control Bar */}
        <div className="fixed top-0 left-0 right-0 z-50 p-4 sm:p-6 flex items-center justify-between pointer-events-none">
          {/* Back badge */}
          <button
            onClick={onClose}
            className="pointer-events-auto group px-4 py-2.5 rounded-full bg-white/90 dark:bg-[#08080a]/80 hover:bg-white dark:hover:bg-[#08080a] border border-black/10 dark:border-white/10 backdrop-blur-xl text-xs font-semibold uppercase tracking-wider text-[#0a0b0e] dark:text-white flex items-center gap-2 transition-all hover:border-[#0066ff]/50 shadow-xl"
            aria-label={isFrench ? 'Retour au portfolio' : 'Back to projects'}
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            <span>{isFrench ? 'Tous les projets' : 'All Projects'}</span>
          </button>

          {/* Close Action */}
          <button
            onClick={onClose}
            className="pointer-events-auto p-3 rounded-full bg-white/90 dark:bg-[#08080a]/80 hover:bg-white dark:hover:bg-[#08080a] border border-black/10 dark:border-white/10 backdrop-blur-xl text-[#0a0b0e] dark:text-white hover:text-[#0066ff] dark:hover:text-[#0066ff] transition-all hover:scale-105 shadow-xl"
            aria-label={isFrench ? 'Fermer la case study' : 'Close case study'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Hero Banner Section */}
        <section className="relative min-h-[70vh] sm:min-h-[85vh] flex flex-col justify-end pt-32 pb-16 px-5 sm:px-12 overflow-hidden border-b border-black/[0.08] dark:border-white/[0.08]">
          {/* Cover Image Background with Dramatic Overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src={project.coverImage}
              alt={project.title}
              className="w-full h-full object-cover object-center filter brightness-[0.4] contrast-[1.1]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          </div>

          {/* Case Study Header Content */}
          <div className="relative z-10 max-w-5xl mx-auto w-full">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-[#0066ff] text-white font-medium">
                {project.category}
              </span>
              <span className="px-3.5 py-1 rounded-full text-xs font-mono bg-white/20 text-white border border-white/20">
                {isFrench ? `Année ${project.year}` : `Year ${project.year}`}
              </span>
              <span className="text-xs font-mono text-white/70">
                {isFrench ? `Client : ${project.client}` : `Client : ${project.client}`}
              </span>
            </div>

            <h1 className="text-3xl sm:text-6xl lg:text-8xl font-display font-extrabold uppercase tracking-tighter text-white mb-4 sm:mb-6 leading-tight">
              {project.title}
            </h1>

            <p className="text-base sm:text-xl lg:text-2xl font-light text-white/90 max-w-3xl leading-relaxed mb-6 sm:mb-8">
              {project.subtitle}
            </p>

            {/* Quick action buttons */}
            <div className="flex flex-wrap items-center gap-4">
              {project.websiteUrl && (
                <a
                  href={project.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#0066ff] hover:bg-[#1a75ff] transition-all shadow-lg shadow-[#0066ff]/25"
                >
                  <span>{isFrench ? 'Visiter la plateforme' : 'Visit Live Platform'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>{isFrench ? 'Dépôt GitHub' : 'GitHub Repository'}</span>
                </a>
              )}
            </div>
          </div>
        </section>

        {/* Key Metrics Strip */}
        {project.results && project.results.length > 0 && (
          <div className="border-b border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#0c0d12] py-10 px-5 sm:px-12 transition-colors">
            <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">
              {project.results.map((metric, idx) => (
                <div key={idx} className="border-l-2 border-[#0066ff] pl-5">
                  <div className="text-3xl sm:text-4xl font-display font-bold text-[#0a0b0e] dark:text-white tracking-tight">
                    {metric.value}
                  </div>
                  <div className="text-xs uppercase tracking-widest text-neutral-500 dark:text-[#8e92a4] font-medium mt-1">
                    {metric.label}
                  </div>
                  {metric.subtext && (
                    <div className="text-[11px] text-neutral-400 dark:text-white/40 font-mono mt-0.5">{metric.subtext}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Editorial Body Content */}
        <div className="max-w-5xl mx-auto px-5 sm:px-12 py-20 space-y-24">
          {/* Section: Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#0066ff] font-medium block mb-2">
                {isFrench ? '01 / VUE D’ENSEMBLE' : '01 / OVERVIEW'}
              </span>
              <h2 className="text-2xl font-display font-bold text-[#0a0b0e] dark:text-white uppercase">
                {isFrench ? 'Vision & Enjeux' : 'Vision & Objectives'}
              </h2>
            </div>
            <div className="lg:col-span-8">
              <p className="text-lg text-neutral-700 dark:text-white/90 leading-relaxed font-light mb-6">
                {project.description}
              </p>
              <p className="text-base text-neutral-500 dark:text-[#8e92a4] leading-relaxed">
                {project.shortDescription}
              </p>
            </div>
          </div>

          {/* Section: The Challenge & Approach */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 border-t border-black/[0.08] dark:border-white/[0.08] pt-16">
            <div className="lg:col-span-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#0066ff] font-medium block mb-2">
                {isFrench ? '02 / PROBLÉMATIQUE & STRATÉGIE' : '02 / PROBLEM & STRATEGY'}
              </span>
              <h2 className="text-2xl font-display font-bold text-[#0a0b0e] dark:text-white uppercase">
                {isFrench ? 'Challenge & Approche' : 'Challenge & Approach'}
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-8">
              <div className="p-6 sm:p-8 rounded-2xl bg-red-500/[0.04] border border-red-500/20">
                <h3 className="text-sm font-mono uppercase tracking-wider text-red-500 dark:text-red-400 font-semibold mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  {isFrench ? 'Le Défi Initial' : 'The Initial Challenge'}
                </h3>
                <p className="text-neutral-700 dark:text-[#8e92a4] leading-relaxed text-sm sm:text-base">
                  {project.challenge}
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#0066ff]/[0.04] border border-[#0066ff]/20">
                <h3 className="text-sm font-mono uppercase tracking-wider text-[#0066ff] font-semibold mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0066ff]" />
                  {isFrench ? 'L’Approche ALT-code' : 'The ALT-code Approach'}
                </h3>
                <p className="text-neutral-700 dark:text-white/90 leading-relaxed text-sm sm:text-base">
                  {project.approach}
                </p>
              </div>
            </div>
          </div>

          {/* Section: Solution & Key Features */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 border-t border-black/[0.08] dark:border-white/[0.08] pt-16">
            <div className="lg:col-span-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#0066ff] font-medium block mb-2">
                {isFrench ? '03 / LIVRABLE & SOLUTION' : '03 / THE DELIVERABLE'}
              </span>
              <h2 className="text-2xl font-display font-bold text-[#0a0b0e] dark:text-white uppercase">
                {isFrench ? 'La Solution Déployée' : 'The Deployed Solution'}
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-6">
              <p className="text-base sm:text-lg text-neutral-700 dark:text-white/90 leading-relaxed font-light">
                {project.solution}
              </p>

              <div className="pt-4 space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-[#8e92a4] mb-4">
                  {isFrench ? 'FONCTIONNALITÉS & INNOVATIONS CLÉS :' : 'KEY FEATURES & INNOVATIONS :'}
                </h4>
                {project.keyFeatures.map((feat, i) => (
                  <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-black/[0.02] dark:bg-white/[0.02] border border-black/[0.04] dark:border-transparent">
                    <CheckCircle2 className="w-4 h-4 text-[#0066ff] shrink-0 mt-0.5" />
                    <span className="text-sm text-neutral-800 dark:text-white/80">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section: Technology Architecture */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 border-t border-black/[0.08] dark:border-white/[0.08] pt-16">
            <div className="lg:col-span-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#0066ff] font-medium block mb-2">
                {isFrench ? '04 / STACK TECHNIQUE' : '04 / TECH STACK'}
              </span>
              <h2 className="text-2xl font-display font-bold text-[#0a0b0e] dark:text-white uppercase">
                {isFrench ? 'Architecture Technique' : 'Technical Architecture'}
              </h2>
            </div>
            <div className="lg:col-span-8">
              <div className="flex flex-wrap gap-2.5">
                {project.technologies.map((tech) => (
                  <div
                    key={tech}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 text-sm font-mono text-neutral-800 dark:text-white/90"
                  >
                    <Layers className="w-3.5 h-3.5 text-[#0066ff]" />
                    <span>{tech}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section: Visual Gallery */}
          {project.gallery && project.gallery.length > 0 && (
            <div className="border-t border-black/[0.08] dark:border-white/[0.08] pt-16">
              <span className="text-xs font-mono uppercase tracking-widest text-[#0066ff] font-medium block mb-2">
                {isFrench ? '05 / GALERIE VISUELLE' : '05 / VISUAL GALLERY'}
              </span>
              <h2 className="text-3xl font-display font-bold text-[#0a0b0e] dark:text-white uppercase mb-8">
                {isFrench ? 'Interfaces & Rendu Produit' : 'Interfaces & Product Renders'}
              </h2>

              <div className="space-y-12">
                {project.gallery.map((item, idx) => (
                  <figure
                    key={idx}
                    className="rounded-2xl sm:rounded-3xl overflow-hidden bg-white dark:bg-[#101116] border border-black/[0.08] dark:border-white/[0.08] shadow-2xl"
                    data-cursor="gallery"
                    data-cursor-label="DRAG ↔"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading="lazy"
                      className="w-full object-cover max-h-[550px]"
                    />
                    <figcaption className="p-6 sm:p-8 bg-neutral-50 dark:bg-[#0c0d12] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-t border-black/[0.08] dark:border-white/[0.08]">
                      <div>
                        <strong className="text-[#0a0b0e] dark:text-white font-medium text-base block sm:inline mr-3">
                          {item.title}
                        </strong>
                        <span className="text-neutral-500 dark:text-[#8e92a4] text-sm">{item.caption}</span>
                      </div>
                      <span className="text-[11px] font-mono text-[#0066ff] shrink-0">
                        {String(idx + 1).padStart(2, '0')} / {String(project.gallery.length).padStart(2, '0')}
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}

          {/* Testimonial Quote */}
          {project.testimonial && (
            <div className="border-t border-black/[0.08] dark:border-white/[0.08] pt-16">
              <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-gradient-to-br dark:from-[#0c0d12] dark:to-[#14151d] border border-black/[0.08] dark:border-white/[0.08] relative overflow-hidden shadow-md dark:shadow-none">
                <Award className="w-10 h-10 text-[#0066ff]/20 absolute top-6 right-6" />
                <blockquote className="text-xl sm:text-2xl font-display text-[#0a0b0e] dark:text-white/95 italic leading-relaxed mb-6">
                  "{project.testimonial.quote}"
                </blockquote>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#0066ff]/20 border border-[#0066ff]/40 flex items-center justify-center font-display font-bold text-[#0066ff]">
                    {project.testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-[#0a0b0e] dark:text-white text-sm">
                      {project.testimonial.author}
                    </div>
                    <div className="text-xs text-neutral-500 dark:text-[#8e92a4] font-mono">
                      {project.testimonial.role}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Spectacular Next Project Transition Footer */}
        <div className="border-t border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#0c0d12] py-20 px-5 sm:px-12 text-center transition-colors">
          <div className="max-w-4xl mx-auto">
            <span className="text-xs font-mono uppercase tracking-widest text-[#0066ff] font-medium block mb-4">
              {isFrench ? 'PROJET SUIVANT' : 'NEXT PROJECT'}
            </span>

            <div
              onClick={() => onNextProject(nextProject.id)}
              className="group cursor-pointer inline-block"
              data-cursor="project"
              data-cursor-label={isFrench ? 'PROJET SUIVANT' : 'NEXT CASE'}
            >
              <h3 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold uppercase tracking-tight text-[#0a0b0e] dark:text-white group-hover:text-[#0066ff] transition-colors flex items-center justify-center gap-4 sm:gap-6">
                <span>{nextProject.title}</span>
                <ArrowRight className="w-8 h-8 sm:w-12 sm:h-12 text-[#0066ff] transition-transform duration-300 group-hover:translate-x-3" />
              </h3>
              <p className="text-sm font-mono text-neutral-500 dark:text-[#8e92a4] mt-3 uppercase tracking-wider">
                {nextProject.category} • {nextProject.year}
              </p>
            </div>

            <div className="mt-12 flex items-center justify-center gap-4">
              <button
                onClick={() => onPrevProject(prevProject.id)}
                className="px-5 py-2.5 rounded-full text-xs font-mono text-neutral-600 dark:text-[#8e92a4] hover:text-[#0a0b0e] dark:hover:text-white bg-black/[0.04] dark:bg-white/[0.04] hover:bg-black/[0.08] dark:hover:bg-white/[0.08] border border-black/10 dark:border-white/10 transition-colors"
              >
                ← {prevProject.title}
              </button>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-[#0a0b0e] dark:text-white bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 transition-colors"
              >
                {isFrench ? 'Fermer' : 'Close'}
              </button>
              <button
                onClick={() => onNextProject(nextProject.id)}
                className="px-5 py-2.5 rounded-full text-xs font-mono text-[#0066ff] hover:text-white bg-[#0066ff]/10 hover:bg-[#0066ff] border border-[#0066ff]/30 transition-all"
              >
                {nextProject.title} →
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
