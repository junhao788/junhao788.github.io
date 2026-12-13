'use client';
import { useState } from 'react';
import { motion, type MotionValue, useMotionValueEvent, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { blur, useScene } from './useScene';

type Statement = {
  lines: string[];
  ghost: [string, string, string];
  tags: string[];
  /** A word the on-screen editor selects and highlights, with the name on its cursor. */
  annotate?: { word: string; who: string };
};

const STATEMENTS: Statement[] = [
  { lines: ['Websites are', 'everywhere.'], ghost: ['HTML', 'CSS', 'JAVASCRIPT'], tags: ['Est. 1991', 'Still growing'] },
  { lines: ['Most of them', 'feel the same.'], ghost: ['TEMPLATE', 'TEMPLATE', 'TEMPLATE'], tags: ['Copy', 'Paste', 'Ship'], annotate: { word: 'same.', who: 'Jun Hao' } },
  { lines: ['I build the', 'ones that don’t.'], ghost: ['REACT', 'NEXT.JS', 'TYPESCRIPT'], tags: ['Frontend', 'Full-stack'] },
  { lines: ['Payments. Wallets.', 'AI agents.'], ghost: ['X402', 'USDC', 'SOLIDITY'], tags: ['Now shipping', 'Higgspay'], annotate: { word: 'agents.', who: 'x402' } },
  { lines: ['Hi, I’m', 'Jun Hao.'], ghost: ['KUALA LUMPUR', 'DEVELOPER', 'OPEN TO WORK'], tags: ['KL, Malaysia', 'Open to work'] },
];

const STATEMENTS_END = 0.7; // the statements play over this share of the scene
const LOCKUP_FROM = 0.72; // then the closing lockup comes up
const TYPE_FROM = 0.78; // and its terminal types out over the rest
const TYPE_TO = 0.96;
const SPAN = STATEMENTS_END / STATEMENTS.length;
const total = String(STATEMENTS.length).padStart(2, '0');

/** Maps a point inside statement `index` (0 to 1) to overall scene progress. */
const at = (index: number, t: number) => (index + t) * SPAN;

/** The perspective floor and horizon glow every statement plays over. The floor moves toward you as you scroll. */
function Stage({ progress }: { progress: MotionValue<number> }) {
  const floor = useTransform(progress, [0, 1], ['0px 0px', '0px 2400px']);
  const fade = useTransform(progress, [STATEMENTS_END, LOCKUP_FROM + 0.04], [1, 0]);
  return (
    <motion.div aria-hidden="true" style={{ opacity: fade }} className="absolute inset-0 overflow-hidden">
      {/* A faint drafting grid, fading out toward the edges. */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(5,5,5,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(5,5,5,0.05)_1px,transparent_1px)] bg-[size:64px_64px] bg-center [mask-image:radial-gradient(ellipse_70%_60%_at_center,black,transparent)]" />
      <div className="absolute inset-x-0 top-1/2 h-[50vh] -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(0,47,167,0.08),transparent_65%)]" />
      {/* The floor: thin Klein blue lines running to the horizon. */}
      <div className="absolute inset-x-[-50%] bottom-0 h-[45%] [perspective:500px]">
        <motion.div
          style={{ backgroundPosition: floor }}
          className="absolute inset-0 origin-bottom [transform:rotateX(70deg)] bg-[linear-gradient(rgba(0,47,167,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(0,47,167,0.3)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:linear-gradient(to_bottom,transparent,black_55%)]"
        />
      </div>
    </motion.div>
  );
}

/** One word rising out of a slot as the scroll scrubs it in. The first shot's words are already up: the slate above has just rolled into it. */
function Word({ text, progress, from, fixed, color, children }: { text: string; progress: MotionValue<number>; from: number; fixed?: boolean; color?: MotionValue<string>; children?: React.ReactNode }) {
  const y = useTransform(progress, [from, from + SPAN * 0.2], ['110%', '0%']);
  return (
    <span className="relative inline-block overflow-hidden pb-[0.08em] align-bottom">
      <motion.span className="inline-block" style={fixed ? { color } : { y, color }}>
        {children ?? text}
      </motion.span>
    </span>
  );
}

/** The last word's full stop, drawn as a Klein blue square. */
function withSquare(word: string) {
  if (!word.endsWith('.')) return word;
  return (
    <>
      {word.slice(0, -1)}
      <span className="ml-[0.04em] inline-block h-[0.16em] w-[0.16em] bg-klein align-baseline" />
    </>
  );
}

/** A designer's cursor that glides in on its own, selects a word and highlights it, as if the spot is being edited live. */
function Annotation({ who, progress, index }: { who: string; progress: MotionValue<number>; index: number }) {
  const cursorX = useTransform(progress, [at(index, 0.3), at(index, 0.46)], [140, 0]);
  const cursorY = useTransform(progress, [at(index, 0.3), at(index, 0.46)], [120, 0]);
  const cursorOpacity = useTransform(progress, [at(index, 0.28), at(index, 0.34)], [0, 1]);
  const box = useTransform(progress, [at(index, 0.44), at(index, 0.5)], [0, 1]);
  const highlight = useTransform(progress, [at(index, 0.52), at(index, 0.58)], [0, 1]);
  return (
    <>
      <motion.span style={{ opacity: highlight }} className="absolute inset-x-[-0.06em] inset-y-[0.06em] -z-10 bg-klein" />
      <motion.span style={{ opacity: box }} className="absolute inset-x-[-0.08em] inset-y-[0.02em] border border-ink">
        <span className="absolute -left-1 -top-1 h-2 w-2 bg-ink" />
        <span className="absolute -right-1 -top-1 h-2 w-2 bg-ink" />
        <span className="absolute -bottom-1 -left-1 h-2 w-2 bg-ink" />
        <span className="absolute -bottom-1 -right-1 h-2 w-2 bg-ink" />
      </motion.span>
      <motion.span style={{ x: cursorX, y: cursorY, opacity: cursorOpacity }} className="absolute -bottom-3 -right-6 flex items-start">
        <svg width="26" height="26" viewBox="0 0 24 24" className="drop-shadow-[0_2px_6px_rgba(0,0,0,0.25)]">
          <path d="M4 2l16 9-7 2-3 7z" fill="#002fa7" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
        <span className="mt-5 bg-klein px-2 py-1 font-mono text-[11px] font-medium tracking-normal text-white">{who}</span>
      </motion.span>
    </>
  );
}

function GhostRow({ text, row, progress, index }: { text: string; row: number; progress: MotionValue<number>; index: number }) {
  const dir = row % 2 === 0 ? 1 : -1;
  const x = useTransform(progress, [at(index, 0), at(index, 1)], [`${-8 * dir}%`, `${8 * dir}%`]);
  return (
    <motion.p style={{ x, WebkitTextStroke: '1px rgba(5,5,5,0.07)' }} className="wide whitespace-nowrap text-center text-[19vw] font-black leading-[0.95] tracking-[-0.03em] text-transparent">
      {text}
    </motion.p>
  );
}

function Shot({ statement, index, progress }: { statement: Statement; index: number; progress: MotionValue<number> }) {
  const first = index === 0;
  const opacity = useTransform(progress, [at(index, first ? 0 : -0.02), at(index, first ? 0 : 0.02), at(index, 0.8), at(index, 1)], [first ? 1 : 0, 1, 1, 0]);
  const scale = useTransform(progress, [at(index, 0.78), at(index, 1)], [1, 1.14]);
  const filter = useTransform(progress, (p) => blur(Math.max(0, (p - at(index, 0.78)) / (SPAN * 0.22)) * 18));
  const chrome = useTransform(progress, [at(index, first ? -1 : 0.22), at(index, first ? 0 : 0.36), at(index, 0.8), at(index, 0.95)], [first ? 1 : 0, 1, 1, 0]);
  const ghost = useTransform(progress, [at(index, first ? -1 : -0.05), at(index, first ? 0 : 0.15), at(index, 0.82), at(index, 1)], [first ? 1 : 0, 1, 1, 0]);
  const highlightColor = useTransform(progress, [at(index, 0.52), at(index, 0.58)], ['#050505', '#ffffff']);
  const visibility = useTransform(progress, (p) => (p < at(index, -0.06) || p > at(index, 1.02) ? 'hidden' : 'visible'));

  let wordIndex = 0;
  return (
    <motion.div style={{ visibility }} className="absolute inset-0 grid place-items-center">
      <motion.div style={{ opacity: ghost }} className="absolute inset-0 flex flex-col justify-center overflow-hidden">
        {statement.ghost.map((g, r) => (
          <GhostRow key={r} text={g} row={r} progress={progress} index={index} />
        ))}
      </motion.div>

      <motion.div style={{ opacity, scale, filter }} className="relative px-6 text-center">
        <motion.p style={{ opacity: chrome }} className="mb-6 font-mono text-xs tracking-[0.2em] text-ink/50 sm:text-sm">
          {String(index + 1).padStart(2, '0')} / {total}
        </motion.p>
        <p className="text-[clamp(2.4rem,8vw,8.6rem)] font-black uppercase leading-[0.88] tracking-[-0.045em]">
          {statement.lines.map((line, li) => (
            <span key={line} className="block">
              {line.split(' ').map((word, wi, words) => {
                const n = wordIndex++;
                const from = at(index, 0.06 + n * 0.035);
                const isLast = li === statement.lines.length - 1 && wi === words.length - 1;
                const annotated = statement.annotate?.word === word.toLowerCase();
                return (
                  <span key={wi}>
                    <span className="relative isolate inline-block">
                      <Word text={word} progress={progress} from={from} fixed={first} color={annotated ? highlightColor : undefined}>
                        {isLast ? withSquare(word) : word}
                      </Word>
                      {annotated && statement.annotate && <Annotation who={statement.annotate.who} progress={progress} index={index} />}
                    </span>
                    {wi < words.length - 1 ? ' ' : ''}
                  </span>
                );
              })}
            </span>
          ))}
        </p>
        <motion.div style={{ opacity: chrome }} className="mt-8 flex flex-wrap justify-center gap-2">
          {statement.tags.map((tag, ti) => (
            <span key={tag} className={`border px-3 py-1.5 font-mono text-xs uppercase tracking-[0.14em] sm:text-sm ${ti === statement.tags.length - 1 ? 'border-klein bg-klein text-white' : 'border-ink/25 text-ink/70'}`}>
              {tag}
            </span>
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

const PROMPT = 'jh@kl:~$ ';
const SESSION: { cmd: string; out: string }[] = [
  { cmd: 'whoami', out: "jun hao · CS grad '26 · I make complex flows feel simple" },
  { cmd: 'cat now.txt', out: 'Built x402 payment flows for Higgspay at Bitechain' },
  { cmd: 'ls ~/stack', out: 'react  next.js  typescript  tailwind  solidity' },
  { cmd: 'status --where', out: 'Kuala Lumpur · GMT+8 · open to work' },
];
const TYPED = SESSION.reduce((n, l) => n + l.cmd.length + 1, 0);

/** A terminal that types its session out as you scroll: each command, then its answer all at once. */
function Terminal({ progress }: { progress: MotionValue<number> }) {
  const typed = useTransform(progress, [TYPE_FROM, TYPE_TO], [0, TYPED], { clamp: true });
  const [count, setCount] = useState(0);
  useMotionValueEvent(typed, 'change', (v) => setCount(Math.floor(v)));

  let left = count;
  const lines: React.ReactNode[] = [];
  for (const [i, l] of SESSION.entries()) {
    if (left <= 0) break;
    const shown = l.cmd.slice(0, left);
    const done = left > l.cmd.length;
    lines.push(
      <p key={`c${i}`}>
        <span className="text-[#7d9bff]">{PROMPT}</span>
        {shown}
        {!done && <span className="ml-0.5 inline-block h-[1.05em] w-[0.55em] translate-y-[0.15em] animate-pulse bg-white" />}
      </p>,
    );
    if (done) lines.push(<p key={`o${i}`} className="mb-2 text-white/60">{l.out}</p>);
    left -= l.cmd.length + 1;
  }
  if (left > 0)
    lines.push(
      <p key="end">
        <span className="text-[#7d9bff]">{PROMPT}</span>
        <span className="ml-0.5 inline-block h-[1.05em] w-[0.55em] translate-y-[0.15em] animate-pulse bg-white" />
      </p>,
    );

  return (
    <div className="w-full overflow-hidden rounded-xl bg-[#0a0a0c] text-white shadow-[0_50px_100px_-30px_rgba(0,20,80,0.55)] ring-1 ring-black">
      <div className="flex items-center gap-3 border-b border-white/[0.08] bg-white/[0.04] px-4 py-2.5">
        <span className="flex gap-1.5">
          {[0, 1, 2].map((k) => (
            <span key={k} className="h-2.5 w-2.5 rounded-full bg-white/15" />
          ))}
        </span>
        <span className="font-mono text-[11px] tracking-[0.08em] text-white/55">zsh — jh@kl</span>
      </div>
      <div className="h-[19rem] px-5 py-4 font-mono text-[12px] sm:h-[15.5rem] leading-relaxed sm:text-sm">{lines}</div>
    </div>
  );
}

/** After the last statement: a line on what I do, and the terminal beside it. */
function Lockup({ progress }: { progress: MotionValue<number> }) {
  return (
    <div className="mx-auto grid w-full max-w-6xl items-center gap-6 sm:gap-10 lg:grid-cols-2 lg:gap-16">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink/50">[ Nice to meet you ]</p>
        <h2 className="wide mt-4 text-[clamp(2.2rem,4.6vw,4.4rem)] font-black leading-[0.9] tracking-[-0.04em]">
          I build the parts people touch<span className="ml-[0.04em] inline-block h-[0.16em] w-[0.16em] bg-klein" />
        </h2>
        <p className="mt-5 max-w-md text-lg text-ink/60 max-sm:hidden">Checkouts, wallets, dashboards and the sites that explain them, from first sketch to shipped.</p>
        <a href="#work" className="mt-8 h-12 max-sm:hidden sm:inline-flex items-center gap-2 bg-ink px-6 font-semibold text-white transition-transform hover:-translate-y-0.5">
          See the work
          <ArrowDown size={18} aria-hidden="true" />
        </a>
      </div>
      <Terminal progress={progress} />
    </div>
  );
}

/**
 * The opening statements, after the slate: five shots over a moving perspective floor, each with ghost words
 * drifting behind, a counter and tags; an editor's cursor drops in to mark a word. The last says hello, then a
 * terminal types out who I am.
 */
export default function OpeningScene() {
  const { ref, progress, still } = useScene<HTMLElement>();
  const lockupOpacity = useTransform(progress, [LOCKUP_FROM, LOCKUP_FROM + 0.08], [0, 1]);
  const lockupY = useTransform(progress, [LOCKUP_FROM, LOCKUP_FROM + 0.08], [60, 0]);
  const lockupVisibility = useTransform(lockupOpacity, (o) => (o < 0.02 ? 'hidden' : 'visible'));

  if (still) {
    return (
      <section id="intro" aria-label="Introduction" className="grid min-h-svh items-center px-6 py-24 sm:px-10 lg:px-16">
        <Lockup progress={progress} />
      </section>
    );
  }

  return (
    <section ref={ref} id="intro" aria-label="Introduction" className="relative h-[620svh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <Stage progress={progress} />
        <div aria-hidden="true" className="absolute inset-0">
          {STATEMENTS.map((s, i) => (
            <Shot key={i} statement={s} index={i} progress={progress} />
          ))}
        </div>
        <motion.div style={{ opacity: lockupOpacity, y: lockupY, visibility: lockupVisibility }} className="absolute inset-0 flex items-center px-6 pt-20 sm:px-10 lg:px-16">
          <Lockup progress={progress} />
        </motion.div>
      </div>
    </section>
  );
}
