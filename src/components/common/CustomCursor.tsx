import React, { useEffect, useState, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';

export type CursorMode = 'default' | 'link' | 'project' | 'gallery' | 'video' | 'logo' | 'hover';

interface Position {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
}

export const CustomCursor: React.FC = () => {
  const [mode, setMode] = useState<CursorMode>('default');
  const [customLabel, setCustomLabel] = useState<string>('');
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [isEnabled, setIsEnabled] = useState<boolean>(false);

  const posRef = useRef<Position>({
    x: -100,
    y: -100,
    targetX: -100,
    targetY: -100,
  });

  const rafRef = useRef<number | null>(null);
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';

  // Strict desktop & pointer capability check
  useEffect(() => {
    const checkCapability = (): boolean => {
      if (typeof window === 'undefined') return false;
      const isDesktopWidth = window.innerWidth >= 1024;
      const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
      const canHover = window.matchMedia('(hover: hover)').matches;
      return isDesktopWidth && hasFinePointer && canHover;
    };

    const updateCapability = () => {
      const capable = checkCapability();
      setIsEnabled(capable);
      if (!capable) {
        document.documentElement.classList.remove('has-custom-cursor');
        setIsVisible(false);
      }
    };

    updateCapability();

    // Disable permanently on any touch interaction
    const handleTouch = () => {
      setIsEnabled(false);
      document.documentElement.classList.remove('has-custom-cursor');
    };

    window.addEventListener('resize', updateCapability, { passive: true });
    window.addEventListener('orientationchange', updateCapability, { passive: true });
    window.addEventListener('touchstart', handleTouch, { passive: true, once: true });

    return () => {
      window.removeEventListener('resize', updateCapability);
      window.removeEventListener('orientationchange', updateCapability);
      window.removeEventListener('touchstart', handleTouch);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, []);

  // Cursor tracking & fast target detection
  useEffect(() => {
    if (!isEnabled) return;

    let active = true;

    const handleMouseMove = (e: MouseEvent) => {
      posRef.current.targetX = e.clientX;
      posRef.current.targetY = e.clientY;

      if (!active) return;

      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Hierarchical target detection
      const logoEl = target.closest('[data-cursor="logo"], #alt-code-brand-identity, #nav-brand-logo');
      const videoEl = target.closest('[data-cursor="video"], video, [data-cursor-label="PLAY"]');
      const galleryEl = target.closest('[data-cursor="gallery"], [data-cursor="drag"], [data-cursor-label="DRAG ↔"], [data-cursor-label="DRAG"]');
      const projectEl = target.closest('[data-cursor="project"], [data-cursor="view"], [data-cursor="open"]');
      const linkEl = target.closest('a, [data-cursor="link"]');
      const buttonEl = target.closest('button, [role="button"], input, select, textarea');

      let nextMode: CursorMode = 'default';
      let nextLabel = '';

      if (logoEl) {
        nextMode = 'logo';
        nextLabel = logoEl.getAttribute('data-cursor-label') || 'ALT';
      } else if (videoEl) {
        nextMode = 'video';
        nextLabel = 'PLAY';
      } else if (galleryEl) {
        nextMode = 'gallery';
        nextLabel = 'DRAG ↔';
      } else if (projectEl) {
        nextMode = 'project';
        nextLabel = projectEl.getAttribute('data-cursor-label') || 'VIEW ↗';
      } else if (linkEl) {
        nextMode = 'link';
      } else if (buttonEl) {
        nextMode = 'hover';
      }

      setMode((prev) => (prev !== nextMode ? nextMode : prev));
      setCustomLabel((prev) => (prev !== nextLabel ? nextLabel : prev));
      setIsVisible(true);
      document.documentElement.classList.add('has-custom-cursor');
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
      document.documentElement.classList.remove('has-custom-cursor');
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
      document.documentElement.classList.add('has-custom-cursor');
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Ultra-light inertia damping loop (lerp factor = 0.32: snappy, precise, 0 lag)
    const updatePosition = () => {
      const ease = 0.32;
      posRef.current.x += (posRef.current.targetX - posRef.current.x) * ease;
      posRef.current.y += (posRef.current.targetY - posRef.current.y) * ease;

      const cursorDot = document.getElementById('alt-cursor-dot');
      const cursorContainer = document.getElementById('alt-cursor-container');

      if (cursorDot) {
        cursorDot.style.transform = `translate3d(${posRef.current.targetX}px, ${posRef.current.targetY}px, 0) translate(-50%, -50%)`;
      }
      if (cursorContainer) {
        cursorContainer.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0) translate(-50%, -50%)`;
      }

      rafRef.current = requestAnimationFrame(updatePosition);
    };

    rafRef.current = requestAnimationFrame(updatePosition);

    return () => {
      active = false;
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, [isEnabled]);

  // Completely disabled on mobile/touch/narrow viewports
  if (!isEnabled || !isVisible) {
    return null;
  }

  const isBadge = mode === 'project' || mode === 'gallery' || mode === 'video' || mode === 'logo';
  const isLink = mode === 'link';
  const isHover = mode === 'hover';

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* 1. Hardware-Synchronous Precision Center Dot (0 latency click target) */}
      <div
        id="alt-cursor-dot"
        className={`fixed top-0 left-0 w-1 h-1 rounded-full will-change-transform transition-opacity duration-150 ${
          isBadge ? 'opacity-0 scale-0' : 'opacity-100'
        } ${
          isLink || isHover
            ? 'bg-[#0066ff]'
            : isDark
            ? 'bg-white'
            : 'bg-[#0a0b0e]'
        }`}
      />

      {/* 2. Geometric Reticle / Typographic Compact Badge (Snappy 0.32 lerp) */}
      <div
        id="alt-cursor-container"
        className="fixed top-0 left-0 will-change-transform flex items-center justify-center"
      >
        {/* State A: Minimal Geometric Reticle / Crosshair (Default & Link & Hover) */}
        {!isBadge && (
          <div
            className={`relative flex items-center justify-center transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isLink
                ? 'rotate-45 scale-95 text-[#0066ff]'
                : isHover
                ? 'scale-110 text-[#0066ff]'
                : isDark
                ? 'text-white/70'
                : 'text-[#0a0b0e]/75'
            }`}
          >
            {/* Precision CAD Reticle SVG */}
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="will-change-transform"
            >
              {/* Center aperture ring */}
              <circle
                cx="10"
                cy="10"
                r="2.5"
                stroke="currentColor"
                strokeWidth="0.9"
                strokeOpacity={isHover || isLink ? '0.9' : '0.4'}
              />

              {/* 4 Fine Architectural Crosshair Hairlines */}
              {/* North */}
              <line x1="10" y1="1" x2="10" y2="5" stroke="currentColor" strokeWidth="1" strokeLinecap="square" />
              {/* South */}
              <line x1="10" y1="15" x2="10" y2="19" stroke="currentColor" strokeWidth="1" strokeLinecap="square" />
              {/* West */}
              <line x1="1" y1="10" x2="5" y2="10" stroke="currentColor" strokeWidth="1" strokeLinecap="square" />
              {/* East */}
              <line x1="15" y1="10" x2="19" y2="10" stroke="currentColor" strokeWidth="1" strokeLinecap="square" />

              {/* Subtle corner ticks on hover */}
              {isHover && (
                <>
                  <path d="M 4 7 L 4 4 L 7 4" stroke="currentColor" strokeWidth="0.8" strokeLinecap="square" />
                  <path d="M 16 7 L 16 4 L 13 4" stroke="currentColor" strokeWidth="0.8" strokeLinecap="square" />
                  <path d="M 4 13 L 4 16 L 7 16" stroke="currentColor" strokeWidth="0.8" strokeLinecap="square" />
                  <path d="M 16 13 L 16 16 L 13 16" stroke="currentColor" strokeWidth="0.8" strokeLinecap="square" />
                </>
              )}
            </svg>
          </div>
        )}

        {/* State B: Compact Typographic Architectural Badges */}
        {isBadge && (
          <div
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[3px] font-mono text-[10px] font-semibold tracking-wider uppercase backdrop-blur-md transition-all duration-120 ease-out shadow-lg will-change-transform ${
              isDark
                ? 'bg-[#08080a]/92 text-white border border-white/20 shadow-black/60'
                : 'bg-[#ffffff]/95 text-[#0a0b0e] border border-black/20 shadow-black/10'
            }`}
          >
            {/* Corner Drafting Indicators */}
            {mode !== 'logo' && <span className="w-1 h-1 rounded-full bg-[#0066ff] shrink-0" />}

            {/* Mode Specific Typography */}
            {mode === 'project' && (
              <span className="flex items-center gap-1 leading-none font-bold">
                <span>VIEW</span>
                <span className="text-[#0066ff] font-bold text-[11px] leading-none">↗</span>
              </span>
            )}

            {mode === 'gallery' && (
              <span className="flex items-center gap-1 leading-none font-bold">
                <span>DRAG</span>
                <span className="text-[#0066ff] font-bold text-[11px] leading-none">↔</span>
              </span>
            )}

            {mode === 'video' && (
              <span className="flex items-center gap-1 leading-none font-bold">
                <span>PLAY</span>
              </span>
            )}

            {mode === 'logo' && (
              <span className="flex items-center gap-1.5 leading-none font-bold tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0066ff] shrink-0" />
                <span>ALT</span>
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
