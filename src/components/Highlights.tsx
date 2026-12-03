'use client';
import { motion, useReducedMotion } from 'framer-motion';
import Poster from '@/components/Poster';
import TunnelWall from '@/components/TunnelWall';
import { anton, ease, label, posterHeadline } from '@/lib/poster';

const facts = [
  { word: 'x402', text: 'Payment flows for people and AI agents, built for Higgspay at Bitechain.' },
  { word: '04', text: 'Products I’ve built or helped build. All of them are live on the web.' },
  { word: '2022', text: 'The year I started writing smart contracts in Solidity.' },
  { word: 'KL', text: 'Based in Kuala Lumpur, UTC+8. Ready for a frontend or full-stack role.' },
];

/**
 * Four facts on one poster. Each figure is stretched to fill its cell like the tunnel walls,
 * and the four stand up from the floor one after another when the poster scrolls into view.
 */
export default function Highlights() {
  const reduce = useReducedMotion();

  return (
    <Poster
      labelledBy="highlights-title"
      corners={{
        tl: <>The highlights<br />In four figures</>,
        tr: <>Lim Jun Hao<br />Developer</>,
      }}
    >
      <div className="px-5 pb-8 pt-20 sm:px-10 lg:px-16">
        <h2 id="highlights-title" style={anton} className={`${posterHeadline} text-[clamp(3rem,9vw,8rem)]`}>
          The highlights
        </h2>
      </div>

      <ul className="grid border-t-2 border-ink md:grid-cols-2">
        {facts.map((fact, i) => (
          <li
            key={fact.word}
            className={`flex flex-col gap-5 border-ink p-5 sm:p-8 lg:p-10 ${i > 0 ? 'border-t-2' : ''} ${
              i === 1 ? 'md:border-l-2 md:border-t-0' : ''
            } ${i === 3 ? 'md:border-l-2' : ''}`}
          >
            <div className={`${label} flex justify-between text-[0.62rem]`}>
              <span>Highlight</span>
              <span>0{i + 1} / 0{facts.length}</span>
            </div>
            {/* The flat word has almost no visible height, so the unrotated box watches the viewport for it. */}
            <motion.div
              initial={reduce ? false : 'flat'}
              whileInView="standing"
              viewport={{ once: true, amount: 0.3 }}
              className="[perspective:900px]"
            >
              <motion.div
                variants={{
                  flat: { rotateX: 88, opacity: 0 },
                  standing: { rotateX: 0, opacity: 1, transition: { duration: 1.1, delay: i * 0.12, ease } },
                }}
                style={{ transformOrigin: '50% 100%' }}
                className="h-[clamp(7.5rem,17vw,15rem)] w-full"
                aria-hidden="true"
              >
                <TunnelWall word={fact.word} side="left" misprint />
              </motion.div>
            </motion.div>
            <p className="max-w-[34ch] text-lg font-semibold leading-snug tracking-tight sm:text-xl">
              <span className="sr-only">{fact.word}: </span>
              {fact.text}
            </p>
          </li>
        ))}
      </ul>
    </Poster>
  );
}
