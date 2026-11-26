'use client';
import Image from 'next/image';
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Poster from '@/components/Poster';
import { CV_URL } from '@/lib/content';
import { anton, label, pillDark, pillLine, posterHeadline } from '@/lib/poster';

/** Second poster in the series: who I am, with the portrait pinned like a print that settles as you arrive. */
export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const rotate = useTransform(scrollYProgress, [0, 1], reduce ? [-3, -3] : [-14, -3]);
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [120, 0]);

  return (
    <Poster
      labelledBy="intro-title"
      corners={{
        tl: <>Introduction<br />02 / 06</>,
        tr: <>Kuala Lumpur<br />UTC+8</>,
        bl: <>React, Next.js<br />TypeScript</>,
        br: <>Open to<br />work</>,
      }}
    >
      <div ref={ref} className="grid min-h-[calc(100svh-3.25rem-2rem)] items-center gap-12 px-5 py-20 sm:px-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-16 lg:px-16">
        <div className="min-w-0">
          <p className={`${label} text-[0.8rem] sm:text-sm`}>Hi, I’m Jun Hao</p>
          <h2 id="intro-title" style={anton} className={`${posterHeadline} mt-5 text-[clamp(3.4rem,10.5vw,10rem)]`}>
            Frontend &amp; Full-Stack Developer
          </h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-black/70 sm:text-xl">
            Building web experiences for FinTech and Web3.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#work" className={pillDark}>See my work</a>
            <a href={CV_URL} target="_blank" rel="noopener noreferrer" className={pillLine}>Read my CV</a>
          </div>
        </div>

        <motion.figure style={{ rotate, y }} className="mx-auto w-full max-w-[24rem] rounded-[22px] border-2 border-black bg-white p-3 lg:mx-0 lg:justify-self-end">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] border-2 border-black">
            <Image
              src="/junhao-hero-color.jpg"
              alt="Jun Hao Lim Portrait"
              fill
              sizes="(max-width: 1023px) 90vw, 384px"
              className="object-cover object-[center_30%]"
            />
          </div>
          <figcaption className={`${label} flex items-end justify-between gap-3 px-1 pb-1 pt-3 text-[0.62rem]`}>
            <span>Lim Jun Hao<br />Developer</span>
            <span className="text-right">Kuala Lumpur<br />2026</span>
          </figcaption>
        </motion.figure>
      </div>
    </Poster>
  );
}
