'use client';
import { motion, useReducedMotion } from 'framer-motion';
import TunnelWall from '@/components/TunnelWall';
import { anton, ease, label } from '@/lib/poster';

/** A short tunnel that closes the poster series: the walls swing open when it scrolls into view. */
export default function ContactTunnel({ email }: { email: string }) {
  const reduce = useReducedMotion();
  const wall = (dir: 1 | -1) => ({
    initial: reduce ? false : { rotateY: 0 },
    whileInView: { rotateY: dir * 62 },
    viewport: { once: true, amount: 0.5 },
    transition: { duration: 1.4, ease },
  });

  return (
    <div className="relative h-[clamp(20rem,62svh,40rem)] [container-type:size]">
      <div aria-hidden="true" className="absolute inset-0" style={{ perspective: '42cqw' }}>
        <div className="absolute inset-0 [transform-style:preserve-3d]">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="absolute inset-[6%_3%] rounded-[2cqw] border border-black/20" style={{ transform: `translateZ(${-i * 18}cqw)` }} />
          ))}
          <motion.div {...wall(1)} className="absolute bottom-[6%] left-[3%] top-[6%] w-[62cqw] [transform-origin:0%_50%]">
            <TunnelWall word="LET'S" side="left" />
          </motion.div>
          <motion.div {...wall(-1)} className="absolute bottom-[6%] right-[3%] top-[6%] w-[62cqw] [transform-origin:100%_50%]">
            <TunnelWall word="TALK" side="right" />
          </motion.div>
        </div>
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <h2 id="contact-title" className="sr-only">Let’s talk</h2>
        <p className={`${label} text-[clamp(0.55rem,1.4cqw,0.95rem)]`}>Contact</p>
        <p style={anton} className="mt-1 bg-[#ececec] px-[1cqw] text-[clamp(1.4rem,5cqw,3.5rem)] leading-[0.9]">06</p>
        <a href={`mailto:${email}`} className={`${label} relative z-10 mt-2 hidden text-[clamp(0.5rem,1cqw,0.7rem)] underline decoration-2 underline-offset-4 sm:block`}>
          Email me
        </a>
      </div>
    </div>
  );
}
