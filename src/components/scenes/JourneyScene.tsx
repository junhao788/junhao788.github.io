'use client';
import { useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useTransform, type MotionValue } from 'framer-motion';
import { journey, type JourneyStop } from '@/lib/content';
import { scrollToY } from '@/lib/scroll-lock';
import { useOnDark } from '@/lib/on-dark';
import { useScene } from './useScene';

// Oldest first, the order the playhead meets them.
const stops = [...journey].sort((a, b) => a.from - b.from);
const N = stops.length;
const FIRST = 2021;
const LAST = 2027;
const YEARS = Array.from({ length: LAST - FIRST + 1 }, (_, i) => FIRST + i);
const START = 0.04;
const SPAN = 0.9;
const CUT = [0.76, 0, 0.18, 1] as const;
const pad = (n: number) => String(n).padStart(2, '0');
const pct = (year: number) => ((year - FIRST) / (LAST - FIRST)) * 100;
/** Where the playhead rests on each stop: a little way into it, or its middle if it is short. */
const focus = stops.map((s) => Math.min(s.from + 0.3, (s.from + s.to) / 2));

/** Scene progress to a position through the stops, settling on each before moving on. */
function positionAt(progress: number) {
  const raw = Math.min(1, Math.max(0, (progress - START) / SPAN)) * (N - 1);
  const i = Math.min(N - 2, Math.floor(raw));
  const t = Math.min(1, Math.max(0, (raw - i - 0.3) / 0.4));
  return i + t * t * (3 - 2 * t);
}
const yearAt = (p: number) => {
  const i = Math.min(N - 2, Math.floor(p));
  return focus[i] + (focus[i + 1] - focus[i]) * (p - i);
};
const stamp = (year: number) => `${Math.floor(year)}.${pad(Math.min(12, Math.floor((year % 1) * 12) + 1))}`;

function Track({ name, track, active, onPick }: { name: string; track: JourneyStop['track']; active: number; onPick: (i: number) => void }) {
  return (
    <div className="relative flex h-11 items-center border-b border-white/[0.07]">
      <span className="absolute -left-[4.5rem] w-14 font-mono text-[9px] uppercase tracking-[0.18em] text-white/40 max-sm:hidden">{name}</span>
      {stops.map((s, i) =>
        s.track === track ? (
          <button
            key={`${s.role}-${s.when}`}
            type="button"
            onClick={() => onPick(i)}
            aria-label={`Go to ${s.role}, ${s.when}`}
            style={{ left: `${pct(s.from)}%`, width: `max(${pct(s.to) - pct(s.from)}%, 10px)` }}
            className={`absolute inset-y-1.5 overflow-hidden rounded-md px-2 text-left font-mono text-[9px] uppercase tracking-[0.12em] transition-colors duration-300 ${
              i === active ? 'bg-white text-ink' : track === 'work' ? 'bg-klein text-white/85 hover:bg-[#1d4fd6]' : 'bg-white/[0.08] text-white/60 ring-1 ring-inset ring-white/15 hover:bg-white/15'
            }`}
          >
            <span className="block truncate leading-8">{s.role}</span>
          </button>
        ) : null,
      )}
    </div>
  );
}

function Playhead({ year }: { year: MotionValue<number> }) {
  const left = useTransform(year, (y) => `${pct(y)}%`);
  const label = useTransform(year, stamp);
  return (
    <motion.div style={{ left }} className="pointer-events-none absolute -top-7 bottom-0 z-10 w-px bg-[#ff3b30]">
      <span className="absolute -top-1 left-1/2 -translate-x-1/2 rounded-sm bg-[#ff3b30] px-1.5 py-0.5 font-mono text-[9px] tabular-nums text-white">
        <motion.span>{label}</motion.span>
      </span>
    </motion.div>
  );
}

/** What the playhead is on: the clip, big, cut in like an edit. */
function Viewer({ index }: { index: number }) {
  const s = stops[index];
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.div
        key={index}
        className="absolute inset-0 flex flex-col justify-center overflow-hidden"
        initial={{ clipPath: 'inset(0 100% 0 0)' }}
        animate={{ clipPath: 'inset(0 0% 0 0)', transition: { duration: 0.6, ease: CUT } }}
        exit={{ opacity: 0, transition: { duration: 0.2 } }}
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
          Clip {pad(index + 1)} / {pad(N)} · {s.track === 'work' ? 'Work' : 'Study'}
        </p>
        <p className="wide mt-2 text-[min(9vw,26cqh,8.5rem)] font-black leading-[0.85] tracking-[-0.05em]">{s.when}</p>
        <h3 className="mt-[min(1rem,3cqh)] text-[clamp(1.2rem,min(2.2vw,7cqh),2.1rem)] font-bold leading-tight tracking-tight">{s.role}</h3>
        <p className="mt-1 font-semibold text-[#7d9bff]">{s.org}</p>
        {s.meta && <p className="mt-1 text-sm text-white/55">{s.meta}</p>}
        {s.body && <p className="mt-3 max-w-[46ch] leading-relaxed text-white/75 max-sm:text-sm [@container(max-height:260px)]:hidden">{s.body}</p>}
      </motion.div>
    </AnimatePresence>
  );
}

/**
 * Experience as an edit timeline: work and study on two tracks, each stop a clip placed by date, and a playhead
 * that scrubs through them as you scroll. The viewer above shows the clip under the playhead.
 */
export default function JourneyScene() {
  const { ref, progress, still } = useScene<HTMLElement>();
  useOnDark(ref);
  const position = useTransform(progress, positionAt);
  const year = useTransform(position, yearAt);
  const [active, setActive] = useState(0);
  const [now, setNow] = useState(focus[0]);
  useMotionValueEvent(position, 'change', (p) => setActive(Math.round(p)));
  useMotionValueEvent(year, 'change', (y) => setNow(y));

  // What else was going on at the same time, on the other track.
  const meanwhile = stops.find((s, i) => i !== active && s.track !== stops[active].track && s.from <= now && s.to >= now);

  const goTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    scrollToY(top + (START + (SPAN * i) / (N - 1)) * (el.offsetHeight - window.innerHeight));
  };

  const heading = (
    <div className="flex items-end justify-between gap-6 border-b border-white/[0.08] pb-3">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">[ Experience ]</p>
        <h2 id="experience-title" className="wide mt-2 text-[clamp(1.6rem,2.8vw,2.8rem)] font-black leading-[0.9] tracking-[-0.04em]">
          The journey so far
        </h2>
      </div>
      <p className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 sm:block">Scroll to scrub · click a clip to jump</p>
    </div>
  );

  if (still) {
    return (
      <section id="experience" aria-labelledby="experience-title" className="bg-[#0a0a0c] px-6 py-24 text-white sm:px-10 lg:px-16">
        {heading}
        <ol className="mt-12 grid gap-10">
          {[...stops].reverse().map((s) => (
            <li key={`${s.role}-${s.when}`} className="border-l border-white/20 pl-6">
              <p className="wide text-5xl font-black">{s.when}</p>
              <h3 className="mt-3 text-2xl font-bold">{s.role}</h3>
              <p className="font-semibold text-[#7d9bff]">{s.org}</p>
              {s.meta && <p className="text-sm text-white/55">{s.meta}</p>}
              {s.body && <p className="mt-2 max-w-prose text-white/75">{s.body}</p>}
            </li>
          ))}
        </ol>
      </section>
    );
  }

  return (
    <section ref={ref} id="experience" aria-labelledby="experience-title" className="relative bg-[#0a0a0c] text-white" style={{ height: `${N * 60 + 80}svh` }}>
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden px-6 pb-16 pt-24 sm:px-10 lg:px-16 lg:pb-16">
        {heading}

        {/* The viewer: the clip under the playhead, and what ran alongside it. */}
        <div className="grid min-h-0 flex-1 gap-6 py-6 lg:grid-cols-12 lg:gap-12">
          {/* A size container: the viewer's type scales with the height it has, so it never runs into the timeline. */}
          <div className="relative min-h-0 [container-type:size] lg:col-span-8">
            <Viewer index={active} />
          </div>
          <div className="hidden min-h-0 flex-col justify-center gap-4 overflow-hidden lg:col-span-4 lg:flex [@media(max-height:700px)]:gap-2">
            <dl className="divide-y divide-white/[0.08] border-y border-white/[0.08] font-mono text-[10px] uppercase tracking-[0.16em]">
              {[
                ['Track', stops[active].track === 'work' ? 'V1 · Work' : 'V2 · Study'],
                ['In / out', stops[active].when],
                ['Playhead', stamp(now)],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between py-2.5 [@media(max-height:700px)]:py-1">
                  <dt className="text-white/40">{k}</dt>
                  <dd className="tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
            <AnimatePresence mode="wait" initial={false}>
              {meanwhile ? (
                <motion.div key={meanwhile.role} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="rounded-lg bg-white/[0.04] p-4 ring-1 ring-white/10 [@media(max-height:700px)]:px-3 [@media(max-height:700px)]:py-2">
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/40">Meanwhile, on {meanwhile.track === 'work' ? 'V1' : 'V2'}</p>
                  <p className="mt-2 font-semibold [@media(max-height:700px)]:mt-1 [@media(max-height:700px)]:text-sm">{meanwhile.role}</p>
                  <p className="text-sm text-white/55">{meanwhile.org}</p>
                </motion.div>
              ) : (
                <motion.p key="none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/30">
                  Nothing else on the other track
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* The timeline: a ruler of years, two tracks of clips, and the playhead. */}
        <div className="shrink-0 rounded-xl bg-white/[0.03] p-4 pt-9 ring-1 ring-white/[0.08] sm:pl-24">
          <div className="relative">
            <div className="absolute inset-x-0 -top-7 h-5">
              {YEARS.map((y) => (
                <span key={y} style={{ left: `${pct(y)}%` }} className="absolute top-0 -translate-x-1/2 font-mono text-[9px] tabular-nums text-white/40 first:translate-x-0 last:-translate-x-full">
                  {y}
                </span>
              ))}
              {Array.from({ length: (LAST - FIRST) * 4 + 1 }, (_, k) => (
                <span key={k} style={{ left: `${(k / ((LAST - FIRST) * 4)) * 100}%` }} className={`absolute bottom-0 w-px bg-white/25 ${k % 4 ? 'h-1' : 'h-2'}`} />
              ))}
            </div>
            <Track name="V1 Work" track="work" active={active} onPick={goTo} />
            <Track name="V2 Study" track="study" active={active} onPick={goTo} />
            <Playhead year={year} />
          </div>
        </div>
      </div>
    </section>
  );
}
