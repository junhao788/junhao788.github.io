'use client';
import { useEffect } from 'react';
import Lenis from 'lenis';
import { setLenis } from '@/lib/scroll-lock';

/**
 * Inertial scrolling for the whole page, so the scroll-driven shots play smoothly instead of stepping.
 * Skipped when the reader asks for reduced motion. Same-page anchor links also glide.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9, anchors: true });
    setLenis(lenis);
    let frame = requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });
    return () => {
      cancelAnimationFrame(frame);
      setLenis(null);
      lenis.destroy();
    };
  }, []);
  return null;
}
