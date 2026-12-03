'use client';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import TunnelWall from '@/components/TunnelWall';
import { anton, ease, label } from '@/lib/poster';

/** Open walls lean in toward the vanishing point; folded walls swing past 90° and hide behind the frame edge. */
const OPEN_ANGLE = 64;
const FOLDED_ANGLE = 118;
/** How long each word pair stays on screen. */
const HOLD_MS = 3200;

const SETS = [
  { left: 'JUN', middle: 'LIM', right: 'HAO' },
  { left: 'FRONT', middle: '&', right: 'BACK' },
  { left: 'FIN', middle: '×', right: 'TECH' },
  { left: 'OPEN', middle: 'TO', right: 'WORK' },
];

/**
 * Poster-style hero: words printed on the two walls of a corridor.
 * Every few seconds the walls fold away and return with the next pair; scrolling glides between the tunnel and the intro in one move.
 */
export default function TunnelHero() {
  const track = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [folded, setFolded] = useState(false);
  const [intro, setIntro] = useState(true);
  const set = SETS[index];

  // -1 = far down the corridor (page load), 0 = standing at the tunnel mouth, 1 = flown all the way through.
  const progress = useMotionValue(-1);
  const fly = useTransform(progress, [-1, 0, 1], [-1800, 0, 1400]);
  const corridorFade = useTransform(progress, [-1, -0.75], [0, 1]);
  const centerScale = useTransform(progress, [0, 0.8], [1, 3.2]);
  const centerFade = useTransform(progress, [0.2, 0.6], [1, 0]);
  const chromeFade = useTransform(progress, [0, 0.3], [1, 0]);
  const transitioning = useRef(false);

  // Landing: the whole corridor travels up from the vanishing point to the frame, already open,
  // so the two walls never cross each other on the way in.
  useEffect(() => {
    // With reduced motion the words never cycle, so `intro` can stay true.
    if (reduce) {
      progress.set(0);
      return;
    }
    const arrival = animate(progress, 0, { duration: 1.8, delay: 0.15, ease, onComplete: () => setIntro(false) });
    return () => arrival.stop();
  }, [progress, reduce]);

  // Between the tunnel and the intro there is no in-between state: one scroll down flies through
  // and glides to the intro, one scroll up from the intro glides back and rebuilds the tunnel.
  useEffect(() => {
    const section = track.current;
    if (!section) return;

    const introTop = () => {
      const navHeight = document.querySelector('header')?.getBoundingClientRect().height ?? 0;
      return section.offsetTop + section.offsetHeight - navHeight;
    };
    const jumpTo = (y: number) => window.scrollTo({ top: y, behavior: 'instant' });
    const done = () => {
      transitioning.current = false;
    };

    // Returns true when the gesture was taken over by a transition.
    const go = (direction: 1 | -1) => {
      if (transitioning.current) return true;
      const y = window.scrollY;
      const target = introTop();
      const down = direction === 1 && y < target - 4;
      const up = direction === -1 && y > 0 && y <= target + 4;
      if (!down && !up) return false;

      if (reduce) {
        progress.set(0);
        jumpTo(down ? target : 0);
        return true;
      }

      transitioning.current = true;
      if (down) {
        animate(progress, 1, { duration: 0.9, ease: [0.7, 0, 0.3, 1] });
        animate(y, target, { duration: 1.05, delay: 0.3, ease: [0.65, 0, 0.35, 1], onUpdate: jumpTo, onComplete: done });
      } else {
        animate(y, 0, { duration: 1.05, ease: [0.65, 0, 0.35, 1], onUpdate: jumpTo, onComplete: done });
        animate(progress, 0, { duration: 0.9, delay: 0.35, ease });
      }
      return true;
    };

    const onWheel = (e: WheelEvent) => {
      if (e.deltaY !== 0 && go(e.deltaY > 0 ? 1 : -1)) e.preventDefault();
    };

    let touchStartY = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    const onTouchMove = (e: TouchEvent) => {
      const dy = touchStartY - e.touches[0].clientY;
      if (transitioning.current) e.preventDefault();
      else if (Math.abs(dy) > 12 && go(dy > 0 ? 1 : -1)) e.preventDefault();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const typing = target.closest('input, textarea, select, button, [contenteditable]');
      if (e.key === ' ' && typing) return;
      const direction = ['ArrowDown', 'PageDown', ' '].includes(e.key) ? 1 : ['ArrowUp', 'PageUp'].includes(e.key) ? -1 : 0;
      if (direction && go(direction)) e.preventDefault();
    };

    // Fallback for jumps that skip the gestures (scrollbar drag, the name link): rebuild the tunnel near the top.
    const onScroll = () => {
      if (!transitioning.current && progress.get() > 0 && window.scrollY < section.offsetHeight * 0.5) {
        animate(progress, 0, { duration: 0.8, ease });
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScroll);
    };
  }, [progress, reduce]);

  const next = () => (index + 1) % SETS.length;

  // Cycle the word pairs on a timer once the walls are open. Pauses while the tunnel is
  // flown through or the tab is hidden, and stays on the name when reduced motion is requested.
  useEffect(() => {
    if (reduce || folded || intro) return;
    let timer = 0;
    const schedule = () => {
      timer = window.setTimeout(() => {
        if (document.hidden || progress.get() > 0.01) schedule();
        else setFolded(true);
      }, HOLD_MS);
    };
    schedule();
    return () => window.clearTimeout(timer);
  }, [folded, intro, index, progress, reduce]);

  // When the walls finish folding away, swap the words and swing them back in.
  const handleWallSettled = () => {
    if (!folded) return;
    setIndex(next());
    setFolded(false);
  };

  const wall = (dir: 1 | -1) => ({
    initial: false as const,
    animate: { rotateY: dir * (folded ? FOLDED_ANGLE : OPEN_ANGLE) },
    transition: folded
      ? { duration: 0.45, ease: [0.55, 0, 0.9, 0.4] as const }
      : { duration: 0.9, delay: 0.05, ease },
  });

  return (
    <section ref={track} aria-labelledby="hero-name" className="relative bg-ink">
      <h1 id="hero-name" className="sr-only">Jun Hao Lim</h1>

      <div className="h-[calc(100svh-3.25rem)] p-2 sm:p-4">
        <div className="relative [container-type:size] h-full overflow-hidden rounded-[20px] border-2 border-ink bg-paper text-ink sm:rounded-[30px]">
          {/* 3D corridor */}
          <div aria-hidden="true" className="absolute inset-0" style={{ perspective: '42cqw' }}>
            <motion.div className="absolute inset-0 [transform-style:preserve-3d]" style={{ z: fly, opacity: corridorFade }}>
              {/* Depth rings give the corridor its floor and ceiling. */}
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="absolute inset-[7%_3%] rounded-[2cqw] border border-pop/50"
                  style={{ transform: `translateZ(${-i * 18}cqw)` }}
                />
              ))}

              <motion.div
                {...wall(1)}
                onAnimationComplete={handleWallSettled}
                className="absolute bottom-[7%] left-[3%] top-[7%] w-[62cqw] [transform-origin:0%_50%]"
              >
                <TunnelWall word={set.left} side="left" misprint />
              </motion.div>
              <motion.div
                {...wall(-1)}
                className="absolute bottom-[7%] right-[3%] top-[7%] w-[62cqw] [transform-origin:100%_50%]"
              >
                <TunnelWall word={set.right} side="right" misprint />
              </motion.div>
            </motion.div>
          </div>

          {/* Vanishing point: the small poster block at the end of the tunnel. */}
          <motion.div
            style={{ scale: centerScale, opacity: centerFade }}
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center"
          >
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.9, ease }}
              className="flex flex-col items-center"
            >
              <p className={`${label} hidden text-[clamp(0.55rem,1.6cqw,1.15rem)] sm:block`}>Portfolio 26</p>
              <p className={`${label} mt-1 hidden text-[clamp(0.55rem,0.7cqw,0.65rem)] text-ink/60 sm:block`}>Produced by Lim Jun Hao</p>
              <div className="relative mt-[1.5cqh] grid place-items-center">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.p
                    key={set.middle}
                    initial={reduce ? false : { opacity: 0, scale: 0.4 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0, scale: 1.8 }}
                    transition={{ duration: 0.5, ease }}
                    style={anton}
                    className="bg-paper px-[1cqw] text-[clamp(1.75rem,8cqw,7rem)] leading-[0.9] text-pop"
                  >
                    {set.middle}
                  </motion.p>
                </AnimatePresence>
              </div>
              <p className={`${label} mt-[1.5cqh] hidden text-[clamp(0.55rem,1cqw,0.8rem)] text-ink/50 sm:block`}>Kuala Lumpur, MY</p>
            </motion.div>
          </motion.div>

          {/* Frame corners */}
          <motion.div style={{ opacity: chromeFade }} className={`${label} pointer-events-none absolute inset-0 z-20 text-[clamp(0.6rem,0.9cqw,0.75rem)]`}>
            <p className="absolute left-[1.6cqw] top-[1.4cqh]">Lim Jun Hao<br />Software developer</p>
            <p className="absolute right-[1.6cqw] top-[1.4cqh] text-right">20<br />26</p>
            <p className="absolute bottom-[1.4cqh] left-[1.6cqw]">04 projects<br />FinTech and Web3</p>
            <div aria-hidden="true" className="absolute bottom-[1.4cqh] left-1/2 flex -translate-x-1/2 flex-col items-center gap-1.5">
              <span className="tabular-nums">0{index + 1} / 0{SETS.length}</span>
              <span className="flex gap-1">
                {SETS.map((pair, i) => (
                  <span key={pair.left} className="relative h-[3px] w-6 overflow-hidden rounded-full bg-ink/15">
                    {i < index && <span className="absolute inset-0 bg-pop" />}
                    {i === index && !intro && !reduce && (
                      <motion.span
                        key={index}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: HOLD_MS / 1000, ease: 'linear' }}
                        className="absolute inset-0 origin-left bg-pop"
                      />
                    )}
                  </span>
                ))}
              </span>
            </div>
            <p className="absolute bottom-[1.4cqh] right-[1.6cqw] text-right">Scroll<br />to enter</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
