import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';

interface AltCodeLogoProps {
  className?: string;
  size?: number;
  variant?: 'full' | 'mark' | 'horizontal';
  showGlow?: boolean;
  theme?: 'dark' | 'light';
  animated?: boolean;
}

export const AltCodeMark: React.FC<{
  size?: number;
  className?: string;
  showGlow?: boolean;
  theme?: 'dark' | 'light';
  animated?: boolean;
}> = ({ size = 36, className = '', showGlow = false, animated = true }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [scrollAngle, setScrollAngle] = useState(0);
  const lastScrollY = useRef(0);

  // État 5: Responsive to subtle scroll velocity
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentY = window.scrollY;
          const delta = currentY - lastScrollY.current;
          lastScrollY.current = currentY;
          setScrollAngle((prev) => (prev + delta * 0.12) % 360);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 perspective-[800px] cursor-pointer ${className}`}
      style={{ width: size, height: Math.round((size * 252) / 280) }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-cursor="logo"
      data-cursor-label="ALT"
    >
      {showGlow && (
        <div
          className="absolute -inset-1.5 rounded-full opacity-60 blur-md pointer-events-none transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: 'radial-gradient(circle at 20% 50%, rgba(65,117,223,0.5) 0%, transparent 70%)',
          }}
        />
      )}

      {/* 3D Animated Vector Mark */}
      <motion.div
        className="w-full h-full relative z-10 will-change-transform"
        animate={{
          rotateY: isHovered ? 360 : scrollAngle * 0.25,
          rotateZ: isHovered ? 8 : 0,
          scale: isHovered ? 1.08 : 1,
        }}
        initial={{ rotateY: -180, opacity: 0, scale: 0.8 }}
        whileInView={{ rotateY: 0, opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{
          rotateY: {
            duration: isHovered ? 0.85 : 0.6,
            ease: isHovered ? [0.16, 1, 0.3, 1] : 'easeOut',
          },
          scale: { duration: 0.3 },
          rotateZ: { duration: 0.3 },
        }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <svg
          viewBox="10 5 280 252"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          aria-label="Logo ALT-code"
        >
          {/* TOP ROW: Peanut (two connected rounded lobes) */}
          <path
            d="M 109.98 14.60 A 128.25 128.25 0 0 0 190.02 14.60 A 32 32 0 1 1 190.02 75.40 A 128.25 128.25 0 0 0 109.98 75.40 A 32 32 0 1 1 109.98 14.60 Z"
            fill="currentColor"
            className="text-[#0a0b0e] dark:text-white transition-colors duration-300"
          />

          {/* MIDDLE ROW LEFT: Blue Circle with Electric Pulse */}
          <circle
            cx="50"
            cy="131.6"
            r="32"
            fill="#0066ff"
            className={`transition-all duration-300 ${animated ? 'animate-pulse' : ''}`}
            style={{ animationDuration: isHovered ? '1s' : '3s' }}
          />

          {/* MIDDLE ROW RIGHT: Peanut (two connected rounded lobes) */}
          <path
            d="M 159.98 101.20 A 128.25 128.25 0 0 0 240.02 101.20 A 32 32 0 1 1 240.02 162.00 A 128.25 128.25 0 0 0 159.98 162.00 A 32 32 0 1 1 159.98 101.20 Z"
            fill="currentColor"
            className="text-[#0a0b0e] dark:text-white transition-colors duration-300"
          />

          {/* BOTTOM ROW: Peanut (two connected rounded lobes) */}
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

export const AltCodeLogo: React.FC<AltCodeLogoProps> = ({
  className = '',
  size = 38,
  variant = 'full',
  showGlow = false,
  theme: explicitTheme,
  animated = true,
}) => {
  if (variant === 'mark') {
    return (
      <AltCodeMark
        size={size}
        className={className}
        showGlow={showGlow}
        animated={animated}
      />
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-3.5 select-none group cursor-pointer ${className}`}
      id="alt-code-brand-identity"
      data-cursor="logo"
      data-cursor-label="ALT"
    >
      <AltCodeMark
        size={size}
        showGlow={showGlow}
        animated={animated}
      />
      <div className="flex items-baseline tracking-tighter">
        <span
          className="font-display font-bold text-xl md:text-2xl uppercase tracking-wider text-[#0a0b0e] dark:text-white group-hover:text-[#0066ff] transition-colors duration-200"
        >
          ALT
        </span>
        <span className="text-[#0066ff] font-bold text-xl md:text-2xl -mx-0.5">
          -
        </span>
        <span
          className="font-sans font-medium text-xl md:text-2xl lowercase tracking-tight text-[#333742] dark:text-[#e2e4ea] transition-colors duration-200"
        >
          code
        </span>
      </div>
    </div>
  );
};
