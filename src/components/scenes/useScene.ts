'use client';
import { useRef } from 'react';
import { type MotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/**
 * Progress (0 to 1) through a pinned scene: 0 when its top reaches the top of the screen,
 * 1 when its bottom reaches the bottom. `still` is true when the reader asks for reduced motion,
 * in which case scenes render their final frame without pinning.
 */
export function useScene<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null);
  const still = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  // Passed through a function on purpose: Framer otherwise hands opacity and transform mappings of a raw
  // scroll value to the browser's scroll timeline, which loses track of the page under smooth scrolling.
  const progress = useTransform(scrollYProgress, (v) => v);
  return { ref, progress, still };
}

/** A blur filter, or none when nothing is blurred (a filter at 0 still costs a compositing layer). */
export const blur = (px: number) => (px < 0.05 ? 'none' : `blur(${px.toFixed(2)}px)`);

const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);

/**
 * A shot that comes into focus over [start, start + inLen] and dissolves over [end - outLen, end].
 * Returns opacity, scale and filter motion values for that window.
 */
export function useShot(progress: MotionValue<number>, start: number, end: number, fadeIn = true, fadeOut = true) {
  const len = end - start;
  const phase = (p: number) => {
    const t = (p - start) / len;
    const enter = fadeIn ? clamp01(t / 0.3) : t >= 0 ? 1 : 0;
    const exit = fadeOut ? clamp01((t - 0.7) / 0.3) : 0;
    return { enter, exit, inside: t >= 0 && t <= 1 };
  };
  const opacity = useTransform(progress, (p) => {
    const { enter, exit, inside } = phase(p);
    return inside ? enter * (1 - exit) : 0;
  });
  const scale = useTransform(progress, (p) => {
    const { enter, exit } = phase(p);
    return 0.86 + 0.14 * enter + 0.18 * exit;
  });
  const filter = useTransform(progress, (p) => {
    const { enter, exit } = phase(p);
    return blur((1 - enter) * 14 + exit * 14);
  });
  return { opacity, scale, filter };
}
