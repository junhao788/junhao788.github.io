'use client';
import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const chapters = [
  { id: 'top', label: 'Hello' },
  { id: 'intro', label: 'Intro' },
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'cv', label: 'CV' },
  { id: 'contact', label: 'Contact' },
];

// The whole page reads as a 90 second spot; the timecode runs with the scroll.
const RUNTIME_SECONDS = 90;
const FPS = 24;
const pad = (n: number) => String(Math.floor(n)).padStart(2, '0');

function Corner({ className }: { className: string }) {
  return (
    <span className={`absolute h-4 w-4 ${className}`}>
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/70" />
      <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-white/70" />
    </span>
  );
}

/**
 * Broadcast overlay over the whole site: a thin frame with crosshair corners, a running timecode,
 * the current chapter and a scrubber. It never takes clicks, and inverts over white scenes.
 */
export default function Hud() {
  const { scrollYProgress } = useScroll();
  const timecode = useTransform(scrollYProgress, (p) => {
    const t = Math.min(Math.max(p, 0), 1) * RUNTIME_SECONDS;
    return `00:${pad(t / 60)}:${pad(t % 60)}:${pad((t * FPS) % FPS)}`;
  });
  const [chapter, setChapter] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setChapter(chapters.findIndex((c) => c.id === entry.target.id));
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    for (const c of chapters) {
      const el = document.getElementById(c.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div data-hud aria-hidden="true" className="pointer-events-none fixed inset-0 z-[150] font-mono text-[10px] uppercase tracking-[0.16em] text-white mix-blend-difference sm:text-[11px]">
      <div className="absolute inset-3 border border-white/15 sm:inset-5">
        <Corner className="-left-2 -top-2" />
        <Corner className="-right-2 -top-2" />
        <Corner className="-bottom-2 -left-2" />
        <Corner className="-bottom-2 -right-2" />
      </div>

      <div className="absolute bottom-6 left-6 flex items-center gap-3 sm:bottom-9 sm:left-10 lg:left-12">
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
          Rec
        </span>
        <motion.span className="tabular-nums text-white/80">{timecode}</motion.span>
      </div>

      <div className="absolute bottom-6 right-6 flex items-center gap-3 sm:bottom-9 sm:right-10 lg:right-12">
        <span className="tabular-nums text-white/80">
          {pad(chapter + 1)} / {pad(chapters.length)}
          <span className="hidden sm:inline"> — {chapters[chapter]?.label}</span>
        </span>
        <span className="relative hidden h-px w-24 bg-white/25 sm:block">
          <motion.span style={{ scaleX: scrollYProgress }} className="absolute inset-0 origin-left bg-white" />
        </span>
      </div>
    </div>
  );
}
