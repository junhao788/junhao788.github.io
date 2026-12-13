'use client';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity, wrap } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import { EMAIL, socials } from '@/lib/content';

const SETTLE = [0.16, 1, 0.3, 1] as const;

/** One line of the headline, rising out of a mask as the section comes into view. */
function Line({ children, delay, still, shown }: { children: React.ReactNode; delay: number; still: boolean; shown: boolean }) {
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span className="block" initial={still ? false : { y: '110%' }} animate={shown || still ? { y: '0%' } : undefined} transition={{ delay, duration: 1.1, ease: SETTLE }}>
        {children}
      </motion.span>
    </span>
  );
}

const BAND = ['Let’s build something good', 'Open to work', 'Kuala Lumpur, GMT+8', 'Frontend & Full-Stack', 'Say hello'];

/**
 * The way in: a Klein band runs across the top of the section. It drifts on its own, speeds up with the scroll,
 * and runs backwards when you scroll back up.
 */
function Band({ still }: { still: boolean }) {
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const boost = useTransform(velocity, [-2000, 0, 2000], [-5, 0, 5], { clamp: false });
  const direction = useRef(1);
  const left = useTransform(x, (v) => `${wrap(-50, 0, v)}%`);
  useAnimationFrame((_, delta) => {
    if (still) return;
    const b = boost.get();
    if (b < 0) direction.current = -1;
    else if (b > 0) direction.current = 1;
    x.set(x.get() - direction.current * (delta / 1000) * 2.2 * (1 + Math.abs(b)));
  });
  const run = (
    <span className="flex shrink-0 items-center">
      {BAND.map((t) => (
        <span key={t} className="flex items-center whitespace-nowrap">
          <span className="px-6">{t}</span>
          <span className="h-2 w-2 bg-white" />
        </span>
      ))}
    </span>
  );
  return (
    <div aria-hidden="true" className="overflow-hidden bg-klein py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-white">
      <motion.div style={{ x: left }} className="flex w-max">
        {run}
        {run}
        {run}
        {run}
      </motion.div>
    </div>
  );
}

const WORDS = ['good', 'useful', 'bold', 'real'];

/** The last word of the headline rolls through a few, every couple of seconds, once the section is on screen. */
function Rolling({ on, still }: { on: boolean; still: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!on || still) return;
    const t = setInterval(() => setI((n) => (n + 1) % WORDS.length), 2200);
    return () => clearInterval(t);
  }, [on, still]);
  return (
    <span className="relative inline-flex overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={WORDS[i]} initial={{ y: '100%' }} animate={{ y: '0%' }} exit={{ y: '-100%' }} transition={{ duration: 0.6, ease: SETTLE }} className="inline-block">
          {WORDS[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** The email, as the main way to reach me, with a button that copies it. */
function Email() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked: the address is still a mailto link right beside the button.
    }
  };
  return (
    <div className="flex items-center gap-3 border-b-2 border-ink pb-3">
      <a href={`mailto:${EMAIL}`} className="min-w-0 flex-1 truncate text-[clamp(1.25rem,2.2vw,1.9rem)] font-semibold tracking-[-0.02em] hover:text-klein">
        {EMAIL}
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? 'Email copied' : 'Copy email'}
        className="grid h-10 w-10 shrink-0 place-items-center border border-ink/20 transition-colors hover:border-klein hover:text-klein"
      >
        {copied ? <Check size={17} aria-hidden="true" className="text-klein" /> : <Copy size={16} aria-hidden="true" />}
      </button>
    </div>
  );
}

/** Contact, in the landing's voice: one big line, the email first, and a short form. */
export default function ClosingScene() {
  const still = !!useReducedMotion();
  const title = useRef<HTMLHeadingElement>(null);
  const shown = useInView(title, { once: true, amount: 0.5 });
  const reveal = (delay: number) => (still ? {} : { initial: { opacity: 0, y: 14 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.3 }, transition: { delay, duration: 0.8, ease: SETTLE } });

  return (
    <>
      <Band still={still} />
      <section id="contact" aria-labelledby="contact-title" className="relative bg-paper">
        <div className="mx-auto flex min-h-svh max-w-[1500px] flex-col px-6 pb-20 pt-20 sm:px-10 lg:px-16 [@media(max-height:700px)]:pt-16">
          <div className="flex items-center justify-between border-b border-ink/15 pb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/55">
            <span>07 — Contact</span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Open to work
            </span>
          </div>

          <h2
            ref={title}
            id="contact-title"
            className="mt-8 text-[clamp(3rem,13vw,6rem)] font-black uppercase leading-[0.86] tracking-[-0.06em] text-ink sm:whitespace-nowrap sm:text-[min(10.2vw,15svh,11rem)] [@media(max-height:700px)]:mt-4"
          >
            <Line delay={0} still={still} shown={shown}>
              Let’s build
            </Line>
            <Line delay={0.12} still={still} shown={shown}>
              <span className="mr-[0.12em] font-serif text-[0.92em] font-normal normal-case italic tracking-[-0.03em]">something</span>
              <span className="sr-only">good</span>
              <span aria-hidden="true">
                <Rolling on={shown} still={still} />
              </span>
              <span className="text-klein">.</span>
            </Line>
          </h2>

          <div className="mt-auto grid gap-10 pt-10 lg:grid-cols-12 lg:gap-16 [@media(max-height:700px)]:pt-4">
            <motion.div {...reveal(0.1)} className="lg:col-span-5">
              <p className="max-w-[24rem] font-serif text-lg leading-snug text-ink/80 sm:text-xl">Hiring for a frontend or full-stack role? Send a message and I’ll get back to you.</p>
              <div className="mt-6 [@media(max-height:700px)]:mt-4">
                <Email />
              </div>
              <div className="mt-4 flex gap-6 font-mono text-[11px] uppercase tracking-[0.18em]">
                {socials.map((s) => (
                  <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-ink/60 hover:text-klein">
                    {s.name}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </motion.div>
            <motion.div {...reveal(0.2)} className="lg:col-span-7">
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
