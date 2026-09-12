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
      id: 'hospitality',
      label: isFrench ? 'Hôtellerie & Luxe' : 'Luxury Hospitality',
      match: (cat: string) =>
        cat.toLowerCase().includes('luxury') ||
        cat.toLowerCase().includes('luxe') ||
        cat.toLowerCase().includes('hôtellerie') ||
        cat.toLowerCase().includes('commerce'),
    },
    {
      id: 'mobile',
      label: isFrench ? 'Mobile (Dart & Flutter)' : 'Mobile (Dart & Flutter)',
      match: (cat: string) =>
        cat.toLowerCase().includes('mobile') ||
        cat.toLowerCase().includes('dart') ||
        cat.toLowerCase().includes('flutter'),
    },
  ];

  const currentFilter = categories.find((c) => c.id === selectedCategory) || categories[0];
  const filteredProjects = projects.filter((p) => currentFilter.match(p.category));

  const getCleanDomain = (url?: string) => {
    if (!url) return '';
    try {
      const parsed = new URL(url);
      const host = parsed.hostname.replace(/^www\./, '');
      const path = parsed.pathname !== '/' ? parsed.pathname.replace(/\/$/, '') : '';
      return host + path;
    } catch {
      return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
    }
  };

  const handleImageClick = (project: Project) => {
    if (project.websiteUrl) {
      window.open(project.websiteUrl, '_blank', 'noopener,noreferrer');
    } else {
      onSelectProject(project);
    }
  };

  const renderStatusBadge = (project: Project, size: 'sm' | 'md' = 'sm') => {
    if (!project.statusLabel) return null;
    const isInProgress = project.status === 'in_progress';

    if (isInProgress) {
      return (
        <span
          className={`inline-flex items-center gap-1.5 rounded-full font-mono uppercase tracking-wider font-semibold border ${
            size === 'sm' ? 'px-2.5 py-0.5 text-[10px]' : 'px-3 py-1 text-xs'
          } bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30 shadow-sm`}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
          </span>
          <span>{project.statusLabel}</span>
        </span>
      );
    }

    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full font-mono uppercase tracking-wider font-semibold border ${
          size === 'sm' ? 'px-2.5 py-0.5 text-[10px]' : 'px-3 py-1 text-xs'
        } bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30 shadow-sm`}
      >
        <span className="inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
        <span>{project.statusLabel}</span>
      </span>
    );
  };

  return (
    <section id="work" className="relative py-14 sm:py-24 lg:py-36 bg-[#f6f7f9] dark:bg-[#08080a] border-t border-black/[0.08] dark:border-white/[0.08] transition-colors duration-300">
      <div className="container-fluid">
        {/* Section Header with Massive Editorial Hierarchy */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 pb-8 sm:pb-16 border-b border-black/[0.08] dark:border-white/[0.08]">
          <div>
            <div className="flex items-center gap-2.5 sm:gap-3 mb-3 sm:mb-4">
              <span className="w-2 h-2 rounded-full bg-[#0066ff]" />
              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-[#8e92a4]">
                {t.work.sectionNumber}
              </span>
            </div>
            <SplitTextReveal
              as="h2"
              className="text-mobile-section-title sm:text-fluid-section-title font-display font-extrabold uppercase tracking-tighter text-[#0a0b0e] dark:text-white"
            >
              {isFrench ? 'PROJETS CHOISIS.' : 'SELECTED WORK.'}
            </SplitTextReveal>
          </div>

          <div className="max-w-md">
            <p className="text-neutral-600 dark:text-[#8e92a4] text-xs sm:text-base leading-relaxed">
              {t.work.description}
            </p>
          </div>
        </div>

        {/* Category Filters Bar */}
        <div className="flex items-center gap-2 py-5 sm:py-8 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-1 text-xs font-mono text-neutral-500 dark:text-[#8e92a4] mr-2 sm:mr-3 shrink-0">
            <Filter className="w-3.5 h-3.5 text-[#0066ff]" />
            <span>{isFrench ? 'FILTRER :' : 'FILTER :'}</span>
          </div>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs tracking-wider transition-all duration-200 ${
                selectedCategory === cat.id
                  ? 'bg-neutral-900 text-white dark:bg-white dark:text-black font-semibold shadow-md'
                  : 'bg-black/[0.04] text-neutral-600 hover:text-black hover:bg-black/[0.08] dark:bg-white/[0.04] dark:text-[#8e92a4] dark:hover:text-white dark:hover:bg-white/[0.08]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Editorial Project Compositions with Varied Formats */}
        <div className="space-y-12 sm:space-y-24 lg:space-y-40 pt-4 sm:pt-10">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const formattedIndex = (index + 1).toString().padStart(2, '0');
              const isEven = index % 2 === 0;
              const isFeaturedSpotlight = index === 0;
              const isPanoramic = index === 3;
              const primaryMetric = project.results?.[0];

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
                  {/* ====================================================================
                      DEDICATED MOBILE LAYOUT (< lg):
                      Strictly ordered:
                      1. NUMÉRO
                      2. TITRE
                      3. IMAGE (grande, claire, immédiatement identifiable)
                      4. DESCRIPTION & IMPACT METRIC
                      5. TECHNOLOGIES
                      6. CTA
                      ==================================================================== */}
                  <div className="lg:hidden flex flex-col space-y-3.5 sm:space-y-4">
                    {/* 1. NUMÉRO & METADATA */}
                    <div className="flex items-baseline justify-between border-b border-black/[0.08] dark:border-white/[0.08] pb-2.5">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="font-mono text-2xl sm:text-3xl font-extrabold text-neutral-400 dark:text-white/40">
                          {formattedIndex}
                        </span>
                        {renderStatusBadge(project, 'sm')}
                        {isFeaturedSpotlight && (
                          <span className="px-2 py-0.5 rounded-full text-[9px] font-mono uppercase tracking-widest bg-[#0066ff]/10 text-[#0066ff] border border-[#0066ff]/30">
                            {isFrench ? 'PHARE' : 'FLAGSHIP'}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-[11px] font-mono">
                        <span className="text-[#0066ff] uppercase tracking-wider font-semibold">
                          {project.category}
                        </span>
                        <span className="text-black/30 dark:text-white/30">•</span>
                        <span className="text-neutral-500 dark:text-[#8e92a4]">{project.year}</span>
                      </div>
                    </div>

                    {/* 2. TITRE */}
                    <div className="pt-0.5">
                      <h3
                        onClick={() => onSelectProject(project)}
                        className="text-mobile-project-title font-display font-extrabold uppercase tracking-tight text-[#0a0b0e] dark:text-white active:text-[#0066ff] transition-colors"
                      >
                        {project.title}
                      </h3>
                      <p className="text-xs font-heading text-neutral-500 dark:text-[#8e92a4] tracking-wide mt-1">
                        {project.subtitle}
                      </p>
                    </div>

                    {/* 3. IMAGE — Grande, claire, immédiatement identifiable avec barre de connexion navigateur */}
                    <div
                      onClick={() => handleImageClick(project)}
                      className="relative rounded-2xl overflow-hidden bg-neutral-900 border border-black/[0.08] dark:border-white/[0.08] active:scale-[0.99] transition-transform shadow-lg cursor-pointer group/mobilecard"
                      title={isFrench ? 'Cliquez pour ouvrir le site officiel en direct' : 'Click to visit official live website'}
                    >
                      {/* Browser mockup header */}
                      <div className="flex items-center justify-between px-3 py-2 bg-[#0c0d12] border-b border-white/[0.08] text-[10px] font-mono text-white/70">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-[#ff5f56]" />
                          <span className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
                          <span className="w-2 h-2 rounded-full bg-[#27c93f]" />
                        </div>
                        <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.08] text-[10px] text-white/90 max-w-[200px] truncate">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                          <span className="truncate">{getCleanDomain(project.websiteUrl)}</span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 font-semibold uppercase">
                          <ExternalLink className="w-2.5 h-2.5" />
                        </span>
                      </div>

                      <ProjectParallaxImage
                        src={project.coverImage}
                        alt={`Projet ${project.title}`}
                        aspectRatio="aspect-[16/10]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />
                      <div className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md text-[10px] font-mono text-white/90 border border-white/10">
                        Client : {project.client}
                      </div>
                      <div className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-[#0066ff] text-[10px] font-semibold text-white uppercase tracking-wider flex items-center gap-1 shadow-md">
                        <span>{isFrench ? 'Ouvrir le site' : 'Open Site'}</span>
                        <ExternalLink className="w-3 h-3" />
                      </div>
                    </div>

                    {/* 4. DESCRIPTION & IMPACT METRIC */}
                    <div className="space-y-2.5 pt-1">
                      <p className="text-xs sm:text-sm text-neutral-600 dark:text-[#8e92a4] leading-relaxed">
                        {project.shortDescription}
                      </p>

                      {primaryMetric && (
                        <div className="p-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.06] dark:border-white/[0.06] flex items-center gap-3">
                          <span className="text-xl sm:text-2xl font-display font-extrabold text-[#0066ff] dark:text-[#38bdf8]">
                            {primaryMetric.value}
                          </span>
                          <div className="text-[11px] text-neutral-600 dark:text-[#8e92a4]">
                            <span className="font-semibold block text-[#0a0b0e] dark:text-white">
                              {primaryMetric.label}
                            </span>
                            <span>{primaryMetric.subtext}</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* 5. TECHNOLOGIES */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-black/[0.03] text-neutral-700 dark:bg-white/[0.04] dark:text-[#8e92a4] border border-black/[0.06] dark:border-white/[0.06]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-2 py-1 rounded-full text-[11px] font-mono text-neutral-400 dark:text-white/40">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>

                    {/* 6. CTA — Double action connectée */}
                    <div className="pt-2 flex items-center gap-2">
                      <button
                        onClick={() => onSelectProject(project)}
                        className="flex-1 py-3 px-3 rounded-full bg-black/[0.05] dark:bg-white/[0.08] text-[#0a0b0e] dark:text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 border border-black/[0.08] dark:border-white/[0.08] active:bg-black/[0.1] transition-colors"
                      >
                        <span>{isFrench ? 'Étude de cas' : 'Case Study'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                      {project.websiteUrl && (
                        <a
                          href={project.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 py-3 px-3 rounded-full bg-[#0066ff] text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md shadow-[#0066ff]/25 active:bg-[#0052cc] transition-colors"
                          aria-label="Live link"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
                          <span>{isFrench ? 'Site officiel' : 'Live Site'}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* ====================================================================
                      DESKTOP EDITORIAL LAYOUT (hidden on mobile, visible on lg:)
                      ==================================================================== */}
                  <div className="hidden lg:block">
                    {/* Varied Rhythms: Spotlight format for index 0, Asymmetrical for others */}
                    {isFeaturedSpotlight ? (
                      /* Format 1: Grand Flagship Showcase */
                      <div className="flex flex-col space-y-8">
                        {/* Top Header metadata */}
                        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-black/[0.08] dark:border-white/[0.08] pb-4">
                          <div className="flex items-center gap-3.5 flex-wrap">
                            <span className="font-mono text-3xl sm:text-5xl font-extrabold text-neutral-300 dark:text-white/30 group-hover:text-[#0066ff] transition-colors duration-300">
                              {formattedIndex}
                            </span>
                            {renderStatusBadge(project, 'md')}
                            <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-[#0066ff]/10 text-[#0066ff] border border-[#0066ff]/30">
                              {isFrench ? 'PROJET PHARE' : 'FLAGSHIP PROJECT'}
                            </span>
                            <span className="text-xs font-mono uppercase tracking-widest text-[#0066ff] font-medium hidden sm:inline">
                              {project.category}
                            </span>
                          </div>

                          <div className="flex items-center gap-4 text-xs font-mono text-neutral-500 dark:text-[#8e92a4]">
                            <span>Client : {project.client}</span>
                            <span>•</span>
                            <span>{project.year}</span>
                          </div>
                        </div>

                        {/* Giant Immersive Visual Card */}
                        <div
                          onClick={() => handleImageClick(project)}
                          className="relative rounded-3xl overflow-hidden bg-neutral-900 border border-black/[0.08] dark:border-white/[0.08] cursor-pointer group/img shadow-2xl transition-all duration-500 hover:border-[#0066ff]/40"
                          data-cursor="project"
                          data-cursor-label="VISIT SITE"
                          title={isFrench ? 'Cliquez pour ouvrir le site officiel en direct' : 'Click to visit official live site'}
                        >
                          {/* Connected Browser Mockup Header */}
                          <div className="flex items-center justify-between px-4 sm:px-5 py-2.5 sm:py-3 bg-[#0c0d12] border-b border-white/[0.08] text-xs font-mono text-white/70">
                            <div className="flex items-center gap-2">
                              <div className="flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                                <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                                <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                              </div>
                              <span className="text-[11px] text-white/40 ml-2 hidden sm:inline">
                                {isFrench ? 'Site officiel connecté' : 'Official Connected Site'}
                              </span>
                            </div>

                            {/* Connected URL address pill */}
                            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.08] text-[11px] text-white/90 max-w-[280px] sm:max-w-[340px] truncate">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                              <span className="truncate">{getCleanDomain(project.websiteUrl)}</span>
                            </div>

                            {/* Status & Live Link */}
                            <div className="flex items-center gap-2">
                              <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 font-semibold uppercase tracking-wider">
                                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                <span className="hidden sm:inline">{isFrench ? 'En direct' : 'Live'}</span>
                                <ExternalLink className="w-3 h-3 ml-0.5 opacity-80" />
                              </span>
                            </div>
                          </div>

                          <ProjectParallaxImage
                            src={project.coverImage}
                            alt={`Projet ${project.title}`}
                            aspectRatio="aspect-[16/9] sm:aspect-[21/9]"
                          />

                          {/* Atmospheric gradient */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent transition-opacity duration-300 group-hover/img:opacity-70" />

                          {/* Floating live metric chip */}
                          {primaryMetric && (
                            <div className="absolute top-16 left-6 p-4 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/15 text-white flex items-center gap-3 shadow-xl">
                              <span className="text-2xl sm:text-3xl font-display font-extrabold text-[#38bdf8]">
                                {primaryMetric.value}
                              </span>
                              <div className="text-left">
                                <div className="text-xs font-medium uppercase tracking-wider">{primaryMetric.label}</div>
                                <div className="text-[10px] font-mono text-white/60">{primaryMetric.subtext}</div>
                              </div>
                            </div>
                          )}

                          {/* Bottom action prompt */}
                          <div className="absolute bottom-6 right-6 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300">
                            <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0066ff] text-white text-xs font-semibold uppercase tracking-wider shadow-lg shadow-[#0066ff]/40">
                              <span>{isFrench ? 'Ouvrir le site officiel' : 'Open Official Site'}</span>
                              <ExternalLink className="w-4 h-4" />
                            </span>
                          </div>
                        </div>

                        {/* Bottom Description & Tags */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pt-2">
                          <div className="lg:col-span-6">
                            <h3
                              onClick={() => onSelectProject(project)}
                              className="text-4xl sm:text-6xl font-display font-extrabold uppercase tracking-tight text-[#0a0b0e] dark:text-white group-hover:text-[#0066ff] group-hover:translate-x-2 cursor-pointer transition-all duration-300"
                              data-cursor="project"
                              data-cursor-label="VIEW PROJECT"
                            >
                              {project.title}
                            </h3>
                            <p className="font-heading text-sm text-neutral-500 dark:text-[#8e92a4] tracking-wide mt-2">
                              {project.subtitle}
                            </p>
                          </div>

                          <div className="lg:col-span-6 flex flex-col justify-between">
                            <p className="text-sm sm:text-base text-neutral-600 dark:text-[#8e92a4] leading-relaxed mb-4">
                              {project.shortDescription}
                            </p>
                            <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-black/[0.06] dark:border-white/[0.06]">
                              <div className="flex flex-wrap gap-2">
                                {project.technologies.slice(0, 4).map((tech) => (
                                  <span
                                    key={tech}
                                    className="px-3 py-1 rounded-full text-xs font-mono bg-black/[0.03] text-neutral-700 dark:bg-white/[0.04] dark:text-[#8e92a4] border border-black/[0.06] dark:border-white/[0.06]"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>

                              <div className="flex items-center gap-3">
                                <button
                                  onClick={() => onSelectProject(project)}
                                  className="px-4 py-2 rounded-full border border-black/15 dark:border-white/15 text-xs font-semibold uppercase tracking-wider text-[#0a0b0e] dark:text-white hover:border-[#0066ff] hover:text-[#0066ff] transition-colors flex items-center gap-1.5"
                                >
                                  <span>{isFrench ? 'Étude de cas' : 'Case Study'}</span>
                                  <ArrowUpRight className="w-3.5 h-3.5" />
                                </button>
                                {project.websiteUrl && (
                                  <a
                                    href={project.websiteUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-4 py-2 rounded-full bg-[#0066ff] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#1a75ff] transition-colors flex items-center gap-1.5 shadow-md shadow-[#0066ff]/25"
                                  >
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
                                    <span>{isFrench ? 'Site officiel' : 'Live Site'}</span>
                                    <ExternalLink className="w-3.5 h-3.5" />
                                  </a>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      /* Format 2: Asymmetrical Editorial Composition */
                      <div
                        className={`grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-14 items-center ${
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
                            <div className="flex items-center gap-3">
                              <span className="font-mono text-3xl sm:text-4xl font-bold text-neutral-300 dark:text-white/30 group-hover:text-[#0066ff] transition-colors duration-300">
                                {formattedIndex}
                              </span>
                              {renderStatusBadge(project, 'sm')}
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-xs font-mono uppercase tracking-widest text-[#0066ff] font-medium">
                                {project.category}
                              </span>
                              <span className="text-xs font-mono text-black/30 dark:text-white/30">•</span>
                              <span className="text-xs font-mono text-neutral-500 dark:text-white/40">{project.year}</span>
                            </div>
                          </div>

                          {/* Project Title with displacement on hover */}
                          <h3
                            onClick={() => onSelectProject(project)}
                            className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold uppercase tracking-tight text-[#0a0b0e] dark:text-white group-hover:text-[#0066ff] group-hover:translate-x-2 cursor-pointer transition-all duration-300"
                            data-cursor="project"
                            data-cursor-label="VIEW PROJECT"
                          >
                            {project.title}
                          </h3>

                          <p className="font-heading text-sm text-neutral-500 dark:text-[#8e92a4] tracking-wide mt-2 mb-4">
                            {project.subtitle}
                          </p>

                          <p className="text-sm sm:text-base text-neutral-600 dark:text-[#8e92a4] leading-relaxed mb-6">
                            {project.shortDescription}
                          </p>

                          {/* Impact highlight metric */}
                          {primaryMetric && (
                            <div className="mb-6 p-4 rounded-2xl bg-black/[0.02] dark:bg-white/[0.02] border border-black/[0.06] dark:border-white/[0.06] flex items-center gap-4">
                              <div className="text-2xl font-display font-extrabold text-[#0066ff] dark:text-[#38bdf8]">
                                {primaryMetric.value}
                              </div>
                              <div className="text-xs text-neutral-600 dark:text-[#8e92a4]">
                                <span className="font-semibold block text-[#0a0b0e] dark:text-white">{primaryMetric.label}</span>
                                <span>{primaryMetric.subtext}</span>
                              </div>
                            </div>
                          )}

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

                          {/* Case Study & Live Site Dual Triggers */}
                          <div className="flex flex-wrap items-center gap-3 pt-2">
                            <button
                              onClick={() => onSelectProject(project)}
                              className="group/btn inline-flex items-center gap-2 px-4 py-2 rounded-full border border-black/15 dark:border-white/15 text-xs font-semibold uppercase tracking-wider text-[#0a0b0e] dark:text-white hover:border-[#0066ff] hover:text-[#0066ff] transition-colors focus:outline-none"
                              data-cursor="open"
                              data-cursor-label="OPEN"
                            >
                              <span>{isFrench ? 'Étude de cas' : 'Case Study'}</span>
                              <ArrowUpRight className="w-3.5 h-3.5 text-[#0a0b0e] dark:text-white group-hover/btn:text-[#0066ff] transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                            </button>

                            {project.websiteUrl && (
                              <a
                                href={project.websiteUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0066ff] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#1a75ff] transition-colors shadow-md shadow-[#0066ff]/20"
                                title={isFrench ? 'Visiter la plateforme en direct' : 'Visit live platform'}
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
                                <span>{isFrench ? 'Site officiel' : 'Live Platform'}</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        </div>

                        {/* Right/Left Editorial Visual Column */}
                        <div
                          className={`lg:col-span-7 ${
                            isEven ? 'lg:order-2' : 'lg:order-1'
                          }`}
                        >
                          <div
                            onClick={() => handleImageClick(project)}
                            className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-neutral-900 border border-black/[0.08] dark:border-white/[0.08] cursor-pointer group/img shadow-2xl transition-all duration-500 hover:border-[#0066ff]/40 hover:shadow-black/20 dark:hover:shadow-black/80"
                            data-cursor="project"
                            data-cursor-label="VISIT SITE"
                            title={isFrench ? 'Cliquez pour ouvrir le site officiel en direct' : 'Click to visit official live site'}
                          >
                            {/* Connected Browser Mockup Header */}
                            <div className="flex items-center justify-between px-4 py-2.5 bg-[#0c0d12] border-b border-white/[0.08] text-xs font-mono text-white/70">
                              <div className="flex items-center gap-2">
                                <div className="flex items-center gap-1.5">
                                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                                  <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                                  <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                                </div>
                                <span className="text-[10px] text-white/40 ml-1.5 hidden sm:inline">
                                  {isFrench ? 'Connecté' : 'Connected'}
                                </span>
                              </div>

                              {/* Connected URL address pill */}
                              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.08] text-[10px] sm:text-[11px] text-white/90 max-w-[240px] truncate">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                                <span className="truncate">{getCleanDomain(project.websiteUrl)}</span>
                              </div>

                              {/* Status & Live Link */}
                              <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 font-semibold uppercase tracking-wider">
                                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                <span className="hidden sm:inline">{isFrench ? 'En direct' : 'Live'}</span>
                                <ExternalLink className="w-3 h-3 ml-0.5 opacity-80" />
                              </div>
                            </div>

                            <ProjectParallaxImage
                              src={project.coverImage}
                              alt={`Projet ${project.title}`}
                              aspectRatio={isPanoramic ? 'aspect-[21/9]' : 'aspect-[16/10] sm:aspect-[16/9]'}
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
                            <div className="absolute top-14 right-5 sm:right-6 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300">
                              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0066ff] text-white text-xs font-semibold uppercase tracking-wider shadow-lg shadow-[#0066ff]/40">
                                <span>{isFrench ? 'Ouvrir le site officiel' : 'Open Official Site'}</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* End of Portfolio Editorial CTA */}
        <div className="mt-28 sm:mt-36 p-8 sm:p-12 rounded-3xl bg-neutral-100 dark:bg-gradient-to-br dark:from-[#0f1015] dark:to-[#14151d] border border-black/[0.08] dark:border-white/[0.08] flex flex-col md:flex-row items-center justify-between gap-8 transition-colors">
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
            data-cursor="open"
            data-cursor-label="START"
          >
            <Sparkles className="w-4 h-4" />
            <span>{isFrench ? 'Lancer un projet ensemble' : 'Launch a project together'}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
