'use client';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useTransform, type MotionValue } from 'framer-motion';
import { ArrowUpRight, Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import type { IndexEntry } from '@/lib/content';

const pad = (n: number) => String(n).padStart(2, '0');
const clock = (s: number) => `${pad(Math.floor(s / 60))}:${pad(Math.floor(s % 60))}`;
const FRAME = 4;
const EASE = [0.16, 1, 0.3, 1] as const;
const smooth = (v: number, a: number, b: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** The project's logo, or its name set as a wordmark until there is one. */
function Mark({ entry, className = '' }: { entry: IndexEntry; className?: string }) {
  if (entry.logo) {
    // eslint-disable-next-line @next/next/no-img-element -- logos are small static files
    return <img src={entry.logo} alt="" className={`object-contain ${className}`} />;
  }
  return <span className={`wide font-black uppercase leading-[0.85] tracking-[-0.04em] ${className}`}>{entry.title}</span>;
}

/** One cover in the row: slides, shrinks and dims with its distance from the one in the middle. */
function Cover({ entry, index, position, current, onPick }: { entry: IndexEntry; index: number; position: MotionValue<number>; current: number; onPick: (i: number) => void }) {
  const d = useTransform(position, (p) => index - p);
  const x = useTransform(d, (v) => `${v * 118}%`);
  const scale = useTransform(d, (v) => 1 - Math.min(Math.abs(v), 2.5) * 0.15);
  const opacity = useTransform(d, (v) => 1 - smooth(Math.abs(v), 1.7, 2.6));
  const zIndex = useTransform(d, (v) => 100 - Math.round(Math.abs(v) * 10));
  const filter = useTransform(d, (v) => `brightness(${1 - Math.min(Math.abs(v), 1.5) * 0.35}) saturate(${1 - Math.min(Math.abs(v), 1) * 0.4})`);
  const frame = useTransform(d, (v) => Math.max(0, 1 - Math.abs(v) * 2.5));
  const isFront = index === current;

  return (
    <motion.button
      type="button"
      onClick={() => onPick(index)}
      aria-label={isFront ? `Play ${entry.title}` : `Go to ${entry.title}`}
      style={{ x, scale, opacity, zIndex }}
      className="absolute left-1/2 top-1/2 ml-[calc(var(--w)/-2)] w-[var(--w)] -translate-y-1/2 text-left [--w:min(34cqw,calc(100cqh-5rem))]"
    >
      <motion.span aria-hidden="true" style={{ opacity: frame }} className="absolute -inset-2 -bottom-9 rounded-[1.1rem] border border-white/25 bg-white/[0.06] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)]" />
      <motion.span style={{ filter }} className="relative block aspect-square overflow-hidden rounded-xl bg-neutral-900 ring-1 ring-white/10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={entry.image} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover object-left-top" />
        <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_35%,rgba(0,0,0,0.85))]" />
        <Mark entry={entry} className="absolute bottom-3 right-3 max-h-[22%] max-w-[78%] text-right text-[clamp(0.8rem,1.35vw,1.35rem)] text-white" />
      </motion.span>
      <span className="relative mt-3 block truncate text-center font-mono text-[9px] uppercase tracking-[0.22em] text-white/70">{entry.title}</span>
    </motion.button>
  );
}

/**
 * The project's video, or until there is one a reel cut from its screens: the site panning slowly, then its
 * phone captures three at a time. Reports how far through it is to the player bar.
 */
function Reel({ entry, playing, progress, onTime }: { entry: IndexEntry; playing: boolean; progress: MotionValue<number>; onTime: (now: number, total: number) => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const frames = useMemo(() => {
    const groups: string[][] = [];
    for (let i = 0; i < entry.shots.length; i += 3) groups.push(entry.shots.slice(i, i + 3));
    return [{ wide: entry.image, shots: [] as string[] }, ...groups.map((shots) => ({ wide: '', shots }))];
  }, [entry]);
  const [frame, setFrame] = useState(0);
  const elapsed = useRef(0);
  const total = frames.length * FRAME;

  // Run the reel's clock while playing.
  useEffect(() => {
    if (entry.video || !playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      elapsed.current = (elapsed.current + (now - last) / 1000) % total;
      last = now;
      progress.set(elapsed.current / total);
      onTime(elapsed.current, total);
      setFrame(Math.floor(elapsed.current / FRAME));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [entry.video, playing, total, progress, onTime]);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (playing) v.play().catch(() => {});
    else v.pause();
  }, [playing]);

  if (entry.video) {
    return (
      <video
        ref={video}
        src={entry.video}
        muted
        loop
        playsInline
        autoPlay
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          if (!v.duration) return;
          progress.set(v.currentTime / v.duration);
          onTime(v.currentTime, v.duration);
        }}
        className="absolute inset-0 h-full w-full object-cover"
      />
    );
  }

  const f = frames[frame] ?? frames[0];
  return (
    <AnimatePresence initial={false}>
      <motion.div key={frame} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }}>
        {f.wide ? (
          <motion.img
            src={f.wide}
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-left-top"
            initial={{ scale: 1.02, x: '0%' }}
            animate={{ scale: 1.14, x: '-4%' }}
            transition={{ duration: FRAME + 1, ease: 'linear' }}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center gap-[4%] bg-[radial-gradient(circle_at_50%_40%,#1d2a5c,#07080c_70%)]">
            {f.shots.map((src, k) => (
              <motion.img
                key={src}
                src={src}
                alt=""
                className="h-[84%] rounded-[0.9rem] object-cover object-top shadow-[0_20px_40px_-10px_rgba(0,0,0,0.8)] ring-1 ring-white/15"
                initial={{ y: '14%', opacity: 0 }}
                animate={{ y: k === 1 ? '-4%' : '3%', opacity: 1 }}
                transition={{
                  duration: 0.9,
                  delay: 0.1 + k * 0.12,
                  ease: EASE,
                }}
              />
            ))}
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

const BARS = Array.from({ length: 72 }, (_, i) => Math.round(22 + 78 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.37 + 0.5))));

type Props = {
  entries: IndexEntry[];
  position: MotionValue<number>;
  current: number;
  active: boolean;
  goTo: (i: number) => void;
  /** A strip set across the top of the player. */
  header: ReactNode;
  /** The section's title, set above the covers. */
  heading: ReactNode;
};

/**
 * The work section as a dark player, edge to edge: the projects as covers in a row (the one in the middle is the
 * one the scroll has reached), its video beside them, and a now-playing bar along the bottom.
 */
export default function ProjectPlayer({ entries, position, current, active, goTo, header, heading }: Props) {
  const entry = entries[current];
  const [paused, setPaused] = useState(false);
  const progress = useMotionValue(0);
  const played = useMotionTemplate`inset(0 ${useTransform(progress, (p) => (1 - p) * 100)}% 0 0)`;
  const [time, setTime] = useState({ now: 0, total: 0 });
  const second = useRef(-1);
  const onTime = useMemo(
    () => (now: number, total: number) => {
      const s = Math.floor(now);
      if (s === second.current) return;
      second.current = s;
      setTime({ now: s, total });
    },
    [],
  );

  const pick = (i: number) => {
    if (i !== current) return goTo(i);
    setPaused((p) => !p);
  };
  const playing = active && !paused;
  const host = entry.link?.replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, '');

  return (
    <div className="flex h-full min-h-0 w-full min-w-0 flex-col">
      {/* The section's heading and track, passed in. */}
      <div className="shrink-0 px-6 sm:px-10 lg:px-16">{header}</div>

      {/* Covers on the left; the video on the right. */}
      <div className="grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)_auto] gap-5 px-6 py-5 sm:px-10 lg:grid-cols-[0.85fr_1.3fr] lg:grid-rows-1 lg:gap-12 lg:px-16 lg:py-5">
        <div className="flex min-h-0 flex-col">
          <div className="sr-only shrink-0 lg:not-sr-only">{heading}</div>
          <div className="relative min-h-0 flex-1 overflow-hidden [container-type:size] [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
            {entries.map((e, i) => (
              <Cover key={e.title} entry={e} index={i} position={position} current={current} onPick={pick} />
            ))}
          </div>
          <div className="flex shrink-0 items-center justify-center gap-3 pt-3">
            <button
              type="button"
              aria-label="Previous project"
              onClick={() => goTo(Math.max(0, current - 1))}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] transition-colors hover:bg-white/10"
            >
              <SkipBack size={13} />
            </button>
            <div className="flex h-11 w-52 items-center justify-between rounded-full border border-white/15 bg-white/[0.05] pl-5 pr-1.5">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={current} className="min-w-0 leading-none" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
                  <span className="block truncate font-serif text-[17px] italic">{entry.title}</span>
                  <span className="mt-0.5 block font-mono text-[8px] tracking-[0.16em] text-white/45">
                    {pad(current + 1)} / {pad(entries.length)}
                  </span>
                </motion.span>
              </AnimatePresence>
              <button type="button" aria-label={paused ? 'Play' : 'Pause'} onClick={() => setPaused((p) => !p)} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-ink">
                {paused ? <Play size={12} fill="currentColor" /> : <Pause size={12} fill="currentColor" />}
              </button>
            </div>
            <button
              type="button"
              aria-label="Next project"
              onClick={() => goTo(Math.min(entries.length - 1, current + 1))}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] transition-colors hover:bg-white/10"
            >
              <SkipForward size={13} />
            </button>
          </div>
        </div>

        {/* The video gets the whole column; its notes sit on a single line beneath. */}
        <div className="flex min-h-0 min-w-0 flex-col gap-3">
          <div className="flex min-h-0 items-center justify-center lg:flex-1 lg:[container-type:size]">
            <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-xl bg-black ring-1 ring-white/10 lg:w-[min(100cqw,calc(100cqh*16/9))]">
              <Reel key={current} entry={entry} playing={playing} progress={progress} onTime={onTime} />
              <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.2em] backdrop-blur">
                <span className={`h-1.5 w-1.5 rounded-full ${playing ? 'animate-pulse bg-red-500' : 'bg-white/40'}`} />
                {entry.video ? 'Video' : 'Reel'}
              </span>
              {!entry.video && <span className="absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.2em] text-white/70 backdrop-blur">Video soon</span>}
            </div>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={current} className="hidden shrink-0 items-center gap-4 lg:flex" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <p className="shrink-0 font-mono text-[9px] uppercase tracking-[0.2em] text-white/45">{entry.category}</p>
              <span className="h-px w-6 shrink-0 bg-white/20" />
              <p className="min-w-0 flex-1 truncate text-sm text-white/80">{entry.description}</p>
              <div className="flex shrink-0 gap-1.5">
                {entry.tech.slice(0, 4).map((t) => (
                  <span key={t} className="rounded-full border border-white/15 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-white/70">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Now-playing bar, across the whole section. */}
      <div className="flex shrink-0 items-center gap-4 border-y border-white/[0.07] bg-white/[0.03] px-6 py-3 sm:px-10 lg:gap-6 lg:px-16">
        {/* Now showing: the project's logo, name and site. */}
        <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white text-ink">
          <Mark entry={entry} className="max-h-7 max-w-7 text-center text-[7px]" />
        </span>
        <div className="w-36 min-w-0 shrink-0">
          <p className="truncate font-mono text-[8px] uppercase tracking-[0.2em] text-white/40">Now showing</p>
          <p className="truncate font-mono text-[10px] font-bold uppercase tracking-[0.14em]">{entry.title}</p>
          <p className="truncate font-mono text-[9px] text-white/45">{host ?? 'Lim Jun Hao'}</p>
        </div>
        <div className="hidden shrink-0 items-center gap-3 sm:flex">
          <button type="button" aria-label="Previous project" onClick={() => goTo(Math.max(0, current - 1))} className="text-white/60 hover:text-white">
            <SkipBack size={12} fill="currentColor" />
          </button>
          <button type="button" aria-label={paused ? 'Play' : 'Pause'} onClick={() => setPaused((p) => !p)} className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink">
            {paused ? <Play size={12} fill="currentColor" /> : <Pause size={12} fill="currentColor" />}
          </button>
          <button type="button" aria-label="Next project" onClick={() => goTo(Math.min(entries.length - 1, current + 1))} className="text-white/60 hover:text-white">
            <SkipForward size={12} fill="currentColor" />
          </button>
        </div>
        <div aria-hidden="true" className="relative flex h-7 min-w-0 flex-1 items-center">
          <div className="flex h-full w-full items-center justify-between">
            {BARS.map((h, k) => (
              <span key={k} className="w-[2px] rounded-full bg-white/20" style={{ height: `${h}%` }} />
            ))}
          </div>
          <motion.div className="absolute inset-0 flex items-center justify-between" style={{ clipPath: played }}>
            {BARS.map((h, k) => (
              <span key={k} className="w-[2px] rounded-full bg-white" style={{ height: `${h}%` }} />
            ))}
          </motion.div>
        </div>
        <p className="shrink-0 font-mono text-[9px] tabular-nums text-white/55">
          {clock(time.now)} / {clock(time.total)}
        </p>
        {entry.link ? (
          <a
            href={entry.link}
            target="_blank"
            rel="noreferrer"
            aria-label={`Visit ${host}`}
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/20 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.2em] transition-colors hover:bg-white hover:text-ink"
          >
            <span className="hidden sm:inline">Visit</span> <ArrowUpRight size={11} />
          </a>
        ) : (
          <span className="hidden shrink-0 font-mono text-[9px] uppercase tracking-[0.2em] text-white/35 sm:inline">Soon</span>
        )}
      </div>
    </div>
  );
}
