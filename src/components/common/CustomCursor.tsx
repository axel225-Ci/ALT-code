import React, { useEffect, useState, useRef } from 'react';

export type CursorMode = 'default' | 'pointer' | 'project' | 'text' | 'drag' | 'explore';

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
      const exploreEl = target.closest('[data-cursor="explore"]');
      const buttonEl = target.closest('button, a, [role="button"], input, select, textarea');

      let newMode: CursorMode = 'default';
      let label = '';

      if (projectEl) {
        newMode = 'project';
        label = projectEl.getAttribute('data-cursor-label') || 'VIEW CASE';
      } else if (exploreEl) {
        newMode = 'explore';
        label = exploreEl.getAttribute('data-cursor-label') || 'EXPLORE';
      } else if (buttonEl) {
        newMode = 'pointer';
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

  if (isTouchDevice || !cursor.isVisible) {
    return null;
  }

  const isExpanded = cursor.mode === 'project' || cursor.mode === 'explore';
  const isPointer = cursor.mode === 'pointer';

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {/* Precision Core Dot */}
      <div
        id="custom-cursor-dot"
        className={`fixed top-0 left-0 rounded-full transition-opacity duration-150 will-change-transform ${
          isExpanded ? 'opacity-0 scale-0' : 'opacity-100'
        } ${isPointer ? 'w-2 h-2 bg-[#0066ff]' : 'w-1.5 h-1.5 bg-white'}`}
      />

      {/* Trailing Responsive Ring / Pill */}
      <div
        id="custom-cursor-ring"
        className={`fixed top-0 left-0 rounded-full flex items-center justify-center font-display tracking-wider font-bold transition-all duration-200 ease-out will-change-transform ${
          isExpanded
            ? 'w-24 h-24 bg-[#0066ff] text-white text-[11px] shadow-lg shadow-[#0066ff]/40'
            : isPointer
            ? 'w-10 h-10 border-2 border-[#0066ff]/70 bg-[#0066ff]/10 scale-110'
            : 'w-7 h-7 border border-white/40 bg-white/5'
        }`}
      >
        {isExpanded && (
          <span className="text-center leading-none px-2 uppercase tracking-widest text-[10px] select-none animate-pulse">
            {cursor.text}
          </span>
        )}
      </div>
    </div>
  );
};
