import React, { useState, useEffect } from 'react';
import { AltCodeLogo } from './AltCodeLogo';
import { ArrowUp, Github, Linkedin, Twitter, Mail, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onOpenProjectModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenProjectModal }) => {
  const [parisTime, setParisTime] = useState('');
  const [abidjanTime, setAbidjanTime] = useState('');

  useEffect(() => {
    const updateClocks = () => {
      const now = new Date();
      setParisTime(
        now.toLocaleTimeString('fr-FR', {
          timeZone: 'Europe/Paris',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
      setAbidjanTime(
        now.toLocaleTimeString('fr-FR', {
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
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#060608] text-[#8e92a4] pt-20 pb-12 px-5 sm:px-8 border-t border-white/[0.08] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/[0.08]">
          {/* Brand & Mission Column */}
          <div className="lg:col-span-5 space-y-6">
            <AltCodeLogo size={40} showGlow />
            <p className="text-sm text-[#8e92a4] max-w-sm leading-relaxed font-light">
              Studio digital &amp; agence de création numérique internationale. Nous façonnons des
              produits technologiques audacieux avec une rigueur d’ingénierie sans compromis.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-mono text-white/70">
                Disponibilité studio : Prêts pour de nouveaux défis
              </span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-white">EXPLORER</h4>
            <ul className="space-y-2.5 text-xs font-medium tracking-wide">
              <li>
                <button
                  onClick={() => scrollToSection('work')}
                  className="hover:text-white transition-colors"
                >
                  Work (Projets)
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="hover:text-white transition-colors"
                >
                  What We Build
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('studio')}
                  className="hover:text-white transition-colors"
                >
                  The Studio
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('process')}
                  className="hover:text-white transition-colors"
                >
                  How We Work
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('tech')}
                  className="hover:text-white transition-colors"
                >
                  Stack Technique
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="hover:text-white transition-colors"
                >
                  Contact Direct
                </button>
              </li>
            </ul>
          </div>

          {/* Real Live Studio Clocks & Offices */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-white">
              STUDIO TIMEZONES
            </h4>
            <div className="space-y-3 font-mono text-xs">
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.05] flex items-center justify-between">
                <div>
                  <span className="text-white font-semibold block">Paris, France</span>
                  <span className="text-[10px] text-[#8e92a4]">CET / UTC+1</span>
                </div>
                <div className="text-sm font-bold text-white tracking-wider">
                  {parisTime || '--:--:--'}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.05] flex items-center justify-between">
                <div>
                  <span className="text-white font-semibold block">Abidjan, Côte d'Ivoire</span>
                  <span className="text-[10px] text-[#8e92a4]">GMT / UTC+0</span>
                </div>
                <div className="text-sm font-bold text-[#0066ff] tracking-wider">
                  {abidjanTime || '--:--:--'}
                </div>
              </div>
            </div>
          </div>

          {/* Social & Direct Interaction */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-white">RÉSEAUX &amp; CODE</h4>
            <div className="flex flex-col space-y-2.5 text-xs">
              <a
                href="https://github.com/alt-code-studio"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors group"
              >
                <Github className="w-3.5 h-3.5 text-[#8e92a4] group-hover:text-white" />
                <span>GitHub Studio</span>
                <ArrowUpRight className="w-3 h-3 text-white/30 group-hover:text-white" />
              </a>

              <a
                href="https://linkedin.com/company/alt-code-studio"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors group"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#8e92a4] group-hover:text-white" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3 text-white/30 group-hover:text-white" />
              </a>

              <a
                href="https://x.com/altcode_studio"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors group"
              >
                <Twitter className="w-3.5 h-3.5 text-[#8e92a4] group-hover:text-white" />
                <span>X / Twitter</span>
                <ArrowUpRight className="w-3 h-3 text-white/30 group-hover:text-white" />
              </a>

              <a
                href="mailto:contact@alt-code.studio"
                className="flex items-center gap-2 hover:text-white transition-colors group"
              >
                <Mail className="w-3.5 h-3.5 text-[#8e92a4] group-hover:text-white" />
                <span>Email direct</span>
                <ArrowUpRight className="w-3 h-3 text-white/30 group-hover:text-white" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Back to top Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
          <div className="flex items-center gap-2 text-white/50">
            <span>© {new Date().getFullYear()} ALT-code Studio.</span>
            <span>Tous droits réservés.</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="text-white/40">Conçu &amp; Développé avec précision</span>
            <button
              onClick={scrollToTop}
              className="group flex items-center gap-1.5 text-white hover:text-[#0066ff] transition-colors focus:outline-none"
              aria-label="Retour en haut de page"
            >
              <span>HAUT DE PAGE</span>
              <div className="w-6 h-6 rounded-full bg-white/[0.06] group-hover:bg-[#0066ff] flex items-center justify-center transition-colors">
                <ArrowUp className="w-3 h-3 text-white" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
