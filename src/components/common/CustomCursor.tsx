import React, { useEffect, useState, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';

export type CursorMode = 'default' | 'hover' | 'project' | 'link' | 'drag' | 'view' | 'menu' | 'open';

interface CursorState {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  mode: CursorMode;
  text: string;
  isVisible: boolean;
}

export const CustomCursor: React.FC = () => {
  const [cursor, setCursor] = useState<CursorState>({
    x: -100,
    y: -100,
    targetX: -100,
    targetY: -100,
    mode: 'default',
    text: '',
    isVisible: false,
  });

  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const rafRef = useRef<number | null>(null);
  const posRef = useRef({ x: -100, y: -100, targetX: -100, targetY: -100 });

  useEffect(() => {
    // Detect touch-only devices to avoid rendering cursor on mobile
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouchDevice(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      posRef.current.targetX = e.clientX;
      posRef.current.targetY = e.clientY;

      // Check hover targets for custom cursor tags
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const projectEl = target.closest('[data-cursor="project"]');
      const viewEl = target.closest('[data-cursor="view"]');
      const openEl = target.closest('[data-cursor="open"]');
      const dragEl = target.closest('[data-cursor="drag"]');
      const menuEl = target.closest('[data-cursor="menu"]');
      const linkEl = target.closest('a, [data-cursor="link"]');
      const buttonEl = target.closest('button, [role="button"], input, select, textarea');

      let newMode: CursorMode = 'default';
      let label = '';

      if (projectEl) {
        newMode = 'project';
        label = projectEl.getAttribute('data-cursor-label') || 'VIEW';
      } else if (openEl) {
        newMode = 'open';
        label = openEl.getAttribute('data-cursor-label') || 'OPEN';
      } else if (viewEl) {
        newMode = 'view';
        label = viewEl.getAttribute('data-cursor-label') || 'VIEW';
      } else if (dragEl) {
        newMode = 'drag';
        label = 'DRAG';
      } else if (menuEl) {
        newMode = 'menu';
        label = 'MENU';
      } else if (linkEl) {
        newMode = 'link';
      } else if (buttonEl) {
        newMode = 'hover';
      }

      setCursor((prev) => ({
        ...prev,
        targetX: e.clientX,
        targetY: e.clientY,
        mode: newMode,
        text: label,
        isVisible: true,
      }));
    };

    const handleMouseLeave = () => {
      setCursor((prev) => ({ ...prev, isVisible: false }));
    };

    const handleMouseEnter = () => {
      setCursor((prev) => ({ ...prev, isVisible: true }));
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Smooth RAF damping loop (lerp)
    const updatePosition = () => {
      const ease = 0.18;
      posRef.current.x += (posRef.current.targetX - posRef.current.x) * ease;
      posRef.current.y += (posRef.current.targetY - posRef.current.y) * ease;

      const cursorDot = document.getElementById('custom-cursor-dot');
      const cursorRing = document.getElementById('custom-cursor-ring');

      if (cursorDot && cursorRing) {
        cursorDot.style.transform = `translate3d(${posRef.current.targetX}px, ${posRef.current.targetY}px, 0) translate(-50%, -50%)`;
        cursorRing.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0) translate(-50%, -50%)`;
      }

      rafRef.current = requestAnimationFrame(updatePosition);
    };

    rafRef.current = requestAnimationFrame(updatePosition);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const { resolvedTheme } = useTheme();

  if (isTouchDevice || !cursor.isVisible) {
    return null;
  }

  const isBadge = cursor.mode === 'project' || cursor.mode === 'view' || cursor.mode === 'drag' || cursor.mode === 'menu' || cursor.mode === 'open';
  const isHover = cursor.mode === 'hover';
  const isLink = cursor.mode === 'link';
  const isDark = resolvedTheme === 'dark';

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden" aria-hidden="true">
      {/* Precision Core Dot */}
      <div
        id="custom-cursor-dot"
        className={`fixed top-0 left-0 rounded-full transition-opacity duration-150 will-change-transform ${
          isBadge ? 'opacity-0 scale-0' : 'opacity-100'
        } ${
          isHover || isLink
            ? 'w-2 h-2 bg-[#0066ff]'
            : isDark
            ? 'w-1.5 h-1.5 bg-white'
            : 'w-1.5 h-1.5 bg-[#0a0b0e]'
        }`}
      />

      {/* Trailing Responsive Ring / Pill */}
      <div
        id="custom-cursor-ring"
        className={`fixed top-0 left-0 rounded-full flex items-center justify-center font-display tracking-wider font-bold transition-all duration-200 ease-out will-change-transform ${
          isBadge
            ? 'w-24 h-24 bg-[#0066ff] text-white text-[10px] shadow-2xl shadow-[#0066ff]/50'
            : isHover
            ? 'w-10 h-10 border-2 border-[#0066ff]/70 bg-[#0066ff]/10 scale-110'
            : isLink
            ? isDark
              ? 'w-9 h-9 border border-[#0066ff] bg-white/10'
              : 'w-9 h-9 border border-[#005ce6] bg-black/5'
            : isDark
            ? 'w-7 h-7 border border-white/40 bg-white/5'
            : 'w-7 h-7 border border-black/35 bg-black/5'
        }`}
      >
        {isBadge && (
          <span className="text-center leading-none px-2 uppercase tracking-widest text-[10px] select-none font-bold text-white">
            {cursor.text}
          </span>
        )}
      </div>
    </div>
  );
};
