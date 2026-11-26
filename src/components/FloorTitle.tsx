'use client';
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { anton } from '@/lib/poster';

/**
 * A headline painted on the tunnel floor: it lies flat as it enters the screen
 * and stands up as you scroll it into view.
 */
export default function FloorTitle({ id, children }: { id: string; children: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center 40%'] });
  const rotateX = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [72, 0]);

  return (
    <div ref={ref} className="[perspective:900px]">
      <motion.h2
        id={id}
        style={{ ...anton, rotateX, transformOrigin: '50% 100%' }}
        className="text-center text-[clamp(4rem,17vw,17rem)] uppercase leading-[0.82]"
      >
        {children}
      </motion.h2>
    </div>
  );
}
