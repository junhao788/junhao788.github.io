'use client';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { journey } from '@/lib/content';
import { anton, ease, label, posterHeadline } from '@/lib/poster';

// Read as a journey: oldest first.
const stops = [...journey].reverse();

/**
 * Experience as a journey. On wide screens a giant year stays pinned on the left and rolls to
 * the next stop as each entry reaches the middle of the screen; the current entry is lit, the rest dim.
 */
export default function Journey() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      // A thin band across the middle of the screen decides which stop is current.
      { rootMargin: '-45% 0px -45% 0px' },
    );
    items.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const current = stops[active];

  return (
    <section id="experience" aria-labelledby="experience-title" className="bg-black px-5 py-24 text-[#ececec] sm:px-10 sm:py-32 lg:px-16">
      <div className={`${label} flex justify-between text-[0.65rem] text-[#ececec]/60`}>
        <span>Experience and education</span>
        <span>04 / 06</span>
      </div>
      <h2 id="experience-title" style={anton} className={`${posterHeadline} mt-6 text-[clamp(3.4rem,11vw,10rem)]`}>
        The journey
      </h2>

      <div className="mt-16 lg:grid lg:grid-cols-12 lg:gap-12">
        {/* Pinned year, desktop only. */}
        <div aria-hidden="true" className="hidden lg:col-span-6 lg:block">
          <div className="sticky top-[calc(50svh-9rem)]">
            <div className={`${label} mb-4 flex items-center gap-3 text-[0.65rem] text-[#ececec]/60`}>
              <span className="tabular-nums">Stop 0{active + 1} / 0{stops.length}</span>
              <span className="flex gap-1">
                {stops.map((stop, i) => (
                  <span key={`${stop.role}-${stop.when}`} className={`h-[3px] w-6 rounded-full transition-colors ${i <= active ? 'bg-[#ececec]' : 'bg-[#ececec]/20'}`} />
                ))}
              </span>
            </div>
            <div className="relative h-[clamp(8rem,13vw,12rem)] overflow-hidden">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.p
                  key={`${current.role}-${current.when}`}
                  initial={reduce ? false : { y: '100%' }}
                  animate={{ y: '0%' }}
                  exit={reduce ? undefined : { y: '-100%' }}
                  transition={{ duration: 0.6, ease }}
                  style={anton}
                  className="absolute inset-0 whitespace-nowrap text-[clamp(7rem,11.5vw,11rem)] leading-[1.05] tabular-nums"
                >
                  {current.when}
                </motion.p>
              </AnimatePresence>
            </div>
            <p className={`${label} mt-4 text-[0.7rem] text-[#ececec]/60`}>{current.org}</p>
          </div>
        </div>

        <ol className="lg:col-span-6">
          {stops.map((stop, i) => (
            <li
              key={`${stop.role}-${stop.when}`}
              ref={(el) => {
                items.current[i] = el;
              }}
              data-index={i}
              className={`border-t-2 border-[#ececec] py-10 transition-opacity duration-500 lg:flex lg:min-h-[60svh] lg:flex-col lg:justify-center ${
                i === active ? 'lg:opacity-100' : 'lg:opacity-30'
              }`}
            >
              <p style={anton} className="text-[clamp(3rem,14vw,5rem)] leading-[0.9] tabular-nums lg:hidden">{stop.when}</p>
              <p className={`${label} mt-4 text-[0.62rem] text-[#ececec]/60 lg:mt-0`}>Stop 0{i + 1}</p>
              <h3 className="mt-2 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{stop.role}</h3>
              <p className={`${label} mt-3 text-[0.72rem]`}>{stop.org}</p>
              {stop.meta && <p className="mt-2 text-[#ececec]/60">{stop.meta}</p>}
              {stop.body && <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-[#ececec]/85">{stop.body}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
