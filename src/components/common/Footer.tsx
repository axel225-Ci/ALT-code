import React, { useState, useEffect } from 'react';
import { AltCodeLogo } from './AltCodeLogo';
import { ArrowUp, Github, Linkedin, Twitter, Mail, ArrowUpRight } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { useLanguage } from '../../context/LanguageContext';

interface FooterProps {
  onOpenProjectModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenProjectModal }) => {
  const { t, isFrench } = useLanguage();
  const [parisTime, setParisTime] = useState('');
  const [abidjanTime, setAbidjanTime] = useState('');

  useEffect(() => {
    const updateClocks = () => {
      const now = new Date();
      setParisTime(
        now.toLocaleTimeString(isFrench ? 'fr-FR' : 'en-US', {
          timeZone: 'Europe/Paris',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
      setAbidjanTime(
        now.toLocaleTimeString(isFrench ? 'fr-FR' : 'en-US', {
          timeZone: 'Africa/Abidjan',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
    };

    updateClocks();
    const interval = setInterval(updateClocks, 1000);
    return () => clearInterval(interval);
  }, [isFrench]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#eceef3] dark:bg-[#060608] text-neutral-600 dark:text-[#8e92a4] pt-12 pb-8 sm:pt-20 sm:pb-12 px-4 sm:px-8 border-t border-black/[0.08] dark:border-white/[0.08] overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-12 pb-10 sm:pb-16 border-b border-black/[0.08] dark:border-white/[0.08]">
          {/* Brand & Mission Column */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            <AltCodeLogo size={36} variant="footer" showGlow />
            <p className="text-sm text-neutral-600 dark:text-[#8e92a4] max-w-sm leading-relaxed font-light">
              {isFrench
                ? 'Studio digital & agence de création numérique internationale. Nous façonnons des produits technologiques audacieux avec une rigueur d’ingénierie sans compromis.'
                : 'International digital studio & creative engineering collective. We architect and build bold digital products with uncompromising engineering rigor.'}
            </p>

            <div className="flex items-center gap-3 pt-2">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
              <span className="text-xs font-mono text-neutral-700 dark:text-white/70">
                {isFrench
                  ? 'Disponibilité studio : Prêts pour de nouveaux défis'
                  : 'Studio availability : Accepting new high-impact commissions'}
              </span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-900 dark:text-white">
              {isFrench ? 'EXPLORER' : 'EXPLORE'}
            </h4>
            <ul className="space-y-2.5 text-xs font-medium tracking-wide">
              <li>
                <button
                  onClick={() => scrollToSection('work')}
                  className="hover:text-black dark:hover:text-white transition-colors"
                >
                  {t.nav.work}
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="hover:text-black dark:hover:text-white transition-colors"
                >
                  {t.nav.services}
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('studio')}
                  className="hover:text-black dark:hover:text-white transition-colors"
                >
                  {t.nav.studio}
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('process')}
                  className="hover:text-black dark:hover:text-white transition-colors"
                >
                  {t.nav.process}
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('tech')}
                  className="hover:text-black dark:hover:text-white transition-colors"
                >
                  {t.nav.tech}
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="hover:text-black dark:hover:text-white transition-colors"
                >
                  {t.nav.contact}
                </button>
              </li>
            </ul>
          </div>

          {/* Real Live Studio Clocks & Offices */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-900 dark:text-white">
              {isFrench ? 'FUSEAUX HORAIRES STUDIO' : 'STUDIO TIMEZONES'}
            </h4>
            <div className="space-y-3 font-mono text-xs">
              <div className="p-3.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.02] border border-black/[0.06] dark:border-white/[0.05] flex items-center justify-between">
                <div>
                  <span className="text-neutral-900 dark:text-white font-semibold block">Paris, France</span>
                  <span className="text-[10px] text-neutral-500 dark:text-[#8e92a4]">CET / UTC+1</span>
                </div>
                <div className="text-sm font-bold text-neutral-900 dark:text-white tracking-wider">
                  {parisTime || '--:--:--'}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.02] border border-black/[0.06] dark:border-white/[0.05] flex items-center justify-between">
                <div>
                  <span className="text-neutral-900 dark:text-white font-semibold block">Abidjan, Côte d'Ivoire</span>
                  <span className="text-[10px] text-neutral-500 dark:text-[#8e92a4]">GMT / UTC+0</span>
                </div>
                <div className="text-sm font-bold text-[#0066ff] tracking-wider">
                  {abidjanTime || '--:--:--'}
                </div>
              </div>
            </div>
          </div>

          {/* Social & Direct Interaction */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-900 dark:text-white">
              {isFrench ? 'RÉSEAUX & CODE' : 'NETWORKS & CODE'}
            </h4>
            <div className="flex flex-col space-y-2.5 text-xs">
              <a
                href="https://github.com/alt-code-studio"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-black dark:hover:text-white transition-colors group"
              >
                <Github className="w-3.5 h-3.5 text-neutral-500 dark:text-[#8e92a4] group-hover:text-black dark:group-hover:text-white" />
                <span>GitHub Studio</span>
                <ArrowUpRight className="w-3 h-3 text-black/30 dark:text-white/30 group-hover:text-black dark:group-hover:text-white" />
              </a>

              <a
                href="https://linkedin.com/company/alt-code-studio"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-black dark:hover:text-white transition-colors group"
              >
                <Linkedin className="w-3.5 h-3.5 text-neutral-500 dark:text-[#8e92a4] group-hover:text-black dark:group-hover:text-white" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3 text-black/30 dark:text-white/30 group-hover:text-black dark:group-hover:text-white" />
              </a>

              <a
                href="https://x.com/altcode_studio"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-black dark:hover:text-white transition-colors group"
              >
                <Twitter className="w-3.5 h-3.5 text-neutral-500 dark:text-[#8e92a4] group-hover:text-black dark:group-hover:text-white" />
                <span>X / Twitter</span>
                <ArrowUpRight className="w-3 h-3 text-black/30 dark:text-white/30 group-hover:text-black dark:group-hover:text-white" />
              </a>

              <a
                href="mailto:contact@alt-code.studio"
                className="flex items-center gap-2 hover:text-black dark:hover:text-white transition-colors group"
              >
                <Mail className="w-3.5 h-3.5 text-neutral-500 dark:text-[#8e92a4] group-hover:text-black dark:group-hover:text-white" />
                <span>{isFrench ? 'Email direct' : 'Direct email'}</span>
                <ArrowUpRight className="w-3 h-3 text-black/30 dark:text-white/30 group-hover:text-black dark:group-hover:text-white" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Back to top Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
          <div className="flex items-center gap-2 text-neutral-500 dark:text-white/50">
            <span>© {new Date().getFullYear()} ALT-code Studio.</span>
            <span>{isFrench ? 'Tous droits réservés.' : 'All rights reserved.'}</span>
          </div>

          <div className="flex items-center gap-6">
            <ThemeToggle compact={false} />
            <button
              onClick={scrollToTop}
              className="group flex items-center gap-1.5 text-neutral-800 dark:text-white hover:text-[#0066ff] transition-colors focus:outline-none"
              aria-label={isFrench ? 'Retour en haut de page' : 'Back to top'}
            >
              <span>{isFrench ? 'HAUT DE PAGE' : 'BACK TO TOP'}</span>
              <div className="w-6 h-6 rounded-full bg-black/[0.06] dark:bg-white/[0.06] group-hover:bg-[#0066ff] flex items-center justify-center transition-colors">
                <ArrowUp className="w-3 h-3 text-neutral-800 dark:text-white group-hover:text-white" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
