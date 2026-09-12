import React, { useState, useEffect, useMemo } from 'react';
import { getProjects } from './data/projects';
import { CustomCursor } from './components/common/CustomCursor';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { WorkSection } from './components/sections/WorkSection';
import { CaseStudyModal } from './components/sections/CaseStudyModal';
import { ServicesSection } from './components/sections/ServicesSection';
import { StudioSection } from './components/sections/StudioSection';
import { ProcessSection } from './components/sections/ProcessSection';
import { TechStackSection } from './components/sections/TechStackSection';
import { ContactSection } from './components/sections/ContactSection';
import { ProjectInquiryModal } from './components/sections/ProjectInquiryModal';
import { useLenisScroll } from './animations/scroll/useLenisScroll';
import { useLanguage } from './context/LanguageContext';

export default function App() {
  const { language } = useLanguage();
  const projects = useMemo(() => getProjects(language), [language]);

  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // Pause Lenis smooth scroll when modals are open so mouse wheel and keyboard scrolling work natively
  useLenisScroll(Boolean(activeProjectId || isInquiryModalOpen));

  const activeProject = useMemo(() => {
    return activeProjectId ? projects.find((p) => p.id === activeProjectId) || null : null;
  }, [activeProjectId, projects]);

  // Track active section for navbar highlight
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['work', 'services', 'studio', 'process', 'tech', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            return;
          }
        }
      }
      if (window.scrollY < 300) {
        setActiveSection('hero');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenCaseStudyById = (id: string) => {
    setActiveProjectId(id);
  };

  const handleNextProject = (nextId: string) => {
    setActiveProjectId(nextId);
    const modalEl = document.getElementById('case-study-overlay');
    if (modalEl) modalEl.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrevProject = (prevId: string) => {
    setActiveProjectId(prevId);
    const modalEl = document.getElementById('case-study-overlay');
    if (modalEl) modalEl.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToWork = () => {
    const el = document.getElementById('work');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#f6f7f9] dark:bg-[#08080a] text-[#0a0b0e] dark:text-[#f5f5f7] selection:bg-[#0066ff] selection:text-white relative transition-colors duration-300">
      {/* Precision Custom Cursor */}
      <CustomCursor />

      {/* Global Navigation Bar */}
      <Navbar
        onOpenProjectModal={() => setIsInquiryModalOpen(true)}
        activeSection={activeSection}
      />

      {/* Main Content Sections */}
      <main>
        <HeroSection
          onExploreWork={scrollToWork}
          onOpenProjectModal={() => setIsInquiryModalOpen(true)}
          onOpenCaseStudy={handleOpenCaseStudyById}
        />

        <WorkSection
          projects={projects}
          onSelectProject={(project) => setActiveProjectId(project.id)}
          onOpenProjectModal={() => setIsInquiryModalOpen(true)}
        />

        <ServicesSection onOpenProjectModal={() => setIsInquiryModalOpen(true)} />

        <StudioSection onOpenProjectModal={() => setIsInquiryModalOpen(true)} />

        <ProcessSection />

        <TechStackSection />

        <ContactSection />
      </main>

      {/* Editorial Footer */}
      <Footer onOpenProjectModal={() => setIsInquiryModalOpen(true)} />

      {/* Full-Screen Immersive Case Study View */}
      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProjectId(null)}
        onNextProject={handleNextProject}
        onPrevProject={handlePrevProject}
        allProjects={projects}
      />

      {/* Quick Project Inquiry Modal */}
      <ProjectInquiryModal
        isOpen={isInquiryModalOpen}
        onClose={() => setIsInquiryModalOpen(false)}
      />
    </div>
  );
}
