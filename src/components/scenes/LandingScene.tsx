'use client';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { animate, AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

const SETTLE = [0.16, 1, 0.3, 1] as const;
const INTRO = 1.25; // seconds the curtain stays down; the landing waits for it

/** The way in: a Klein curtain counts to 100, then lifts off the page. */
function Curtain({ still }: { still: boolean }) {
  const [gone, setGone] = useState(false);
  const count = useMotionValue(0);
  const text = useTransform(count, (v) => String(Math.round(v)).padStart(3, '0'));
  useEffect(() => {
    if (still) return;
    const c = animate(count, 100, { duration: INTRO - 0.2, ease: [0.65, 0, 0.35, 1] });
    const t = setTimeout(() => setGone(true), INTRO * 1000);
    return () => {
      c.stop();
      clearTimeout(t);
    };
  }, [count, still]);
  return (
    <AnimatePresence>
      {!still && !gone && (
        <motion.div
          aria-hidden="true"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[250] flex flex-col justify-between bg-klein px-6 pb-8 pt-6 text-white sm:px-10 lg:px-16"
        >
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-white/70">
            <span>Portfolio — 2026</span>
            <span>Loading the good stuff</span>
          </div>
          <div className="flex items-end justify-between gap-6">
            <span className="font-signature text-[clamp(2.6rem,6vw,5rem)] leading-none">Jun Hao Lim</span>
            <motion.span className="text-[clamp(4rem,14vw,11rem)] font-black leading-[0.8] tracking-[-0.06em]">{text}</motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Where each letter of "complex" sits when tangled; fixed, so the server and the browser agree. */
const TANGLE = [
  { r: -14, y: -0.1 },
  { r: 9, y: 0.07 },
  { r: -6, y: -0.05 },
  { r: 16, y: 0.1 },
  { r: -11, y: -0.08 },
  { r: 7, y: 0.06 },
  { r: -18, y: -0.04 },
];

/** "complex", in a tangle: it straightens out once the page is in, and tangles again when you point at it or tap it. */
function Complex({ delay, still }: { delay: number; still: boolean }) {
  const [tangled, setTangled] = useState(!still);
  useEffect(() => {
    if (still) return;
    const t = setTimeout(() => setTangled(false), delay * 1000);
    return () => clearTimeout(t);
  }, [delay, still]);
  return (
    <span
      onPointerEnter={(e) => e.pointerType === 'mouse' && setTangled(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setTangled(false)}
      onClick={() => setTangled((t) => !t)}
      className="pointer-events-auto mr-[0.12em] inline-block cursor-default font-serif text-[0.92em] font-normal normal-case italic tracking-[-0.03em]"
    >
      {'complex'.split('').map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          animate={tangled ? { rotate: TANGLE[i].r, y: `${TANGLE[i].y}em` } : { rotate: 0, y: '0em' }}
          transition={{ type: 'spring', stiffness: 260, damping: tangled ? 10 : 16, delay: tangled ? 0 : i * 0.03 }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

/** Kuala Lumpur time, ticking each minute; empty on the server. */
const klTime = () => new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kuala_Lumpur', hour: '2-digit', minute: '2-digit' }).format(new Date());
const subscribe = (cb: () => void) => {
  const t = setInterval(cb, 15_000);
  return () => clearInterval(t);
};
const useKlTime = () => useSyncExternalStore(subscribe, klTime, () => '');

/** One line of the headline, rising out of a mask on load. */
function Line({ children, delay, still }: { children: React.ReactNode; delay: number; still: boolean }) {
  return (
    <span className="-my-[0.14em] block overflow-hidden py-[0.14em]">
      <motion.span className="block" initial={still ? false : { y: '110%' }} animate={{ y: '0%' }} transition={{ delay, duration: 1.1, ease: SETTLE }}>
        {children}
      </motion.span>
    </span>
  );
}

/** The landing: a short intro, one big line, and a card saying I'm available. */
export default function LandingScene() {
  const ref = useRef<HTMLElement>(null);
  const still = !!useReducedMotion();
  const time = useKlTime();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const lift = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  // On the way out, the two lines of the headline part.
  const apartL = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const apartR = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const wait = still ? 0 : INTRO;
  const fadeIn = (delay: number) => (still ? {} : { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { delay: wait + delay, duration: 0.8, ease: SETTLE } });

  return (
    <section ref={ref} id="top" aria-label="Lim Jun Hao" className="relative h-svh min-h-[540px] overflow-hidden bg-paper">
      <h1 className="sr-only">Jun Hao Lim</h1>
      <Curtain still={still} />
      <motion.div style={still ? undefined : { y: lift, opacity: fade }} className="mx-auto flex h-full max-w-[1500px] flex-col px-6 pb-20 pt-24 sm:px-10 lg:px-16 [@media(max-height:700px)]:pt-20">
        <motion.div {...fadeIn(0.1)} className="flex items-center justify-between border-b border-ink/15 pb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/55">
          <span>Frontend &amp; Full-Stack Developer</span>
          <span className="max-sm:hidden">Portfolio — 2026</span>
        </motion.div>

        <div className="mt-6 flex items-start justify-between gap-10">
          <motion.p {...fadeIn(0.25)} className="max-w-[22rem] font-serif text-lg leading-snug text-ink/80 sm:text-xl">
            Building web experiences for FinTech and Web3.
          </motion.p>
          {/* Available: in place of a portrait, a card with the facts a recruiter wants first. */}
          <motion.aside {...fadeIn(0.7)} className="w-60 shrink-0 max-lg:hidden">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/55">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Open to work
            </div>
            <p className="mt-3 text-sm font-semibold">Lim Jun Hao</p>
            <p className="text-sm text-ink/60">Kuala Lumpur{time && ` · ${time}`}</p>
            <div className="mt-4 border-t border-ink/15 pt-3">
              <a href="#contact" className="group flex items-center justify-between text-sm font-semibold text-klein">
                Say hello
                <ArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </motion.aside>
        </div>

        <div className="mt-auto">
          <p aria-hidden="true" className="text-[clamp(3rem,13vw,6rem)] font-black sm:whitespace-nowrap sm:text-[min(10.2vw,22svh,11rem)] uppercase leading-[0.86] tracking-[-0.06em] text-ink">
            <motion.span style={still ? undefined : { x: apartL }} className="block">
              <Line delay={wait + 0.05} still={still}>
                Jun Hao makes
              </Line>
            </motion.span>
            <motion.span style={still ? undefined : { x: apartR }} className="block whitespace-nowrap">
              <Line delay={wait + 0.18} still={still}>
                <Complex delay={wait + 1.3} still={still} />
                simple<span className="text-klein">.</span>
              </Line>
            </motion.span>
          </p>
        </div>

        <motion.div {...fadeIn(0.8)} className="mt-6 flex flex-wrap gap-3 lg:hidden">
          <a href="#work" className="inline-flex h-11 items-center gap-2 bg-ink px-5 font-semibold text-white">
            See my work
            <ArrowDown size={17} aria-hidden="true" />
          </a>
          <a href="#contact" className="inline-flex h-11 items-center gap-2 bg-klein px-5 font-semibold text-white">
            Say hello
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:block">
        <motion.a {...fadeIn(1)} href="#work" className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/50 hover:text-ink">
          See my work
          <ArrowDown size={13} aria-hidden="true" className="animate-bounce" />
        </motion.a>
      </div>
    </section>
  );
}
