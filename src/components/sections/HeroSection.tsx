import React, { useState, useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight, Play, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { AltCodeMark } from '../common/AltCodeLogo';
import { AnimatedHeroCharacters } from './AnimatedHeroText';
import { useMagnetic } from '../../animations/cursor/useMagnetic';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';

interface HeroSectionProps {
  onExploreWork: () => void;
  onOpenProjectModal: () => void;
  onOpenCaseStudy: (projectId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreWork,
  onOpenProjectModal,
  onOpenCaseStudy,
}) => {
  const { resolvedTheme } = useTheme();
  const { t, isFrench } = useLanguage();
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const magneticBtnRef = useMagnetic<HTMLButtonElement>({ strength: 0.28 });

  // Mouse tracking for dynamic light and node constellation
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Molecular interactive constellation canvas echoing the ALT-code logo nodes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle nodes: blue node + white peanut pairs
    interface Node {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      isBlue: boolean;
      baseX: number;
      baseY: number;
    }

    const nodes: Node[] = [];
    const count = 36;

    for (let i = 0; i < count; i++) {
      const isBlue = i === 0 || i % 12 === 0;
      const x = Math.random() * width;
      const y = Math.random() * height;
      nodes.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: isBlue ? 5 : Math.random() * 2.5 + 2,
        isBlue,
        baseX: x,
        baseY: y,
      });
    }

    let mouseX = width / 2;
    let mouseY = height / 2;

    const onMove = (e: MouseEvent) => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };
    window.addEventListener('mousemove', onMove);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Connect nodes within proximity
      const isDark = document.documentElement.classList.contains('dark');

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.22;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle =
              nodes[i].isBlue || nodes[j].isBlue
                ? `rgba(0, 102, 255, ${alpha * 1.5})`
                : isDark
                ? `rgba(255, 255, 255, ${alpha * 0.7})`
                : `rgba(10, 11, 14, ${alpha * 0.7})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Draw and animate nodes
      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;

        // Bounce on edges
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        // Gentle mouse interaction
        const mdx = mouseX - node.x;
        const mdy = mouseY - node.y;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mdist < 140) {
          const force = (1 - mdist / 140) * 0.8;
          node.x -= (mdx / mdist) * force * 3;
          node.y -= (mdy / mdist) * force * 3;
        }

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        if (node.isBlue) {
          ctx.fillStyle = isDark ? '#0066FF' : '#005CE6';
          ctx.shadowColor = '#0066FF';
          ctx.shadowBlur = isDark ? 12 : 6;
        } else {
          ctx.fillStyle = isDark ? 'rgba(255, 255, 255, 0.75)' : 'rgba(10, 11, 14, 0.75)';
          ctx.shadowBlur = 0;
        }
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-32 pb-14 px-5 sm:px-8 overflow-hidden bg-[#f6f7f9] dark:bg-[#08080a] text-[#0a0b0e] dark:text-[#f5f5f7] transition-colors duration-300"
    >
      {/* Background Interactive Lighting Follower */}
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-700 ease-out opacity-40"
        style={{
          background: `radial-gradient(900px circle at ${mousePos.x * 100}% ${
            mousePos.y * 100
          }%, rgba(0, 102, 255, 0.14), transparent 70%)`,
        }}
      />

      {/* Subtle Noise Texture & Grid Line */}
      <div className="absolute inset-0 bg-grain opacity-50 dark:opacity-60 pointer-events-none" />

      {/* Interactive Constellation Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none opacity-60 z-0"
      />

      {/* Top Editorial Label Bar */}
      <div className="relative z-10 max-w-7xl mx-auto w-full flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center gap-3"
        >
          <span className="inline-block w-2 h-2 rounded-full bg-[#0066ff] animate-ping" />
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-[#8e92a4]">
            {isFrench
              ? 'Studio de création digitale & Creative Technology'
              : 'Digital Creative Studio & Creative Technology'}
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="hidden md:flex items-center gap-4 text-xs font-mono text-neutral-500 dark:text-[#8e92a4]"
        >
          <span className="text-black/40 dark:text-white/40">
            {isFrench ? 'DISPONIBILITÉ :' : 'AVAILABILITY :'}
          </span>
          <span className="text-emerald-600 dark:text-emerald-400 font-medium">Q2 / Q3 2026</span>
          <span className="text-black/20 dark:text-white/20">•</span>
          <span>PARIS / ABIDJAN</span>
        </motion.div>
      </div>

      {/* Main Massive Editorial Typography */}
      <div className="relative z-10 max-w-7xl mx-auto w-full my-auto py-10 sm:py-16">
        <div className="flex flex-col space-y-2 sm:space-y-4">
          {/* Row 1: Statement */}
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="text-[12vw] sm:text-[9vw] lg:text-[7.5vw] font-display font-extrabold uppercase tracking-tighter leading-[0.88] text-[#0a0b0e] dark:text-white flex flex-wrap items-baseline gap-x-4 sm:gap-x-8"
            >
              <span id="hero-title-concevoir">
                <AnimatedHeroCharacters
                  key={`part1-${isFrench ? 'fr' : 'en'}`}
                  text={isFrench ? 'NOUS CONCEVONS' : 'WE ARCHITECT'}
                  baseDelay={0.1}
                  charStagger={0.022}
                />
              </span>
              <span
                id="hero-title-batir"
                className="text-transparent bg-clip-text bg-gradient-to-r from-[#0a0b0e] via-[#0066ff] to-[#0a0b0e]/50 dark:from-white dark:via-[#3385ff] dark:to-white/40 animate-text-shimmer transition-all duration-300"
              >
                <AnimatedHeroCharacters
                  key={`part2-${isFrench ? 'fr' : 'en'}`}
                  text={isFrench ? '& BÂTISSONS' : '& BUILD'}
                  baseDelay={0.36}
                  charStagger={0.022}
                  hoverColor="text-[#0066ff]"
                />
              </span>
            </motion.h1>
          </div>

          {/* Row 2: Digital Products + Integrated Brand Mark */}
          <div className="overflow-hidden">
            <motion.div
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-[12vw] sm:text-[9vw] lg:text-[7.5vw] font-display font-extrabold uppercase tracking-tighter leading-[0.88] text-[#0a0b0e] dark:text-white flex items-center gap-3 sm:gap-6 flex-wrap"
            >
              <div className="inline-flex items-center justify-center p-2 sm:p-4 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 backdrop-blur-md hover:border-[#0066ff]/50 transition-colors">
                <AltCodeMark size={56} showGlow animated />
              </div>
              <span
                id="hero-title-produits"
                className="text-[#0066ff] animate-glow-blue transition-all duration-300"
              >
                <AnimatedHeroCharacters
                  key={`part3-${isFrench ? 'fr' : 'en'}`}
                  text={isFrench ? 'PRODUITS' : 'DIGITAL'}
                  baseDelay={0.52}
                  charStagger={0.024}
                  hoverColor="text-[#3385ff]"
                />
              </span>
              <span
                id="hero-title-digitaux"
                className="italic font-light text-neutral-800 dark:text-white/90 transition-all duration-300"
              >
                <AnimatedHeroCharacters
                  key={`part4-${isFrench ? 'fr' : 'en'}`}
                  text={isFrench ? 'DIGITAUX' : 'PRODUCTS'}
                  baseDelay={0.68}
                  charStagger={0.024}
                />
              </span>
            </motion.div>
          </div>

          {/* Row 3: That Matter */}
          <div className="overflow-hidden">
            <motion.h2
              id="hero-title-statement"
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-[12vw] sm:text-[9vw] lg:text-[7.5vw] font-display font-extrabold uppercase tracking-tighter leading-[0.88] text-[#0a0b0e]/95 dark:text-white/95"
            >
              <AnimatedHeroCharacters
                key={`part5-${isFrench ? 'fr' : 'en'}`}
                text={isFrench ? 'D’EXCEPTION.' : 'THAT MATTER.'}
                baseDelay={0.78}
                charStagger={0.024}
                highlightPeriod
              />
            </motion.h2>
          </div>
        </div>

        {/* Subtitle & Manifesto Paragraph */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 sm:pt-12 items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="lg:col-span-6"
          >
            <p className="text-base sm:text-lg text-neutral-600 dark:text-[#8e92a4] font-normal leading-relaxed max-w-xl">
              {isFrench ? (
                <>
                  ALT-code est un studio digital de pointe qui fusionne{' '}
                  <strong className="text-black dark:text-white font-medium">direction artistique exigeante</strong>,{' '}
                  <strong className="text-black dark:text-white font-medium">ergonomie chirurgicale</strong> et{' '}
                  <strong className="text-black dark:text-white font-medium">ingénierie logicielle robuste</strong>{' '}
                  pour concevoir des plateformes web, applications mobiles et produits numériques qui
                  laissent une empreinte durable.
                </>
              ) : (
                <>
                  ALT-code is a premier digital studio merging{' '}
                  <strong className="text-black dark:text-white font-medium">uncompromising art direction</strong>,{' '}
                  <strong className="text-black dark:text-white font-medium">surgical ergonomics</strong> and{' '}
                  <strong className="text-black dark:text-white font-medium">robust software engineering</strong>{' '}
                  to craft web platforms, mobile apps, and digital products that make an enduring impact.
                </>
              )}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="lg:col-span-6 flex flex-wrap items-center gap-4 sm:gap-5 justify-start lg:justify-end"
          >
            {/* Primary Action Button */}
            <button
              ref={magneticBtnRef}
              onClick={onOpenProjectModal}
              id="hero-start-project-btn"
              className="group inline-flex items-center gap-3 px-7 py-4 rounded-full text-sm font-semibold uppercase tracking-wider text-white bg-[#0066ff] hover:bg-[#1a75ff] transition-all duration-300 shadow-xl shadow-[#0066ff]/30 hover:shadow-[#0066ff]/50 hover:-translate-y-0.5 active:translate-y-0"
            >
              <Sparkles className="w-4 h-4 text-white" />
              <span>{t.hero.startProject}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>

            {/* Explore Work Scroll Button */}
            <button
              onClick={onExploreWork}
              id="hero-explore-work-btn"
              className="group inline-flex items-center gap-3 px-6 py-4 rounded-full text-sm font-medium tracking-wider uppercase text-neutral-800 dark:text-white/80 hover:text-black dark:hover:text-white bg-black/[0.04] dark:bg-white/[0.04] hover:bg-black/[0.08] dark:hover:bg-white/[0.08] border border-black/10 dark:border-white/10 hover:border-black/20 dark:hover:border-white/20 transition-all duration-300"
            >
              <span>{t.hero.exploreWork}</span>
              <ArrowDown className="w-4 h-4 text-[#0066ff] transition-transform duration-300 group-hover:translate-y-1" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bottom Editorial Dock / Interactive Featured Peek */}
      <div className="relative z-10 max-w-7xl mx-auto w-full pt-6 border-t border-black/[0.08] dark:border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-6 text-xs text-neutral-500 dark:text-[#8e92a4]">
          <div className="flex items-center gap-2">
            <span className="font-mono text-black dark:text-white font-medium">05+</span>
            <span>{isFrench ? 'Produits majeurs' : 'Major Products'}</span>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span className="font-mono text-black dark:text-white font-medium">99.9%</span>
            <span>Uptime &amp; SLA</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-black dark:text-white font-medium">60 FPS</span>
            <span>{isFrench ? 'Expérience fluide' : 'Fluid 60fps'}</span>
          </div>
        </div>

        {/* Featured Case Quick Peek */}
        <div
          onClick={() => onOpenCaseStudy('aged')}
          className="group flex items-center gap-3 px-4 py-2 rounded-full bg-black/[0.03] dark:bg-white/[0.03] hover:bg-black/[0.06] dark:hover:bg-white/[0.07] border border-black/10 dark:border-white/10 hover:border-[#0066ff]/50 cursor-pointer transition-all duration-300"
          data-cursor="project"
          data-cursor-label="PREVIEW"
          id="hero-featured-pill"
        >
          <div className="w-2 h-2 rounded-full bg-[#0066ff] group-hover:scale-125 transition-transform" />
          <span className="text-xs font-mono text-neutral-600 dark:text-[#8e92a4] group-hover:text-black dark:group-hover:text-white transition-colors">
            {t.hero.featuredCase} : <strong className="text-black dark:text-white font-semibold">AGED Platform</strong>
          </span>
          <Play className="w-3 h-3 text-[#0066ff] fill-[#0066ff] ml-1 transition-transform group-hover:translate-x-0.5" />
        </div>
      </div>
    </section>
  );
};
