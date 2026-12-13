'use client';
import { useEffect, useState, type ReactNode } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useMotionValueEvent, useTransform, type MotionStyle } from 'framer-motion';
import { ArrowUpRight, Check, Download } from 'lucide-react';
import { CV_URL } from '@/lib/content';
import { useScene } from './useScene';

const FILE = 'Lim-Jun-Hao-Resume.pdf';
const RENDER_FROM = 0.08;
const RENDER_TO = 0.5;
const TOUR_MS = 3200;
const EASE = [0.65, 0, 0.35, 1] as const;

/** The parts of the page the inspector can zoom to, as fractions of the page: left, top, right, bottom. */
const SECTIONS = [
  { id: 'page', label: 'Whole page', note: 'A4 · one page', box: [0, 0, 1, 1] },
  { id: 'profile', label: 'Profile', note: 'Graduating Nov 2026', box: [0.36, 0.15, 0.92, 0.29] },
  { id: 'experience', label: 'Experience', note: '2 roles at Bitechain', box: [0.36, 0.27, 0.92, 0.56] },
  { id: 'projects', label: 'Projects', note: 'Higgspay · MM Dashboard', box: [0.35, 0.56, 0.92, 0.82] },
  { id: 'skills', label: 'Skills', note: 'Frontend · APIs · Web3', box: [0.05, 0.3, 0.31, 0.55] },
] as const;
type SectionId = (typeof SECTIONS)[number]['id'];

/** Scale and shift that bring a section of the page to the middle of the frame. */
function zoomTo(box: readonly number[]) {
  const [l, t, r, b] = box;
  const scale = Math.max(1, Math.min(1 / (r - l), 1 / (b - t)) * 0.92);
  return { scale, x: `${scale * (0.5 - (l + r) / 2) * 100}%`, y: `${scale * (0.5 - (t + b) / 2) * 100}%` };
}

/** The export settings, as a small app dialog. Once rendered, its sections are buttons that zoom the page. */
function ExportDialog({ ready, percent, bar, active, onPick }: { ready: boolean; percent: ReactNode; bar?: MotionStyle; active: SectionId; onPick: (id: SectionId) => void }) {
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    if (!saved) return;
    const id = window.setTimeout(() => setSaved(false), 2400);
    return () => window.clearTimeout(id);
  }, [saved]);

  return (
    <div className="mt-[min(2rem,3.5svh)] w-full max-w-md overflow-hidden rounded-xl bg-white shadow-[0_30px_80px_-30px_rgba(0,20,80,0.35)] ring-1 ring-ink/10">
      <div className="flex items-center gap-3 border-b border-ink/10 bg-ink/[0.03] px-4 py-2.5">
        <span className="flex gap-1.5">
          {[0, 1, 2].map((k) => (
            <span key={k} className="h-2.5 w-2.5 rounded-full bg-ink/15" />
          ))}
        </span>
        <span className="truncate font-mono text-[11px] tracking-[0.08em] text-ink/60">Export — {FILE}</span>
      </div>
      <div className="flex justify-between gap-4 border-b border-ink/[0.07] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em]">
        <span className="text-ink/45">Format</span>
        <span>PDF · A4 · 1 page</span>
      </div>
      {/* The sections: on wide screens, each one zooms the page beside it. */}
      <div className="border-b border-ink/[0.07] px-4 py-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/45">
          Includes{ready && <span className="max-lg:hidden"> — click to inspect</span>}
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {SECTIONS.map((s) => {
            const on = ready && active === s.id;
            return (
              <button
                key={s.id}
                type="button"
                disabled={!ready}
                onClick={() => onPick(s.id)}
                aria-pressed={on}
                className={`relative rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors max-lg:pointer-events-none disabled:opacity-50 ${on ? 'text-white' : 'text-ink/70 ring-1 ring-ink/15 enabled:hover:text-klein enabled:hover:ring-klein'}`}
              >
                {on && <motion.span layoutId="cv-chip" transition={{ type: 'spring', stiffness: 500, damping: 40 }} className="absolute inset-0 rounded-full bg-klein" />}
                <span className="relative">{s.label}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="px-4 pb-4 pt-3">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
          <span className={ready ? 'flex items-center gap-1.5 text-emerald-600' : 'text-ink/55'}>
            {ready ? (
              <>
                <Check size={12} strokeWidth={3} /> Ready
              </>
            ) : (
              'Rendering…'
            )}
          </span>
          <span className="tabular-nums text-ink/55">{percent}</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink/[0.07]">
          <motion.div style={bar} className="h-full origin-left rounded-full bg-klein" />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href={CV_URL}
            download={FILE}
            onClick={() => setSaved(true)}
            className={`relative inline-flex h-11 items-center overflow-hidden rounded-full px-5 text-sm font-semibold transition-all duration-500 ${ready ? 'bg-klein text-white hover:-translate-y-0.5' : 'bg-ink/[0.06] text-ink/50'}`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={saved ? 'saved' : 'idle'} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} transition={{ duration: 0.25 }} className="inline-flex items-center gap-2">
                {saved ? <Check size={16} strokeWidth={3} aria-hidden="true" /> : <Download size={16} aria-hidden="true" />}
                {saved ? 'Saved' : 'Download CV'}
              </motion.span>
            </AnimatePresence>
          </a>
          <a href={CV_URL} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold ring-1 ring-ink/15 transition-colors hover:ring-ink/50">
            Open in a new tab
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

/**
 * CV, as an export: the page prints in under a scanning bar while the dialog renders. Once it is ready the page
 * becomes an inspector: it tours its own sections, zooming into each, until you pick one yourself.
 */
export default function CvScene() {
  const { ref, progress, still } = useScene<HTMLElement>();
  const done = useTransform(progress, [RENDER_FROM, RENDER_TO], [0, 1], { clamp: true });
  const percent = useTransform(done, (d) => `${Math.round(d * 100)}%`);
  const reveal = useTransform(done, (d) => `inset(0 0 ${(1 - d) * 100}% 0)`);
  const scan = useTransform(done, (d) => `${d * 100}%`);
  const scanOpacity = useTransform(done, [0, 0.02, 0.97, 1], [0, 1, 1, 0]);
  const rotate = useTransform(progress, [0, RENDER_TO + 0.1], [-4, 0]);
  const y = useTransform(progress, [0, RENDER_TO + 0.1], [40, 0]);
  const [ready, setReady] = useState(false);
  useMotionValueEvent(done, 'change', (d) => setReady(d >= 0.999));

  const [active, setActive] = useState<SectionId>('page');
  const [pinned, setPinned] = useState(false);
  const pick = (id: SectionId) => {
    setPinned(true);
    setActive(id);
  };
  // Until someone picks a section, the inspector tours them on its own.
  useEffect(() => {
    if (!ready || pinned || still) return;
    const id = window.setInterval(() => setActive((a) => SECTIONS[(SECTIONS.findIndex((s) => s.id === a) + 1) % SECTIONS.length].id), TOUR_MS);
    return () => window.clearInterval(id);
  }, [ready, pinned, still]);
  const current = SECTIONS.find((s) => s.id === (ready ? active : 'page')) ?? SECTIONS[0];

  const heading = (
    <>
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink/50">[ CV ]</p>
      <h2 id="cv-title" className="wide mt-3 text-[clamp(2.2rem,min(5vw,8svh),4.6rem)] font-black leading-[0.9] tracking-[-0.045em]">
        Everything on one page<span className="ml-[0.06em] inline-block h-[0.16em] w-[0.16em] bg-klein" />
      </h2>
      <p className="mt-3 max-w-sm text-lg text-ink/60 [@media(max-height:760px)]:hidden">My experience, projects and skills, exported to a single PDF.</p>
    </>
  );

  const image = <Image src="/cv-resume-preview.png" alt="Preview of Lim Jun Hao’s one-page CV" width={1190} height={1540} sizes="(max-width: 1023px) 80vw, 460px" className="h-auto w-full" />;

  if (still) {
    return (
      <section id="cv" aria-labelledby="cv-title" className="grid items-center gap-12 bg-paper px-5 py-24 text-ink sm:px-10 lg:grid-cols-2 lg:px-16">
        <div>
          {heading}
          <ExportDialog ready percent="100%" active="page" onPick={() => {}} />
        </div>
        <a href={CV_URL} target="_blank" rel="noopener noreferrer" className="mx-auto block w-full max-w-sm overflow-hidden rounded-lg bg-white shadow-xl ring-1 ring-ink/10">
          {image}
        </a>
      </section>
    );
  }

  return (
    <section ref={ref} id="cv" aria-labelledby="cv-title" className="relative h-[240svh] bg-paper text-ink">
      <div className="sticky top-0 grid h-svh content-center gap-10 overflow-hidden px-6 pb-20 pt-24 sm:px-10 md:grid-cols-[1fr_auto] md:items-center md:gap-10 lg:gap-16 lg:px-16">
        <div className="min-w-0">
          {heading}
          <ExportDialog ready={ready} percent={<motion.span>{percent}</motion.span>} bar={{ scaleX: done }} active={active} onPick={pick} />
        </div>

        {/* The page: it prints in under a scanning bar, then zooms to whichever section is being inspected. */}
        <motion.div style={{ rotate, y }} className="relative max-md:hidden md:w-[min(38vw,460px,calc((100svh-13rem)*0.773))] lg:w-[min(42vw,460px,calc((100svh-13rem)*0.773))]">
          <div aria-hidden="true" className="absolute inset-0 rounded-lg border border-dashed border-ink/20" />
          <motion.div style={{ clipPath: reveal }} className="relative overflow-hidden rounded-lg bg-white shadow-[0_50px_100px_-30px_rgba(0,20,80,0.45)] ring-1 ring-ink/10">
            <motion.div animate={zoomTo(current.box)} transition={{ duration: 0.9, ease: EASE }}>
              <a href={CV_URL} target="_blank" rel="noopener noreferrer" aria-label="Open the full CV as a PDF" className="block">
                {image}
              </a>
            </motion.div>
            {/* The inspector's frame and label, in Klein. */}
            <AnimatePresence>
              {current.id !== 'page' && (
                <motion.div key={current.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} aria-hidden="true" className="pointer-events-none absolute inset-3">
                  {['left-0 top-0 border-l-2 border-t-2', 'right-0 top-0 border-r-2 border-t-2', 'bottom-0 left-0 border-b-2 border-l-2', 'bottom-0 right-0 border-b-2 border-r-2'].map((c) => (
                    <span key={c} className={`absolute h-5 w-5 border-klein ${c}`} />
                  ))}
                  <motion.span initial={{ y: 8 }} animate={{ y: 0 }} className="absolute bottom-2 left-2 bg-klein px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white">
                    § {current.label} — {current.note}
                  </motion.span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
          <motion.div aria-hidden="true" style={{ top: scan, opacity: scanOpacity }} className="pointer-events-none absolute inset-x-[-6%] h-0.5 bg-klein shadow-[0_0_24px_6px_rgba(0,47,167,0.35)]" />
          {/* Where the tour is, and whether someone has taken over. */}
          {ready && (
            <div aria-hidden="true" className="absolute -bottom-7 left-0 right-0 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-ink/45">
              <span>{pinned ? 'Inspecting' : 'Auto tour'}</span>
              <span className="flex gap-1">
                {SECTIONS.map((s) => (
                  <span key={s.id} className={`h-1 w-5 rounded-full transition-colors duration-300 ${s.id === active ? 'bg-klein' : 'bg-ink/15'}`} />
                ))}
              </span>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
