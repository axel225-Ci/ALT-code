import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const motionTokens = {
  duration: {
    instant: 0.1,
    fast: 0.25,
    normal: 0.45,
    slow: 0.8,
    dramatic: 1.2,
    cinematic: 1.8,
  },
  ease: {
    powerOut: 'power3.out',
    powerInOut: 'power3.inOut',
    expoOut: 'expo.out',
    cinematic: [0.16, 1, 0.3, 1] as const, // Cubic bezier for Motion & CSS
    smooth: [0.25, 0.1, 0.25, 1] as const,
  },
} as const;

export const isReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};
