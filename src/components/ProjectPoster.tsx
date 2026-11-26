'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import type { Project } from '@/lib/content';
import { anton, label } from '@/lib/poster';

/** Posters stack only where a full poster fits on screen; keep in sync with the sticky classes below. */
const STACK_QUERY = '(min-width: 1024px) and (min-height: 700px)';

/** True on screens big enough for the posters to stack. */
function useStacking() {
  const [stacking, setStacking] = useState(false);
  useEffect(() => {
    const query = window.matchMedia(STACK_QUERY);
    const sync = () => setStacking(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);
  return stacking;
}

/**
 * One project as a poster in the series. On wide screens the posters are sticky, so each one
 * slides over the last while the one underneath sinks back, like flipping through a stack of prints.
 */
export default function ProjectPoster({
  project,
  index,
  total,
  priority,
}: {
  project: Project;
  index: number;
  total: number;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const stacking = useStacking();
  const isLast = index === total - 1;
  const sink = stacking && !reduce && !isLast;

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], sink ? [1, 0.9] : [1, 1]);
  const shade = useTransform(scrollYProgress, [0, 1], sink ? [0, 0.6] : [0, 0]);

  const ink = project.stage === 'dark';
  const host = new URL(project.link).hostname.replace(/^www\./, '');
  const number = String(index + 1).padStart(2, '0');
  const corner = `${label} pointer-events-none absolute z-10 text-[0.62rem] sm:text-[0.7rem]`;

  return (
    <div ref={ref} className="bg-black p-2 sm:p-4 [@media(min-width:1024px)_and_(min-height:700px)]:sticky [@media(min-width:1024px)_and_(min-height:700px)]:top-13 [@media(min-width:1024px)_and_(min-height:700px)]:h-[calc(100svh-3.25rem)]">
      <motion.article
        style={{ scale }}
        className={`relative h-full overflow-hidden rounded-[20px] border-2 sm:rounded-[30px] ${
          ink ? 'border-[#ececec]/40 bg-black text-[#ececec]' : 'border-black bg-[#ececec] text-black'
        }`}
      >
        <div className={`${corner} left-4 top-3.5 sm:left-6 sm:top-5`}>Project<br />{number} / {String(total).padStart(2, '0')}</div>
        <div className={`${corner} right-4 top-3.5 text-right sm:right-6 sm:top-5`}>{project.category}</div>
        <div className={`${corner} bottom-3.5 left-4 sm:bottom-5 sm:left-6`}>Built with<br />{project.tech.slice(0, 3).join(', ')}</div>
        <div className={`${corner} bottom-3.5 right-4 text-right sm:bottom-5 sm:right-6`}>Live at<br />{host}</div>

        <div className="grid h-full items-center gap-10 px-5 py-20 sm:px-10 lg:grid-cols-12 lg:gap-12 lg:px-14 lg:py-16">
          <div className="min-w-0 lg:col-span-5">
            <h3 style={anton} className="text-[clamp(3rem,6vw,6rem)] uppercase leading-[0.86] break-words">{project.title}</h3>
            <p className="mt-5 text-[clamp(1.25rem,1.8vw,1.6rem)] font-semibold leading-tight tracking-tight">{project.tagline}</p>
            <p className={`mt-4 max-w-[46ch] leading-relaxed ${ink ? 'text-[#ececec]/70' : 'text-black/70'}`}>{project.description}</p>
            {project.contribution && (
              <div className={`mt-5 rounded-[14px] border-2 p-4 ${ink ? 'border-[#ececec]/40' : 'border-black'}`}>
                <p className={`${label} text-[0.62rem]`}>My part</p>
                <p className="mt-1.5 text-sm leading-relaxed">{project.contribution}</p>
              </div>
            )}
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`${label} inline-flex h-12 items-center rounded-full px-6 text-[0.72rem] transition-transform hover:-translate-y-0.5 ${
                  ink ? 'bg-[#ececec] text-black' : 'bg-black text-[#ececec]'
                }`}
              >
                Visit {project.title}
              </a>
              <a
                href="#contact"
                className={`${label} inline-flex h-12 items-center rounded-full border-2 px-6 text-[0.72rem] transition-colors ${
                  ink ? 'border-[#ececec] hover:bg-[#ececec] hover:text-black' : 'border-black hover:bg-black hover:text-[#ececec]'
                }`}
              >
                Ask me about it
              </a>
            </div>
          </div>

          <figure className="min-w-0 lg:col-span-7">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} website`}
              className="group relative block p-3 sm:p-4"
            >
              {/* Printer's crop marks frame the screenshot like a plate on a poster. */}
              {(['left-0 top-0 border-l-2 border-t-2', 'right-0 top-0 border-r-2 border-t-2', 'bottom-0 left-0 border-b-2 border-l-2', 'bottom-0 right-0 border-b-2 border-r-2'] as const).map((pos) => (
                <span key={pos} aria-hidden="true" className={`absolute h-4 w-4 ${pos} ${ink ? 'border-[#ececec]' : 'border-black'}`} />
              ))}
              <Image
                src={project.image}
                alt={`${project.title} homepage`}
                width={project.imageWidth}
                height={project.imageHeight}
                priority={priority}
                sizes="(max-width: 1023px) 92vw, 58vw"
                className="h-auto w-full rounded-[6px] transition-transform duration-500 group-hover:-translate-y-1"
              />
            </a>
            <figcaption className={`${label} mt-3 flex justify-between gap-4 px-3 text-[0.6rem] sm:px-4 ${ink ? 'text-[#ececec]/60' : 'text-black/60'}`}>
              <span>Fig. {number}</span>
              <span className="truncate">{host}</span>
            </figcaption>
          </figure>
        </div>

        {/* Darkens the poster as the next one slides over it. */}
        <motion.div aria-hidden="true" style={{ opacity: shade }} className="pointer-events-none absolute inset-0 z-20 bg-black" />
      </motion.article>
    </div>
  );
}
