'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useMotionValueEvent, useTransform } from 'framer-motion';
import { projectIndex } from '@/lib/content';
import { scrollToY } from '@/lib/scroll-lock';
import ProjectPlayer from '@/components/showcase/ProjectPlayer';
import { useOnDark } from '@/lib/on-dark';
import { useScene } from './useScene';

const N = projectIndex.length;
const pad = (n: number) => String(n).padStart(2, '0');
const START = 0.03;
const SPAN = 0.94;
const SHUTTER = [0.76, 0, 0.18, 1] as const;

/** Scene progress to a position through the projects, settling on each one before moving to the next. */
function positionAt(progress: number) {
  const raw = Math.min(1, Math.max(0, (progress - START) / SPAN)) * (N - 1);
  const i = Math.min(N - 2, Math.floor(raw));
  const t = Math.min(1, Math.max(0, (raw - i - 0.25) / 0.5));
  return i + t * t * (3 - 2 * t);
}

/** Two digits that roll over when the project changes. */
function Readout({ value }: { value: number }) {
  return (
    <span className="inline-flex overflow-hidden tabular-nums">
      {pad(value + 1)
        .split('')
        .map((d, i) => (
          <span key={i} className="relative inline-block w-[1ch] overflow-hidden">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.span key={d} className="block" initial={{ y: '-100%' }} animate={{ y: '0%' }} exit={{ y: '100%' }} transition={{ duration: 0.45, ease: SHUTTER, delay: i * 0.05 }}>
                {d}
              </motion.span>
            </AnimatePresence>
          </span>
        ))}
    </span>
  );
}

/**
 * Selected work, laid out as a dark media player across the whole section: a heading and a track of every project
 * at the top, covers and the video below. The section is pinned while you scroll through it, and the scroll moves
 * the player from one project to the next.
 */
export default function WorkScene() {
  const { ref, progress, still } = useScene<HTMLElement>();
  const position = useTransform(progress, positionAt);
  const [current, setCurrent] = useState(0);
  const [active, setActive] = useState(false);
  useMotionValueEvent(position, 'change', (p) => setCurrent(Math.round(p)));

  // Only run the player's reel while the section is on screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: '200px' });
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  useOnDark(ref);

  const goTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    scrollToY(top + (START + (SPAN * i) / (N - 1)) * (el.offsetHeight - window.innerHeight));
  };

  // For screen readers and crawlers: every project, in order, as plain content.
  const list = (
    <ol className="sr-only">
      {projectIndex.map((p) => (
        <li key={p.title}>
          <h3>{p.title}</h3>
          <p>
            {p.category}. {p.description} Built with {p.tech.join(', ') || 'to be announced'}.
          </p>
          {p.link && <a href={p.link}>Visit {p.title}</a>}
        </li>
      ))}
    </ol>
  );

  if (still) {
    return (
      <section id="work" aria-labelledby="work-title" className="bg-white px-6 py-28 sm:px-10 lg:px-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/45">[ Selected work ]</p>
        <h2 id="work-title" className="wide mt-3 text-[clamp(2.4rem,6vw,5rem)] font-black uppercase leading-[0.9] tracking-[-0.045em]">
          Every project<span className="ml-[0.06em] inline-block h-[0.16em] w-[0.16em] bg-klein" />
        </h2>
        {list}
        <ol aria-hidden="true" className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {projectIndex.map((p, i) => (
            <li key={p.title}>
              <Image src={p.image} alt="" width={1600} height={1000} className="aspect-[16/10] w-full object-cover object-top ring-1 ring-ink/10" />
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/45">
                {pad(i + 1)} — {p.category}
              </p>
              <p className="font-bold">{p.title}</p>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  // One thin strip under the nav: what this is, a track of every project, and where you are.
  const header = (
    <div className="flex items-center gap-5 border-b border-white/[0.08] pb-3 lg:gap-8">
      <p className="hidden shrink-0 font-mono text-[11px] uppercase tracking-[0.2em] text-white/45 sm:block">[ Selected work ]</p>
      <div className="flex min-w-0 flex-1 items-center gap-1.5">
        {projectIndex.map((p, i) => (
          <button key={p.title} type="button" aria-label={`Go to ${p.title}`} aria-current={i === current ? 'step' : undefined} onClick={() => goTo(i)} className="group flex-1 py-2">
            <span className={`block h-[3px] transition-colors ${i === current ? 'bg-white' : i < current ? 'bg-white/45' : 'bg-white/12 group-hover:bg-white/30'}`} />
          </button>
        ))}
      </div>
      <p className="shrink-0 font-mono text-xs tracking-[0.14em] text-white/45">
        <span className="text-white">
          <Readout value={current} />
        </span>{' '}
        / {pad(N)}
      </p>
    </div>
  );

  const heading = (
    <h2 id="work-title" className="text-center font-signature text-[clamp(2.4rem,4vw,4.2rem)] leading-none">
      Projects
    </h2>
  );

  return (
    <section ref={ref} id="work" aria-labelledby="work-title" className="relative bg-[#0a0a0c] text-white" style={{ height: `${N * 55 + 80}svh` }}>
      {list}
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden pb-14 pt-24 lg:pb-16 lg:pt-24">
        <ProjectPlayer entries={projectIndex} position={position} current={current} active={active} goTo={goTo} header={header} heading={heading} />
      </div>
    </section>
  );
}
