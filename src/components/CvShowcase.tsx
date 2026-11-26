'use client';
import Image from 'next/image';
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { CV_URL } from '@/lib/content';

/** The CV lies on the floor like a sheet of paper and stands up as it scrolls into view. */
export default function CvShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const tilt = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [55, 0]);
  const rotate = useTransform(scrollYProgress, [0, 1], reduce ? [2, 2] : [-6, 2]);

  return (
    <div ref={ref} className="mx-auto w-full max-w-[640px] [perspective:1600px]">
      <motion.a
        href={CV_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open the full CV as a PDF"
        style={{ rotateX: tilt, rotate, transformOrigin: '50% 100%' }}
        className="block overflow-hidden rounded-[14px] border-2 border-black bg-white"
      >
        <Image
          src="/cv-resume-preview.png"
          alt="Preview of Lim Jun Hao’s one-page CV"
          width={1190}
          height={1540}
          sizes="(max-width: 700px) 90vw, 640px"
          className="h-auto w-full"
        />
      </motion.a>
    </div>
  );
}
