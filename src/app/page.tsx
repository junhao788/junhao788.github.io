import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import Navigation from '@/components/Navigation';
import TunnelHero from '@/components/TunnelHero';
import Hero from '@/components/Hero';
import Highlights from '@/components/Highlights';
import ProjectPoster from '@/components/ProjectPoster';
import Poster from '@/components/Poster';
import FloorTitle from '@/components/FloorTitle';
import CvShowcase from '@/components/CvShowcase';
import ContactTunnel from '@/components/ContactTunnel';
import ContactForm from '@/components/ContactForm';
import { CV_URL, EMAIL, journey, projects, socials } from '@/lib/content';
import { anton, label, pillDark, pillLine, posterHeadline } from '@/lib/poster';

const skills = [
  { group: 'Languages', items: 'HTML, CSS, JavaScript, TypeScript, Python' },
  { group: 'Frontend', items: 'React, Next.js, Tailwind CSS' },
  { group: 'Data', items: 'MongoDB, MySQL' },
  { group: 'Web3', items: 'Solidity, x402, USDC payments' },
];

export default function Home() {
  return (
    <>
      <Navigation cvUrl={CV_URL} />
      <main id="top">
        <TunnelHero />
        <Hero />
        <Highlights />

        {/* Work */}
        <section id="work" aria-labelledby="work-title" className="bg-black">
          <div className="px-5 pb-10 pt-20 text-[#ececec] sm:px-10 sm:pt-28 lg:px-16">
            <div className={`${label} flex justify-between text-[0.65rem] text-[#ececec]/60`}>
              <span>Selected work</span>
              <span>0{projects.length} projects</span>
            </div>
            <h2 id="work-title" style={anton} className={`${posterHeadline} mt-6 text-[clamp(3.4rem,11vw,10rem)]`}>
              Work that’s live
            </h2>
            <p className="mt-6 max-w-md text-lg text-[#ececec]/70">Four products I’ve built or helped build. Every one of them is online.</p>
          </div>
          {projects.map((project, i) => (
            <ProjectPoster key={project.title} project={project} index={i} total={projects.length} priority={i === 0} />
          ))}
        </section>

        {/* About */}
        <Poster
          id="about"
          labelledBy="about-title"
          corners={{
            tl: <>About<br />03 / 06</>,
            tr: <>Lim Jun Hao<br />Developer</>,
            bl: <>Web3 since<br />2022</>,
            br: <>Kuala Lumpur<br />Malaysia</>,
          }}
        >
          <div className="px-5 pb-20 pt-24 sm:px-10 lg:px-16">
            <FloorTitle id="about-title">About me</FloorTitle>

            <div className="mt-16 grid gap-12 lg:grid-cols-12">
              <div className="relative aspect-square overflow-hidden rounded-[22px] border-2 border-black bg-white lg:col-span-5">
                <Image
                  src="/junhao-chibi-laptop-transparent.png"
                  alt="Jun Hao Lim holding a laptop"
                  fill
                  sizes="(max-width: 1023px) 90vw, 460px"
                  className="object-contain object-bottom"
                />
              </div>
              <div className="lg:col-span-7">
                <p className="text-[clamp(1.5rem,2.6vw,2.1rem)] font-semibold leading-[1.2] tracking-tight">
                  I started with smart contracts. Now I build the parts people actually touch: checkouts, dashboards and
                  the sites that explain a product.
                </p>
                <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-black/70">
                  I work mostly in React, Next.js and TypeScript, and I’m comfortable taking a feature from the database
                  to the page. I care about interfaces that are clear on a phone and fast on a slow connection.
                </p>
                <dl className="mt-10 border-t-2 border-black">
                  {skills.map((s) => (
                    <div key={s.group} className="grid gap-1 border-b-2 border-black py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                      <dt className={`${label} pt-1 text-[0.7rem]`}>{s.group}</dt>
                      <dd className="text-lg font-semibold">{s.items}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </Poster>

        {/* Experience */}
        <section id="experience" aria-labelledby="experience-title" className="bg-black px-5 py-24 text-[#ececec] sm:px-10 sm:py-32 lg:px-16">
          <div className={`${label} flex justify-between text-[0.65rem] text-[#ececec]/60`}>
            <span>Experience and education</span>
            <span>04 / 06</span>
          </div>
          <h2 id="experience-title" style={anton} className={`${posterHeadline} mt-6 text-[clamp(3.4rem,11vw,10rem)]`}>
            The journey
          </h2>
          <ol className="mt-14 border-t-2 border-[#ececec]">
            {journey.map((item) => (
              <li
                key={`${item.role}-${item.when}`}
                className="group grid gap-3 border-b-2 border-[#ececec] px-1 py-8 transition-colors hover:bg-[#ececec] hover:text-black md:grid-cols-[minmax(0,16rem)_1fr] md:gap-10 md:px-4"
              >
                <p style={anton} className="text-[clamp(2.6rem,5vw,4.5rem)] leading-[0.9] tabular-nums">{item.when}</p>
                <div>
                  <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">{item.role}</h3>
                  <p className={`${label} mt-2 text-[0.7rem]`}>{item.org}</p>
                  {item.meta && <p className="mt-2 text-[#ececec]/60 group-hover:text-black/60">{item.meta}</p>}
                  {item.body && <p className="mt-4 max-w-[60ch] text-lg leading-relaxed">{item.body}</p>}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* CV */}
        <Poster
          id="cv"
          labelledBy="cv-title"
          corners={{
            tl: <>Curriculum vitae<br />05 / 06</>,
            tr: <>One page<br />PDF</>,
            bl: <>Lim Jun Hao<br />Developer</>,
            br: <>Updated<br />Nov 2026</>,
          }}
        >
          <div className="grid items-center gap-14 px-5 py-24 sm:px-10 lg:grid-cols-2 lg:px-16">
            <div>
              <h2 id="cv-title" style={anton} className={`${posterHeadline} text-[clamp(3.4rem,9vw,8.5rem)]`}>
                One page. Everything.
              </h2>
              <p className="mt-6 max-w-sm text-lg leading-relaxed text-black/70">My experience, projects and skills in a single PDF.</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href={CV_URL} download="Lim-Jun-Hao-Resume.pdf" className={pillDark}>Download CV</a>
                <a href={CV_URL} target="_blank" rel="noopener noreferrer" className={pillLine}>Open in a new tab</a>
              </div>
            </div>
            <CvShowcase />
          </div>
        </Poster>

        {/* Contact */}
        <Poster
          id="contact"
          labelledBy="contact-title"
          corners={{
            tl: <>Lim Jun Hao<br />Software developer</>,
            tr: <>Kuala Lumpur<br />UTC+8</>,
          }}
        >
          <ContactTunnel email={EMAIL} />
          <div className="grid gap-12 border-t-2 border-black px-5 py-16 sm:px-10 lg:grid-cols-12 lg:px-16">
            <div className="lg:col-span-5">
              <p className="text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-[1.2] tracking-tight">
                Hiring for a frontend or full-stack role? Send a message and I’ll get back to you.
              </p>
              <dl className="mt-10 space-y-5">
                <div>
                  <dt className={`${label} text-[0.65rem] text-black/60`}>Email</dt>
                  <dd className="mt-1">
                    <a href={`mailto:${EMAIL}`} className="break-all text-lg font-semibold underline decoration-2 underline-offset-4">
                      {EMAIL}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className={`${label} text-[0.65rem] text-black/60`}>Elsewhere</dt>
                  <dd className="mt-1 flex gap-6">
                    {socials.map((s) => (
                      <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-lg font-semibold hover:underline">
                        {s.name}
                        <ArrowUpRight size={18} aria-hidden="true" />
                      </a>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </Poster>
      </main>

      <footer className="bg-black text-[#ececec]">
        <div className={`${label} flex flex-wrap items-center justify-between gap-3 px-5 py-8 text-[0.65rem] sm:px-10`}>
          <p>© 2026 Lim Jun Hao</p>
          <a href="#top" className="hover:underline">Back to top</a>
        </div>
      </footer>
    </>
  );
}
