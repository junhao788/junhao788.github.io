'use client';
import { motion, useReducedMotion } from 'framer-motion';
import TunnelWall from '@/components/TunnelWall';
import { anton, ease, label } from '@/lib/poster';

/**
 * A short tunnel that closes the poster series. Like the hero, the corridor arrives from the
 * vanishing point with its walls already open, so the two words never cross on the way in.
 */
export default function ContactTunnel({ email }: { email: string }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : 'far'}
      whileInView="near"
      viewport={{ once: true, amount: 0.4 }}
      className="relative h-[clamp(20rem,62svh,40rem)] [container-type:size]"
    >
      <motion.div
        aria-hidden="true"
        variants={{ far: { opacity: 0 }, near: { opacity: 1, transition: { duration: 0.6 } } }}
        className="absolute inset-0"
        style={{ perspective: '42cqw' }}
      >
        <motion.div
          variants={{ far: { z: -1800 }, near: { z: 0, transition: { duration: 1.8, ease } } }}
          className="absolute inset-0 [transform-style:preserve-3d]"
        >
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="absolute inset-[6%_3%] rounded-[2cqw] border border-pop/50" style={{ transform: `translateZ(${-i * 18}cqw)` }} />
          ))}
          <div className="absolute bottom-[6%] left-[3%] top-[6%] w-[62cqw] [transform-origin:0%_50%]" style={{ transform: 'rotateY(62deg)' }}>
            <TunnelWall word="LET'S" side="left" misprint />
          </div>
          <div className="absolute bottom-[6%] right-[3%] top-[6%] w-[62cqw] [transform-origin:100%_50%]" style={{ transform: 'rotateY(-62deg)' }}>
            <TunnelWall word="TALK" side="right" misprint />
          </div>
        </motion.div>
      </motion.div>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <h2 id="contact-title" className="sr-only">Let’s talk</h2>
        <p className={`${label} text-[clamp(0.55rem,1.4cqw,0.95rem)]`}>Contact</p>
        <p style={anton} className="mt-1 bg-paper px-[1cqw] text-[clamp(1.4rem,5cqw,3.5rem)] leading-[0.9]">06</p>
        <a href={`mailto:${email}`} className={`${label} relative z-10 mt-2 hidden text-[clamp(0.5rem,1cqw,0.7rem)] underline decoration-2 underline-offset-4 sm:block`}>
          Email me
        </a>
      </div>
    </motion.div>
  );
}
