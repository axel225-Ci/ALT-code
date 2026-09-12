import React, { useEffect, useState, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';

export type CursorMode = 'default' | 'link' | 'project' | 'gallery' | 'video' | 'logo' | 'hover' | 'scroll';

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
  const [isMouseDown, setIsMouseDown] = useState<boolean>(false);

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

  // Cursor tracking & interactive target detection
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
      const scrollEl = target.closest('[data-cursor="scroll"], [data-cursor-label="SCROLL"], #custom-scrollbar-rail');
      const logoEl = target.closest('[data-cursor="logo"], #alt-code-brand-identity, #nav-brand-logo');
      const videoEl = target.closest('[data-cursor="video"], video, [data-cursor-label="PLAY"]');
      const galleryEl = target.closest('[data-cursor="gallery"], [data-cursor="drag"], [data-cursor-label="DRAG ↔"], [data-cursor-label="DRAG"]');
      const projectEl = target.closest('[data-cursor="project"], [data-cursor="view"], [data-cursor="open"]');
      const linkEl = target.closest('a, [data-cursor="link"]');
      const buttonEl = target.closest('button, [role="button"], input, select, textarea');

      let nextMode: CursorMode = 'default';
      let nextLabel = '';

      if (scrollEl) {
        nextMode = 'scroll';
        nextLabel = scrollEl.getAttribute('data-cursor-label') || 'SCROLL';
      } else if (logoEl) {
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

    const handleMouseDown = () => setIsMouseDown(true);
    const handleMouseUp = () => setIsMouseDown(false);

    const handleMouseLeave = () => {
      setIsVisible(false);
      document.documentElement.classList.remove('has-custom-cursor');
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
      document.documentElement.classList.add('has-custom-cursor');
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Smooth bubble trailing inertia loop (lerp factor = 0.20 for smooth fluid follow)
    const updatePosition = () => {
      const ease = 0.20;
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
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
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

  const isBadge = mode === 'project' || mode === 'gallery' || mode === 'video' || mode === 'logo' || mode === 'scroll';
  const isLink = mode === 'link';
  const isHover = mode === 'hover';

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* 1. Precision Central Dot (Immediate hardware tracking) */}
      <div
        id="alt-cursor-dot"
        className={`fixed top-0 left-0 rounded-full will-change-transform transition-all duration-150 ${
          isBadge
            ? 'opacity-0 scale-0 w-0 h-0'
            : isLink || isHover
            ? 'w-2 h-2 opacity-100 bg-[#0066ff]'
            : isDark
            ? 'w-1.5 h-1.5 opacity-100 bg-white'
            : 'w-1.5 h-1.5 opacity-100 bg-[#0a0b0e]'
        }`}
      />

      {/* 2. Fluid Trailing Bubble (Smooth inertia damping) */}
      <div
        id="alt-cursor-container"
        className="fixed top-0 left-0 will-change-transform flex items-center justify-center"
      >
        <div
          className={`rounded-full flex items-center justify-center text-center transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isMouseDown ? 'scale-90' : 'scale-100'
          } ${
            /* State 1: Action Bubble with Typographic Label (Projects, Gallery, Video, Logo) */
            isBadge
              ? 'w-24 h-24 bg-[#0066ff] text-white shadow-2xl shadow-[#0066ff]/40 border border-white/20 backdrop-blur-md'
              : /* State 2: Interactive Magnetic Hover Bubble (Links, Buttons, Controls) */
              isLink || isHover
              ? 'w-14 h-14 bg-[#0066ff]/15 border border-[#0066ff] shadow-lg shadow-[#0066ff]/25 backdrop-blur-[2px]'
              : /* State 3: Ambient Default Trailing Bubble */
              isDark
              ? 'w-10 h-10 border border-white/35 bg-white/[0.04] backdrop-blur-[1px]'
              : 'w-10 h-10 border border-black/30 bg-black/[0.03] backdrop-blur-[1px]'
          }`}
        >
          {/* Label inside the enlarged action bubble */}
          {isBadge && (
            <div className="flex flex-col items-center justify-center px-2 animate-in fade-in zoom-in-95 duration-200">
              {mode === 'project' && (
                <div className="flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  <span>{customLabel || 'VIEW'}</span>
                  <span className="text-white/80 text-sm leading-none">↗</span>
                </div>
              )}

              {mode === 'scroll' && (
                <div className="flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  <span>{customLabel || 'SCROLL'}</span>
                  <span className="text-white/80 text-sm leading-none">↕</span>
                </div>
              )}

              {mode === 'gallery' && (
                <div className="flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  <span>DRAG</span>
                  <span className="text-white/80 text-sm leading-none">↔</span>
                </div>
              )}

              {mode === 'video' && (
                <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-white">
                  PLAY
                </div>
              )}

              {mode === 'logo' && (
                <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-white">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                  <span>ALT</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

