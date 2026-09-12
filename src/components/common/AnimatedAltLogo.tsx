import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';

export type LogoVariant = 'navbar' | 'footer' | 'hero' | 'loader' | 'default';

export interface AnimatedAltLogoProps {
  className?: string;
  size?: number;
  variant?: LogoVariant;
  format?: 'full' | 'mark' | 'horizontal';
  showGlow?: boolean;
  animated?: boolean;
  theme?: 'dark' | 'light';
  id?: string;
}

// Global dispatcher to trigger signature navigation transition
export const triggerAltLogoNav = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('alt-logo-nav-transition'));
  }
};

/**
 * AnimatedAltMark: Centralized Autonomous Vector Mark for ALT-code.
 * Executes an organic, non-linear autonomous rotation cycle with pauses,
 * speed changes, and micro-movements. Responds gently to scroll and
 * accelerates for page transitions.
 */
export const AnimatedAltMark: React.FC<{
  size?: number;
  className?: string;
  variant?: LogoVariant;
  showGlow?: boolean;
  animated?: boolean;
  isInteractive?: boolean;
}> = ({
  size = 36,
  className = '',
  variant = 'default',
  showGlow = false,
  animated = true,
  isInteractive = true,
}) => {
  const [isNavSpinning, setIsNavSpinning] = useState(false);
  const [scrollSpeedOffset, setScrollSpeedOffset] = useState(0);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const markRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(markRef, { once: false, margin: '-20px' });
  const lastScrollY = useRef(0);

  // Check prefers-reduced-motion
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Listen for navigation transition events (ALT-code signature transition)
  useEffect(() => {
    if (typeof window === 'undefined' || !animated) return;

    const handleNav = () => {
      setIsNavSpinning(true);
      const timer = setTimeout(() => {
        setIsNavSpinning(false);
      }, 750);
      return () => clearTimeout(timer);
    };

    window.addEventListener('alt-logo-nav-transition', handleNav);
    return () => window.removeEventListener('alt-logo-nav-transition', handleNav);
  }, [animated]);

  // Subtle scroll velocity reaction (light, non-distracting)
  useEffect(() => {
    if (typeof window === 'undefined' || !animated || isReducedMotion) return;

    let rafId: number;
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        rafId = window.requestAnimationFrame(() => {
          const currentY = window.scrollY;
          const delta = currentY - lastScrollY.current;
          lastScrollY.current = currentY;

          // Cap subtle tilt/rotation offset: ±12 deg max
          const cappedOffset = Math.max(-12, Math.min(12, delta * 0.08));
          setScrollSpeedOffset(cappedOffset);

          // Dampen smoothly back to 0
          setTimeout(() => {
            setScrollSpeedOffset((prev) => prev * 0.7);
          }, 150);

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [animated, isReducedMotion]);

  // Animation class based on variant
  const getAnimationClass = () => {
    if (!animated || isReducedMotion) return '';
    if (isNavSpinning) return 'animate-alt-logo-nav-spin';
    switch (variant) {
      case 'navbar':
        return 'animate-alt-logo-navbar';
      case 'footer':
        return 'animate-alt-logo-footer';
      case 'hero':
        return 'animate-alt-logo-hero';
      case 'loader':
      default:
        return 'animate-alt-logo-organic';
    }
  };

  // Footer special viewport intro sequence
  const isFooter = variant === 'footer';

  return (
    <div
      ref={markRef}
      className={`relative inline-flex items-center justify-center shrink-0 perspective-[800px] select-none ${className}`}
      style={{
        width: size,
        height: Math.round((size * 252) / 280),
      }}
      data-cursor="logo"
      data-cursor-label="ALT"
    >
      {/* Subtle Electric Ambient Glow */}
      {showGlow && (
        <div
          className="absolute -inset-2 rounded-full opacity-60 blur-md pointer-events-none transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(circle at 20% 50%, rgba(0,102,255,0.45) 0%, transparent 70%)',
          }}
        />
      )}

      {/* Autonomous Animated Vector Mark with GPU Transform */}
      <motion.div
        className={`w-full h-full relative z-10 will-change-transform flex items-center justify-center ${getAnimationClass()}`}
        initial={
          isFooter
            ? { opacity: 0.2, scale: 0.85, rotate: -45 }
            : { opacity: 1, scale: 1, rotate: 0 }
        }
        animate={
          isFooter && isInView
            ? { opacity: 1, scale: 1, rotate: 0 }
            : undefined
        }
        transition={{
          duration: 0.85,
          ease: [0.16, 1, 0.3, 1],
        }}
        style={{
          transformOrigin: '50% 50%',
          transform: scrollSpeedOffset
            ? `rotate(${scrollSpeedOffset}deg)`
            : undefined,
          transition: scrollSpeedOffset
            ? 'transform 0.25s ease-out'
            : undefined,
        }}
      >
        <svg
          viewBox="10 5 280 252"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          aria-label="Logo ALT-code"
        >
          {/* TOP ROW: Peanut shape (two connected rounded lobes) */}
          <path
            d="M 109.98 14.60 A 128.25 128.25 0 0 0 190.02 14.60 A 32 32 0 1 1 190.02 75.40 A 128.25 128.25 0 0 0 109.98 75.40 A 32 32 0 1 1 109.98 14.60 Z"
            fill="currentColor"
            className="text-[#0a0b0e] dark:text-white transition-colors duration-300"
          />

          {/* MIDDLE ROW LEFT: Vibrant Cobalt Blue Focal Circle */}
          <circle
            cx="50"
            cy="131.6"
            r="32"
            fill="#0066ff"
            className="transition-colors duration-300"
          />

          {/* MIDDLE ROW RIGHT: Peanut shape */}
          <path
            d="M 159.98 101.20 A 128.25 128.25 0 0 0 240.02 101.20 A 32 32 0 1 1 240.02 162.00 A 128.25 128.25 0 0 0 159.98 162.00 A 32 32 0 1 1 159.98 101.20 Z"
            fill="currentColor"
            className="text-[#0a0b0e] dark:text-white transition-colors duration-300"
          />

          {/* BOTTOM ROW: Peanut shape */}
          <path
            d="M 109.98 187.80 A 128.25 128.25 0 0 0 190.02 187.80 A 32 32 0 1 1 190.02 248.60 A 128.25 128.25 0 0 0 109.98 248.60 A 32 32 0 1 1 109.98 187.80 Z"
            fill="currentColor"
            className="text-[#0a0b0e] dark:text-white transition-colors duration-300"
          />
        </svg>
      </motion.div>
    </div>
  );
};

/**
 * AnimatedAltLogo: Full Brand Component (Mark + Typographic Identity).
 * Reusable across navbar, footer, modals, and branding elements.
 */
export const AnimatedAltLogo: React.FC<AnimatedAltLogoProps> = ({
  className = '',
  size = 36,
  variant = 'default',
  format = 'full',
  showGlow = false,
  animated = true,
  id,
}) => {
  if (format === 'mark') {
    return (
      <AnimatedAltMark
        size={size}
        className={className}
        variant={variant}
        showGlow={showGlow}
        animated={animated}
      />
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-2.5 sm:gap-3.5 select-none group cursor-pointer ${className}`}
      id={id || 'alt-code-brand-identity'}
      data-cursor="logo"
      data-cursor-label="ALT"
    >
      <AnimatedAltMark
        size={size}
        variant={variant}
        showGlow={showGlow}
        animated={animated}
      />

      <div className="flex items-baseline tracking-tighter">
        <span className="font-display font-bold text-lg sm:text-xl md:text-2xl uppercase tracking-wider text-[#0a0b0e] dark:text-white group-hover:text-[#0066ff] transition-colors duration-200">
          ALT
        </span>
        <span className="text-[#0066ff] font-bold text-lg sm:text-xl md:text-2xl -mx-0.5">
          -
        </span>
        <span className="font-sans font-medium text-lg sm:text-xl md:text-2xl lowercase tracking-tight text-[#333742] dark:text-[#e2e4ea] transition-colors duration-200">
          code
        </span>
      </div>
    </div>
  );
};

// Aliases for seamless integration with existing imports
export const AltCodeMark = AnimatedAltMark;
export const AltCodeLogo = AnimatedAltLogo;
