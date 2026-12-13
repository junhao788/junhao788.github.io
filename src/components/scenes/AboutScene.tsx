'use client';
import { useEffect, useState } from 'react';
import { motion, type MotionValue, useTransform } from 'framer-motion';
import { facts, skills } from '@/lib/content';
import { useScene } from './useScene';

const STATEMENT =
  'I started with smart contracts. Now I build the parts people actually touch: checkouts, dashboards and the sites that explain a product.';
const BADGE = 'Frontend · Full-stack · Web3 · Open to work · ';

function Word({ word, index, total, progress }: { word: string; index: number; total: number; progress: MotionValue<number> }) {
  const at = 0.05 + (index / total) * 0.45;
  const opacity = useTransform(progress, [at - 0.03, at + 0.03], [0.15, 1]);
  return <motion.span style={{ opacity }}>{word} </motion.span>;
}

/** A figure that counts up from zero as the shot plays; non-numeric figures simply fade in. */
function Figure({ figure, text, index, progress }: { figure: string; text: string; index: number; progress: MotionValue<number> }) {
  const start = 0.5 + index * 0.05;
  const opacity = useTransform(progress, [start, start + 0.06], [0, 1]);
  const y = useTransform(progress, [start, start + 0.06], [30, 0]);
  const numeric = /^\d+$/.test(figure);
  const target = Number(figure);
  const from = figure.length === 4 ? target - 6 : 0;
  const value = useTransform(progress, [start, start + 0.12], [from, target]);
  const shown = useTransform(value, (v) => (numeric ? String(Math.round(v)).padStart(figure.length, '0') : figure));
  return (
    <motion.div style={{ opacity, y }} className="border-t border-ink/20 pt-3">
      <dt className="wide text-[clamp(1.6rem,2.4vw,2.4rem)] font-black leading-none tracking-[-0.04em] tabular-nums">
        <motion.span>{shown}</motion.span>
      </dt>
      <dd className="mt-2 text-[13px] leading-snug text-ink/60">{text}</dd>
    </motion.div>
  );
}

/** The time in Kuala Lumpur, ticking. Blank on the server so the first paint matches. */
function KlClock() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kuala_Lumpur', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time || '--:--:--'}</span>;
}

/** A Klein seal with a ring of type that turns slowly around my initials. */
function Seal() {
  return (
    <div className="relative grid aspect-square w-full place-items-center rounded-full bg-klein text-white shadow-[0_30px_60px_-25px_rgba(0,47,167,0.7)]">
      <svg viewBox="0 0 120 120" aria-hidden="true" className="absolute inset-0 h-full w-full animate-[spin_22s_linear_infinite]">
        <defs>
          <path id="about-badge-ring" d="M60 60 m-48 0 a48 48 0 1 1 96 0 a48 48 0 1 1 -96 0" />
        </defs>
        <text className="fill-white font-mono text-[9px] uppercase tracking-[0.2em]">
          <textPath href="#about-badge-ring">{BADGE}</textPath>
        </text>
      </svg>
      <span aria-hidden="true" className="font-signature text-[clamp(2rem,3.4vw,3.4rem)] leading-none">JH</span>
    </div>
  );
}

/** A live status line: open to work, and the time where I am. */
function Status() {
  return (
    <p className="flex items-center gap-4 rounded-full border border-ink/15 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/80">
      <span className="flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        </span>
        Open to work
      </span>
      <span className="h-3 w-px bg-ink/20" />
      <span>
        KL <KlClock /> <span className="text-ink/45">GMT+8</span>
      </span>
    </p>
  );
}

/** Skills as channels on a mixing desk: each one a live level meter, grouped like buses. */
function Mixer() {
  let channel = 0;
  return (
    <div className="[@media(max-height:820px)]:hidden">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/45">[ Toolkit — live ]</p>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-3">
        {skills.map((group) => (
          <div key={group.group} className="min-w-0">
            <p className="border-b border-ink/20 pb-1 font-mono text-[9px] uppercase tracking-[0.18em] text-ink/50">{group.group}</p>
            <ul className="mt-2 flex gap-2">
              {group.items.map((item) => {
                const k = channel++;
                return (
                  <li key={item} className="flex w-11 flex-col items-center gap-1.5">
                    <span className="relative h-14 w-3 overflow-hidden rounded-[3px] bg-ink/[0.07] [mask-image:repeating-linear-gradient(0deg,#000_0_3px,transparent_3px_5px)]">
                      <span
                        className="absolute inset-0 origin-bottom bg-[linear-gradient(0deg,#002fa7_0%,#002fa7_70%,#050505_70%)] [animation:meter_var(--d)_ease-in-out_infinite_alternate]"
                        style={{ '--d': `${0.9 + ((k * 37) % 11) / 10}s`, animationDelay: `${-((k * 53) % 17) / 10}s` } as React.CSSProperties}
                      />
                    </span>
                    <span className="w-full truncate text-center font-mono text-[8.5px] uppercase tracking-[0.06em] text-ink/70">{item}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * About, as an editorial spread: a live status line, the statement lighting up word by word at full width with a
 * turning Klein seal beside it, then the figures counting up and the toolkit running like a mixing desk.
 */
export default function AboutScene() {
  const { ref, progress, still } = useScene<HTMLElement>();
  const words = STATEMENT.split(' ');
  const sealTurn = useTransform(progress, [0, 1], [-30, 200]);
  const sealScale = useTransform(progress, [0.02, 0.2], [0.6, 1]);
  const rule = useTransform(progress, [0.02, 0.3], [0, 1]);

  const body = (
    <div className="mx-auto w-full max-w-[1400px]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink/50">[ About ] — Fig. 03</p>
        <Status />
      </div>
      <motion.span aria-hidden="true" style={still ? undefined : { scaleX: rule }} className="mt-5 block h-px origin-left bg-ink/20" />
      <h2 id="about-title" className="sr-only">
        About me
      </h2>
      <div className="mt-[min(2.5rem,4svh)] grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
        <p className="wide text-[clamp(1.9rem,min(4vw,6.4svh),4.4rem)] font-extrabold leading-[1.02] tracking-[-0.035em] lg:col-span-10">
          {still ? STATEMENT : words.map((w, i) => <Word key={`${w}-${i}`} word={w} index={i} total={words.length} progress={progress} />)}
        </p>
        <motion.div style={still ? undefined : { rotate: sealTurn, scale: sealScale }} className="w-[clamp(7rem,11vw,10rem)] max-lg:hidden lg:col-span-2 lg:justify-self-end">
          <Seal />
        </motion.div>
      </div>
      <div className="mt-[min(2.5rem,4svh)] grid gap-8 lg:grid-cols-12 lg:gap-10">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4 lg:col-span-12">
          {facts.map((f, i) =>
            still ? (
              <div key={f.figure} className="border-t border-ink/20 pt-3">
                <dt className="wide text-3xl font-black">{f.figure}</dt>
                <dd className="mt-2 text-sm text-ink/60">{f.text}</dd>
              </div>
            ) : (
              <Figure key={f.figure} figure={f.figure} text={f.text} index={i} progress={progress} />
            ),
          )}
        </dl>
        <div className="max-sm:hidden lg:col-span-12">
          <Mixer />
        </div>
      </div>
    </div>
  );

  if (still) {
    return (
      <section id="about" aria-labelledby="about-title" className="bg-paper px-5 py-24 text-ink sm:px-10 lg:px-16">
        {body}
      </section>
    );
  }

  return (
    <section ref={ref} id="about" aria-labelledby="about-title" className="relative h-[240svh] bg-paper text-ink">
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden px-6 pb-16 pt-24 sm:px-10 lg:px-16">{body}</div>
    </section>
  );
}
