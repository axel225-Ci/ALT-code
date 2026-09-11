import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { isReducedMotion } from '../motionConfig';

gsap.registerPlugin(ScrollTrigger);

interface SplitTextRevealProps {
  children: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'div' | 'span';
  delay?: number;
  stagger?: number;
  triggerOnScroll?: boolean;
}

export const SplitTextReveal: React.FC<SplitTextRevealProps> = ({
  children,
  className = '',
  as: Component = 'h2',
  delay = 0,
  stagger = 0.04,
  triggerOnScroll = true,
}) => {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || isReducedMotion()) return;

    const words = el.querySelectorAll('.split-word-inner');
    if (!words.length) return;

    if (triggerOnScroll) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          words,
          { y: '110%', opacity: 0 },
          {
            y: '0%',
            opacity: 1,
            duration: 0.9,
            stagger,
            delay,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      }, el);

      return () => ctx.revert();
    } else {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          words,
          { y: '110%', opacity: 0 },
          {
            y: '0%',
            opacity: 1,
            duration: 0.9,
            stagger,
            delay,
            ease: 'power3.out',
          }
        );
      }, el);

      return () => ctx.revert();
    }
  }, [delay, stagger, triggerOnScroll]);

  const words = children.split(' ');

  return (
    <Component
      // @ts-ignore
      ref={containerRef}
      className={`overflow-hidden inline-flex flex-wrap ${className}`}
    >
      {words.map((word, idx) => (
        <span key={idx} className="inline-block overflow-hidden mr-[0.25em] last:mr-0">
          <span className="split-word-inner inline-block will-change-transform">{word}</span>
        </span>
      ))}
    </Component>
  );
};
