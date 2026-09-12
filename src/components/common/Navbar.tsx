import React, { useState, useEffect } from 'react';
import { AltCodeLogo, triggerAltLogoNav } from './AltCodeLogo';
import { ArrowUpRight, Menu, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ThemeToggle } from './ThemeToggle';
import { LanguageToggle } from './LanguageToggle';
import { useLanguage } from '../../context/LanguageContext';

interface NavbarProps {
  onOpenProjectModal: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenProjectModal, activeSection }) => {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: t.nav.work, href: '#work', id: 'work' },
    { label: t.nav.services, href: '#services', id: 'services' },
    { label: t.nav.studio, href: '#studio', id: 'studio' },
    { label: t.nav.process, href: '#process', id: 'process' },
    { label: t.nav.contact, href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    triggerAltLogoNav();
    setMobileMenuOpen(false);
    const targetEl = document.querySelector(href);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'py-2.5 sm:py-3.5 bg-[#f6f7f9]/90 dark:bg-[#08080a]/85 backdrop-blur-xl border-b border-black/[0.06] dark:border-white/[0.07] shadow-lg shadow-black/5 dark:shadow-black/60'
            : 'py-3.5 sm:py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
          {/* Brand Logo with permanent organic rotation */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              triggerAltLogoNav();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center group focus:outline-none"
            aria-label="ALT-code Accueil"
            id="nav-brand-logo"
          >
            <AltCodeLogo size={30} variant="navbar" showGlow={isScrolled} />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1.5 p-1.5 rounded-full bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.06] dark:border-white/[0.08] backdrop-blur-md">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  id={`nav-link-${item.id}`}
                  className={`relative px-4 py-1.5 text-xs font-medium tracking-wider uppercase transition-all duration-300 rounded-full ${
                    isActive
                      ? 'text-[#0a0b0e] dark:text-white font-semibold'
                      : 'text-neutral-500 dark:text-[#8e92a4] hover:text-[#0a0b0e] dark:hover:text-white hover:bg-black/[0.03] dark:hover:bg-white/[0.04]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill-active"
                      className="absolute inset-0 rounded-full bg-black/[0.06] dark:bg-white/[0.1] border border-black/10 dark:border-white/10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Action / CTA & Discreet Theme + Language Toggles */}
          <div className="hidden md:flex items-center gap-2.5">
            <LanguageToggle compact={true} />
            <ThemeToggle compact={true} />

            <button
              onClick={onOpenProjectModal}
              id="nav-cta-start-project"
              className="group relative inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#0066ff] hover:bg-[#1a75ff] transition-all duration-300 shadow-lg shadow-[#0066ff]/25 hover:shadow-[#0066ff]/40 hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>{t.nav.cta}</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <LanguageToggle compact={true} />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-toggle"
              className="p-2 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] border border-black/10 dark:border-white/10 text-neutral-800 dark:text-white focus:outline-none"
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Spectacular Full-Screen Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'circle(0% at top right)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at top right)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at top right)' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#f6f7f9] dark:bg-[#08080a] flex flex-col justify-between p-6 sm:p-10 md:hidden text-[#0a0b0e] dark:text-[#f5f5f7]"
            id="mobile-fullscreen-menu"
          >
            {/* Top Bar inside mobile menu */}
            <div className="flex items-center justify-between pb-6 border-b border-black/10 dark:border-white/10">
              <AltCodeLogo size={28} variant="navbar" />
              <div className="flex items-center gap-2">
                <LanguageToggle compact={true} />
                <ThemeToggle compact={true} />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2.5 rounded-full bg-black/[0.06] dark:bg-white/10 text-neutral-900 dark:text-white hover:bg-black/10 dark:hover:bg-white/20 transition-colors"
                  aria-label="Fermer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Nav links with dramatic staggering */}
            <div className="flex flex-col justify-center space-y-4 my-auto py-8">
              {navItems.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + idx * 0.08, duration: 0.4 }}
                  className="text-3xl sm:text-4xl font-display font-bold uppercase tracking-tight text-neutral-800 dark:text-white/80 hover:text-black dark:hover:text-white hover:translate-x-3 transition-all flex items-baseline gap-4"
                >
                  <span className="text-xs font-mono text-[#0066ff]">0{idx + 1}</span>
                  <span>{item.label}</span>
                </motion.a>
              ))}
            </div>

            {/* Mobile Footer & Quick CTA */}
            <div className="pt-6 border-t border-black/10 dark:border-white/10 space-y-4">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenProjectModal();
                }}
                className="w-full py-4 rounded-xl text-center text-sm font-semibold uppercase tracking-wider text-white bg-[#0066ff] hover:bg-[#1a75ff] transition-all flex items-center justify-center gap-2 shadow-xl shadow-[#0066ff]/30"
              >
                <Sparkles className="w-4 h-4" />
                <span>{t.nav.cta} →</span>
              </button>

              <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-[#8e92a4] pt-2">
                <span>ALT-code Studio</span>
                <span className="text-[#0066ff]">Abidjan, Côte d'Ivoire</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
