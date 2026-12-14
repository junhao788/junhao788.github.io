'use client';
import type { ReactNode } from 'react';
import { AnimatePresence, motion, useTransform, type MotionValue } from 'framer-motion';
import { ArrowUpRight, SkipBack, SkipForward } from 'lucide-react';
import type { IndexEntry } from '@/lib/content';
import Poster, { hasPoster } from './Poster';

const pad = (n: number) => String(n).padStart(2, '0');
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
  const x = useTransform(d, (v) => `${v * 112}%`);
  const scale = useTransform(d, (v) => 1 - Math.min(Math.abs(v), 2.5) * 0.16);
  const opacity = useTransform(d, (v) => 1 - smooth(Math.abs(v), 1.6, 2.5));
  const zIndex = useTransform(d, (v) => 100 - Math.round(Math.abs(v) * 10));
  const filter = useTransform(d, (v) => `brightness(${1 - Math.min(Math.abs(v), 1.5) * 0.4}) saturate(${1 - Math.min(Math.abs(v), 1) * 0.5})`);
  const frame = useTransform(d, (v) => Math.max(0, 1 - Math.abs(v) * 2.5));
  const isFront = index === current;

  const body = (
    <>
      <motion.span aria-hidden="true" style={{ opacity: frame }} className="absolute -inset-2 -bottom-9 rounded-[1.2rem] border border-white/25 bg-white/[0.06] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)]" />
      <motion.span style={{ filter }} className="relative block aspect-square overflow-hidden rounded-xl bg-neutral-900 ring-1 ring-white/10 [container-type:inline-size]">
        {hasPoster(entry) ? (
          <Poster entry={entry} index={index} />
        ) : (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={entry.image} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover object-left-top" />
            <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_35%,rgba(0,0,0,0.85))]" />
            <Mark entry={entry} className="absolute bottom-3 right-3 max-h-[22%] max-w-[80%] text-right text-[clamp(0.9rem,1.6vw,1.6rem)] text-white" />
          </>
        )}
        {isFront && entry.link && (
          <span className="absolute bottom-3 right-3 grid h-8 w-8 place-items-center rounded-full bg-ink text-white ring-1 ring-white/30">
            <ArrowUpRight size={15} aria-hidden="true" />
          </span>
        )}
      </motion.span>
      <span className="relative mt-3 block truncate text-center font-mono text-[9px] uppercase tracking-[0.22em] text-white/70">{entry.title}</span>
    </>
  );
  const cls = 'absolute left-1/2 top-1/2 ml-[calc(var(--w)/-2)] w-[var(--w)] -translate-y-1/2 text-left [--w:min(40cqw,calc(100cqh-3.5rem))]';

  // The cover in front opens the site; the others bring themselves to the front.
  if (isFront && entry.link) {
    return (
      <motion.a href={entry.link} target="_blank" rel="noreferrer" aria-label={`Visit ${entry.title}`} style={{ x, scale, opacity, zIndex }} className={cls}>
        {body}
      </motion.a>
    );
  }
  return (
    <motion.button type="button" onClick={() => onPick(index)} aria-label={`Go to ${entry.title}`} style={{ x, scale, opacity, zIndex }} className={cls}>
      {body}
    </motion.button>
  );
}

/** What the project is, in a few lines: name, one-liner, a short explanation, the stack and a link. */
function Details({ entry, index, total }: { entry: IndexEntry; index: number; total: number }) {
  const host = entry.link?.replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, '');
  const rise = (delay: number) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -8, transition: { duration: 0.2 } }, transition: { delay, duration: 0.6, ease: EASE } });
  return (
    <motion.div key={entry.title} className="flex flex-col">
      <motion.p {...rise(0)} className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
        <span className="text-white">{pad(index + 1)}</span> / {pad(total)} — {entry.category}
      </motion.p>
      <motion.p {...rise(0.04)} aria-hidden="true" className="wide mt-3 text-[clamp(2rem,min(4.2vw,8svh),4.4rem)] font-black uppercase leading-[0.9] tracking-[-0.045em] max-lg:text-[clamp(1.6rem,7vw,2.4rem)]">
        {entry.title}
      </motion.p>
      <motion.p {...rise(0.08)} className="mt-2 font-serif text-[clamp(1.1rem,1.6vw,1.5rem)] italic text-white/70">
        {entry.tagline}
      </motion.p>
      <motion.span {...rise(0.1)} className="mt-5 block h-px w-12 bg-klein max-lg:mt-3 [@media(max-height:700px)]:mt-3" />
      <motion.p {...rise(0.12)} className="mt-5 max-w-[34rem] text-[15px] leading-relaxed text-white/75 max-lg:mt-3 max-lg:line-clamp-3 max-lg:text-sm [@media(max-height:700px)]:mt-3 [@media(max-height:700px)]:text-sm">
        {entry.description}
      </motion.p>
      {entry.contribution && (
        <motion.p {...rise(0.16)} className="mt-3 max-w-[34rem] text-sm leading-relaxed text-white/50 max-lg:hidden [@media(max-height:700px)]:hidden">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">My part — </span>
          {entry.contribution}
        </motion.p>
      )}
      <motion.div {...rise(0.2)} className="mt-5 flex flex-wrap items-center gap-1.5 max-lg:mt-3 [@media(max-height:700px)]:mt-3">
        {entry.tech.map((t) => (
          <span key={t} className="rounded-full border border-white/15 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-white/70">
            {t}
          </span>
        ))}
      </motion.div>
      {entry.link && (
        <motion.div {...rise(0.24)} className="mt-6 flex items-center gap-4 max-lg:mt-4 [@media(max-height:700px)]:mt-4">
          <a href={entry.link} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center gap-2 bg-white px-4 text-sm font-semibold text-ink transition-colors hover:bg-klein hover:text-white">
            Visit site
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <span className="truncate font-mono text-[10px] text-white/40 max-sm:hidden">{host}</span>
        </motion.div>
      )}
    </motion.div>
  );
}

type Props = {
  entries: IndexEntry[];
  position: MotionValue<number>;
  current: number;
  goTo: (i: number) => void;
  /** A strip set across the top of the player. */
  header: ReactNode;
  /** The section's title, set above the covers. */
  heading: ReactNode;
};

/**
 * The work section: the projects as covers in a row (the one in the middle is the one the scroll has reached),
 * and beside them what that project is.
 */
export default function ProjectPlayer({ entries, position, current, goTo, header, heading }: Props) {
  const entry = entries[current];
  const step = (by: number) => goTo(Math.min(entries.length - 1, Math.max(0, current + by)));

  return (
    <div className="flex h-full min-h-0 w-full min-w-0 flex-col">
      <div className="shrink-0 px-6 sm:px-10 lg:px-16">{header}</div>

      <div className="grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)_auto] gap-5 px-6 py-5 sm:px-10 lg:grid-cols-[1.15fr_1fr] lg:grid-rows-1 lg:items-center lg:gap-14 lg:px-16">
        {/* Covers, with the title above and arrows below. */}
        <div className="flex h-full min-h-0 flex-col">
          <div className="sr-only shrink-0 lg:not-sr-only">{heading}</div>
          <div className="relative min-h-0 flex-1 overflow-hidden [container-type:size] [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
            {entries.map((e, i) => (
              <Cover key={e.title} entry={e} index={i} position={position} current={current} onPick={goTo} />
            ))}
          </div>
          <div className="flex shrink-0 items-center justify-center gap-3 pt-3">
            <button type="button" aria-label="Previous project" onClick={() => step(-1)} disabled={current === 0} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] transition-colors hover:bg-white/10 disabled:opacity-30">
              <SkipBack size={13} />
            </button>
            <div className="flex h-11 w-52 items-center rounded-full border border-white/15 bg-white/[0.05] px-5">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={current} className="min-w-0 leading-none" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
                  <span className="block truncate font-serif text-[17px] italic">{entry.title}</span>
                  <span className="mt-0.5 block font-mono text-[8px] tracking-[0.16em] text-white/45">
                    {pad(current + 1)} / {pad(entries.length)}
                  </span>
                </motion.span>
              </AnimatePresence>
            </div>
            <button type="button" aria-label="Next project" onClick={() => step(1)} disabled={current === entries.length - 1} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] transition-colors hover:bg-white/10 disabled:opacity-30">
              <SkipForward size={13} />
            </button>
          </div>
        </div>

        {/* What the project is. */}
        <div aria-live="polite" className="min-w-0">
          <AnimatePresence mode="wait" initial={false}>
            <Details key={current} entry={entry} index={current} total={entries.length} />
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
