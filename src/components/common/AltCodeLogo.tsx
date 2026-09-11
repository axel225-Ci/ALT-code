import React from 'react';
import { useTheme } from '../../context/ThemeContext';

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
}> = ({ size = 36, className = '', showGlow = false, theme: explicitTheme, animated = false }) => {
  let activeTheme: 'dark' | 'light' = 'dark';
  try {
    const { resolvedTheme } = useTheme();
    activeTheme = explicitTheme || resolvedTheme;
  } catch {
    activeTheme = explicitTheme || (typeof document !== 'undefined' && document.documentElement.classList.contains('light') ? 'light' : 'dark');
  }

  const whiteColor = activeTheme === 'dark' ? '#FFFFFF' : '#08080A';
  const blueColor = activeTheme === 'dark' ? '#0066FF' : '#005CE6';

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 ${className}`}
      style={{ width: size, height: (size * 68) / 90 }}
    >
      {showGlow && (
        <div
          className="absolute -inset-1 rounded-full opacity-60 blur-md pointer-events-none transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: 'radial-gradient(circle at 25% 50%, rgba(0,102,255,0.45) 0%, transparent 70%)',
          }}
        />
      )}

      <svg
        viewBox="0 0 100 76"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full h-full relative z-10 transition-transform duration-300 ${
          animated ? 'hover:scale-105' : ''
        }`}
        aria-label="Logo ALT-code"
      >
        {/* TOP ROW: Peanut (two connected rounded lobes) */}
        <path
          d="M 40 22 C 40 13.5 46.5 7 55 7 C 60 7 64 9.5 66.5 13.5 C 69 9.5 73 7 78 7 C 86.5 7 93 13.5 93 22 C 93 30.5 86.5 37 78 37 C 73 37 69 34.5 66.5 30.5 C 64 34.5 60 37 55 37 C 46.5 37 40 30.5 40 22 Z"
          fill={whiteColor}
          className="transition-colors duration-300"
        />

        {/* MIDDLE ROW LEFT: Distinct Electric Blue Circle */}
        <circle
          cx="17"
          cy="38"
          r="13"
          fill={blueColor}
          className={animated ? 'animate-pulse' : ''}
          style={{ animationDuration: '3s' }}
        />

        {/* MIDDLE ROW RIGHT: Peanut (two connected rounded lobes) */}
        <path
          d="M 47 38 C 47 29.5 53.5 23 62 23 C 67 23 71 25.5 73.5 29.5 C 76 25.5 80 23 85 23 C 93.5 23 100 29.5 100 38 C 100 46.5 93.5 53 85 53 C 80 53 76 50.5 73.5 46.5 C 71 50.5 67 53 62 53 C 53.5 53 47 46.5 47 38 Z"
          fill={whiteColor}
          className="transition-colors duration-300"
        />

        {/* BOTTOM ROW: Peanut (two connected rounded lobes) */}
        <path
          d="M 33 54 C 33 45.5 39.5 39 48 39 C 53 39 57 41.5 59.5 45.5 C 62 41.5 66 39 71 39 C 79.5 39 86 45.5 86 54 C 86 62.5 79.5 69 71 69 C 66 69 62 66.5 59.5 62.5 C 57 66.5 53 69 48 69 C 39.5 69 33 62.5 33 54 Z"
          fill={whiteColor}
          className="transition-colors duration-300"
        />
      </svg>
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
  let activeTheme: 'dark' | 'light' = 'dark';
  try {
    const { resolvedTheme } = useTheme();
    activeTheme = explicitTheme || resolvedTheme;
  } catch {
    activeTheme = explicitTheme || (typeof document !== 'undefined' && document.documentElement.classList.contains('light') ? 'light' : 'dark');
  }

  if (variant === 'mark') {
    return (
      <AltCodeMark
        size={size}
        className={className}
        showGlow={showGlow}
        theme={activeTheme}
        animated={animated}
      />
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-3.5 select-none group cursor-pointer ${className}`}
      id="alt-code-brand-identity"
    >
      <AltCodeMark
        size={size}
        showGlow={showGlow}
        theme={activeTheme}
        animated={animated}
      />
      <div className="flex items-baseline tracking-tighter">
        <span
          className={`font-display font-bold text-xl md:text-2xl uppercase tracking-wider ${
            activeTheme === 'dark' ? 'text-white' : 'text-[#08080a]'
          } group-hover:text-[#0066ff] transition-colors duration-200`}
        >
          ALT
        </span>
        <span className="text-[#0066ff] font-bold text-xl md:text-2xl -mx-0.5">
          -
        </span>
        <span
          className={`font-sans font-medium text-xl md:text-2xl lowercase tracking-tight ${
            activeTheme === 'dark' ? 'text-[#e2e4ea]' : 'text-[#1c1d22]'
          }`}
        >
          code
        </span>
      </div>
    </div>
  );
};
