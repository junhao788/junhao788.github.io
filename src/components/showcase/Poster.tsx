import type { ReactNode } from 'react';
import type { IndexEntry } from '@/lib/content';

/**
 * Each project's cover, drawn as a square poster in the colours of its own site: a label across the top, the name
 * set large, one graphic that says what the product is, and its one-liner at the foot. Sizes are in cqw, so a
 * poster reads the same at any size.
 */

type Theme = {
  bg: string;
  fg: string;
  accent: string;
  /** How the name is set. */
  face: 'wide' | 'serif' | 'mono';
  /** The name, broken where it should break. */
  name: ReactNode;
  art: ReactNode;
  label: string;
};

const Coins = ({ c }: { c: string }) => (
  <svg viewBox="0 0 200 120" className="h-full w-full" fill="none" stroke={c} strokeWidth="1.4">
    {[0, 1, 2, 3].map((i) => (
      <circle key={i} cx={52 + i * 32} cy={60} r={44} opacity={0.35 + i * 0.2} />
    ))}
    <path d="M150 60h40m-8-8 8 8-8 8" strokeWidth="2" />
  </svg>
);

const Ticket = ({ c, a }: { c: string; a: string }) => (
  <svg viewBox="0 0 200 120" className="h-full w-full" fill="none">
    <rect x="30" y="18" width="140" height="84" rx="6" stroke={c} strokeWidth="1.4" strokeDasharray="5 4" />
    <circle cx="100" cy="60" r="24" fill={a} />
    <path d="m89 60 8 8 15-16" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M44 34h30M44 42h20M126 86h30M136 78h20" stroke={c} strokeWidth="1.4" opacity="0.5" />
  </svg>
);

const Target = ({ c, a }: { c: string; a: string }) => (
  <svg viewBox="0 0 200 120" className="h-full w-full" fill="none">
    <path d="M10 30c30 4 40 30 66 34s38-26 58-18 28 40 56 36" stroke={c} strokeWidth="2" />
    <path d="M10 78h180" stroke={a} strokeWidth="1.6" strokeDasharray="6 5" />
    <circle cx="10" cy="30" r="4" fill={c} />
    <circle cx="160" cy="78" r="6" fill={a} />
  </svg>
);

const Die = ({ c, a }: { c: string; a: string }) => (
  <svg viewBox="0 0 200 120" className="h-full w-full" fill="none" stroke={c}>
    <rect x="60" y="8" width="80" height="80" strokeWidth="1.2" opacity="0.5" />
    <rect x="72" y="20" width="56" height="56" strokeWidth="1.2" />
    {[0, 1, 2, 3].map((i) => (
      <g key={i} opacity="0.6">
        <path d={`M${80 + i * 13} 28v40`} strokeWidth="0.8" />
        <path d={`M80 ${30 + i * 12}h40`} strokeWidth="0.8" />
      </g>
    ))}
    <rect x="94" y="42" width="12" height="12" fill={a} stroke="none" />
    {Array.from({ length: 9 }, (_, i) => (
      <path key={i} d={`M${66 + i * 8.5} 88v14M${66 + i * 8.5} 8V-6`} strokeWidth="1" opacity="0.4" />
    ))}
  </svg>
);

const Bubbles = ({ c, a }: { c: string; a: string }) => (
  <svg viewBox="0 0 200 120" className="h-full w-full" fill="none">
    {[
      [40, 70, 26],
      [96, 46, 14],
      [124, 82, 20],
      [168, 40, 10],
      [72, 22, 7],
      [150, 104, 6],
      [16, 30, 5],
    ].map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y} r={r} stroke={c} strokeWidth="1.6" fill={i === 0 ? a : 'none'} />
    ))}
  </svg>
);

const Arch = ({ c, a }: { c: string; a: string }) => (
  <svg viewBox="0 0 200 120" className="h-full w-full" fill="none">
    <path d="M70 120V58a30 30 0 0 1 60 0v62" fill={a} />
    <path d="M58 120V54a42 42 0 0 1 84 0v66" stroke={c} strokeWidth="1.2" opacity="0.6" />
    <circle cx="100" cy="40" r="5" fill={c} />
  </svg>
);

const Trade = ({ c, a }: { c: string; a: string }) => (
  <svg viewBox="0 0 200 120" className="h-full w-full" fill="none">
    <path d="M8 96 40 70l22 14 30-40 24 20 26-44 22 18 20-24" stroke={c} strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M8 104h184" stroke={c} strokeWidth="0.8" opacity="0.4" />
    <circle cx="142" cy="20" r="5" fill={a} />
    <circle cx="62" cy="84" r="4" fill={c} />
  </svg>
);

const Orbit = ({ c, a }: { c: string; a: string }) => (
  <svg viewBox="0 0 200 120" className="h-full w-full" fill="none" stroke={c}>
    <circle cx="100" cy="60" r="52" strokeWidth="0.8" opacity="0.4" />
    <ellipse cx="100" cy="60" rx="52" ry="18" strokeWidth="1" />
    <ellipse cx="100" cy="60" rx="18" ry="52" strokeWidth="1" opacity="0.6" />
    <ellipse cx="100" cy="60" rx="52" ry="18" strokeWidth="1" transform="rotate(60 100 60)" opacity="0.6" />
    <circle cx="100" cy="60" r="9" fill={a} stroke="none" />
    <circle cx="152" cy="60" r="3" fill={a} stroke="none" />
  </svg>
);

const THEMES: Record<string, Theme> = {
  Higgspay: { bg: '#1747e6', fg: '#ffffff', accent: '#9fd1ff', face: 'wide', name: <>Higgs<br />pay</>, label: 'Web3 payments', art: <Coins c="#ffffff" /> },
  WarrenText: { bg: '#f6f1e7', fg: '#14130f', accent: '#f08a1c', face: 'wide', name: <>Warren<br />Text</>, label: 'Digital warranty', art: <Ticket c="#14130f" a="#f08a1c" /> },
  PAYtience: { bg: '#efe9dc', fg: '#1f4d3a', accent: '#1f4d3a', face: 'serif', name: <>PAY<span className="italic">tience</span></>, label: 'Crypto yield', art: <Target c="#14130f" a="#1f4d3a" /> },
  Nullform: { bg: '#0c0c0d', fg: '#ececec', accent: '#ff5a1f', face: 'wide', name: <>Null<br />form</>, label: 'AI inference', art: <Die c="#ececec" a="#ff5a1f" /> },
  'Fizzé': { bg: '#ffd23f', fg: '#2a1a0c', accent: '#ff6b2c', face: 'serif', name: <>Fizz<span className="italic">é</span></>, label: 'Sparkling soda', art: <Bubbles c="#2a1a0c" a="#ff6b2c" /> },
  'Tamarind House': { bg: '#123c3a', fg: '#f3e8d3', accent: '#e8a33a', face: 'serif', name: <>Tamarind<br /><span className="italic">House</span></>, label: 'Hotel, Jaipur', art: <Arch c="#f3e8d3" a="#e8a33a" /> },
  'AI Nova': { bg: 'linear-gradient(160deg,#f2f2f3,#bfc1c6)', fg: '#0b0b0c', accent: '#0b0b0c', face: 'wide', name: <>AI<br />Nova</>, label: 'AI trading', art: <Trade c="#0b0b0c" a="#1747e6" /> },
  'AI Nova Web': { bg: '#060606', fg: '#f1f1f1', accent: '#c6ff3d', face: 'mono', name: <>AI Nova<br />/web</>, label: 'Trading platform', art: <Orbit c="#f1f1f1" a="#c6ff3d" /> },
};

const FACE = {
  wide: 'wide font-black uppercase tracking-[-0.05em] leading-[0.86] text-[15cqw]',
  serif: 'font-serif tracking-[-0.03em] leading-[0.9] text-[16cqw]',
  mono: 'font-mono font-bold uppercase tracking-[-0.04em] leading-[0.95] text-[12cqw]',
};

export function hasPoster(entry: IndexEntry) {
  return entry.title in THEMES;
}

export default function Poster({ entry, index }: { entry: IndexEntry; index: number }) {
  const t = THEMES[entry.title];
  if (!t) return null;
  return (
    <span className="absolute inset-0 flex flex-col p-[7cqw]" style={{ background: t.bg, color: t.fg }}>
      <span className="flex items-center justify-between font-mono text-[3.4cqw] uppercase tracking-[0.18em] opacity-70">
        <span>No. {String(index + 1).padStart(2, '0')}</span>
        <span>{t.label}</span>
      </span>
      <span className="mt-[5cqw] block h-px w-full opacity-25" style={{ background: t.fg }} />
      <span className={`mt-[6cqw] block ${FACE[t.face]}`}>{t.name}</span>
      <span className="relative mt-auto block h-[30cqw] w-full">{t.art}</span>
      <span className="mt-[4cqw] flex items-end justify-between gap-[4cqw]">
        <span className="font-serif text-[4.6cqw] italic leading-tight opacity-85">{entry.tagline}</span>
        <span className="h-[4cqw] w-[4cqw] shrink-0" style={{ background: t.accent }} />
      </span>
    </span>
  );
}
