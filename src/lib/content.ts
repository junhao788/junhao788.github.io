export const EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'howwerd0898@gmail.com';
export const CV_URL = '/lim-jun-hao-resume.pdf?v=20261103';

export const socials = [
  { name: 'GitHub', href: 'https://github.com/junhao788' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/limjunhao77' },
];

export type Project = {
  title: string;
  category: string;
  tagline: string;
  description: string;
  contribution?: string;
  tech: string[];
  image: string;
  /** Phone-size captures of the live site, top to bottom, shown as cards in the work reel. */
  shots: string[];
  /** Natural pixel size of the screenshot, so it is shown whole rather than cropped. */
  imageWidth: number;
  imageHeight: number;
  link: string;
  /** Featured projects get a sticker on their card in the work gallery. */
  featured?: boolean;
};

const shotsOf = (slug: string, count: number) => Array.from({ length: count }, (_, i) => `/work/${slug}/${String(i + 1).padStart(2, '0')}.webp`);

export const projects: Project[] = [
  {
    title: 'Higgspay',
    featured: true,
    category: 'Web3 payment gateway',
    tagline: 'Payments for people and AI agents.',
    description:
      'A dual-engine Web3 payment experience for multi-chain customer payments and autonomous AI agent payments, with non-custodial USDC settlement.',
    contribution: 'I built the website experience and worked on the x402 payment flows during my internship at Bitechain Technology.',
    tech: ['React', 'Vite', 'x402', 'Vercel'],
    image: '/higgspay.png',
    shots: shotsOf('higgspay', 7),
    imageWidth: 1708,
    imageHeight: 820,
    link: 'https://x402.higgspay.com/',
  },
  {
    title: 'WarrenText',
    featured: true,
    category: 'Digital warranty system',
    tagline: 'Warranties, issued in seconds.',
    description:
      'Warranty management for retail shops: issue a warranty in seconds, track claims, and keep customers informed.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Render'],
    image: '/warrentext.png',
    shots: shotsOf('warrentext', 7),
    imageWidth: 1899,
    imageHeight: 823,
    link: 'https://www.warrentext.com/',
  },
  {
    title: 'PAYtience',
    featured: true,
    category: 'Crypto yield app',
    tagline: 'Get paid while you wait.',
    description:
      'Set a price to buy crypto low or sell it high and earn an upfront yield while you wait. Each order settles once at its deadline: filled at your price, or your money back.',
    tech: ['Next.js', 'React', 'Tailwind CSS'],
    image: '/paytience.png',
    shots: shotsOf('paytience', 7),
    imageWidth: 1900,
    imageHeight: 825,
    link: 'https://paytience.app/',
  },
  {
    title: 'Nullform',
    category: 'AI inference platform',
    tagline: 'Your model. Our metal.',
    description:
      'A landing page for an AI inference cloud: scroll to take a GPU card apart layer by layer, then compare models, regions and per-token pricing.',
    tech: ['Next.js', 'React', 'Vercel'],
    image: '/work/nullform/wide.webp',
    shots: shotsOf('nullform', 7),
    imageWidth: 1900,
    imageHeight: 825,
    link: 'https://nullform-delta.vercel.app/',
  },
  {
    title: 'Fizzé',
    category: 'Sparkling soda brand',
    tagline: 'Real fruit. Loud bubbles.',
    description:
      'A playful product site for a zero-sugar fruit soda, with each flavour taking over the page as you scroll, and a 12-pack order at the end.',
    tech: ['Next.js', 'React', 'Vercel'],
    image: '/work/fizze/wide.webp',
    shots: shotsOf('fizze', 7),
    imageWidth: 1900,
    imageHeight: 825,
    link: 'https://fizze-ashy.vercel.app/',
  },
  {
    title: 'Tamarind House',
    category: 'Hotel & restaurant',
    tagline: 'Stay, dine and celebrate.',
    description:
      'A website for a family-run hotel in Jaipur that brings its rooms, restaurant and banquet hall together, with room comparison, a menu and enquiries over WhatsApp.',
    tech: ['Next.js', 'React', 'Vercel'],
    image: '/work/tamarind-house/wide.webp',
    shots: shotsOf('tamarind-house', 7),
    imageWidth: 1900,
    imageHeight: 825,
    link: 'https://tamarind-house.vercel.app/',
  },
  {
    title: 'AI Nova',
    category: 'AI trading landing page',
    tagline: 'Intelligence that trades.',
    description:
      'A landing page for an autonomous AI trading platform, with live crypto prices, a human-versus-AI trade comparison and the ANVX token breakdown.',
    tech: ['Next.js', 'React', 'Three.js', 'Vercel'],
    image: '/work/ai-nova-landing/wide.webp',
    shots: shotsOf('ai-nova-landing', 7),
    imageWidth: 1900,
    imageHeight: 825,
    link: 'https://ai-nova-landing.vercel.app/',
  },
  {
    title: 'AI Nova Web',
    category: 'AI trading web experience',
    tagline: 'Autonomous intelligence.',
    description:
      'A scroll-driven site for the same AI trading platform: live markets, then each step of the engine, from reading the market to protecting capital, told one screen at a time.',
    tech: ['Vite', 'Vercel'],
    image: '/work/ai-nova-web/wide.webp',
    shots: shotsOf('ai-nova-web', 7),
    imageWidth: 1900,
    imageHeight: 825,
    link: 'https://ai-nova-web.vercel.app/',
  },
];

/**
 * Where I've been, newest first. `track`, `from` and `to` place each stop on the experience timeline; the dates are
 * decimal years and only approximate (the labels in `when` are what's shown as text).
 */
export type JourneyStop = { when: string; role: string; org: string; meta?: string; body?: string; track: 'work' | 'study'; from: number; to: number };

export const journey: JourneyStop[] = [
  {
    when: '2026',
    role: 'Degree Intern',
    org: 'Bitechain Technology',
    meta: '12 weeks, supervised by Sky Yap',
    body: 'Developed web experiences and worked on x402 payment flows.',
    track: 'work',
    from: 2026.35,
    to: 2026.6,
  },
  {
    when: '2024–26',
    role: 'Bachelor of Computer Science',
    org: 'Swinburne University of Technology',
    meta: 'Major in Software Development, CGPA 2.5',
    track: 'study',
    from: 2024.1,
    to: 2026.9,
  },
  {
    when: '2022',
    role: 'Part-time Developer',
    org: 'Bitechain Technology',
    meta: 'March to October',
    body: 'Stayed on after my internship to build and deploy foundational smart contracts for the company’s Web3 work.',
    track: 'work',
    from: 2022.17,
    to: 2022.83,
  },
  {
    when: '2022',
    role: 'Diploma Intern',
    org: 'Bitechain Technology',
    meta: '8 weeks, supervised by Sky Yap',
    body: 'Built the corporate website in WordPress and learned Solidity and smart contract fundamentals.',
    track: 'work',
    from: 2022.0,
    to: 2022.16,
  },
  {
    when: '2021–23',
    role: 'Diploma in Computer Science',
    org: 'INTI International College Subang',
    meta: 'CGPA 2.7',
    track: 'study',
    from: 2021.3,
    to: 2023.6,
  },
];

/** Short facts shown as figures in the About section. */
export const facts = [
  { figure: 'x402', text: 'Payment flows for people and AI agents, built for Higgspay at Bitechain.' },
  { figure: String(projects.length).padStart(2, '0'), text: 'Products I’ve built or helped build, all live on the web.' },
  { figure: '2022', text: 'The year I started writing smart contracts in Solidity.' },
  { figure: 'KL', text: 'Based in Kuala Lumpur, UTC+8.' },
];

export const skills = [
  { group: 'Languages', items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'Python'] },
  { group: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS'] },
  { group: 'Data', items: ['MongoDB', 'MySQL'] },
  { group: 'Web3', items: ['Solidity', 'x402', 'USDC payments'] },
];

/** An entry in the project index: every project, including ones whose screens and write-up are still to come. */
export type IndexEntry = {
  title: string;
  category: string;
  /** One line about the project. */
  tagline: string;
  /** A short explanation of what it is. */
  description: string;
  /** What I did on it, when it was a team project. */
  contribution?: string;
  /** Wide screenshot of the site, and its width over its height. */
  image: string;
  imageAspect: number;
  /** Phone-size capture shown beside it. */
  shot: string;
  /** Every phone capture, for the reel. */
  shots: string[];
  tech: string[];
  link?: string;
  /** Optional logo (transparent PNG/SVG) for the cover; the name is set as a wordmark until there is one. */
  logo?: string;
  /** Optional screen recording (muted MP4/WebM) for the player; a reel of the screens plays until there is one. */
  video?: string;
  /** True until the real screens and details are in. */
  placeholder?: boolean;
};

export const projectIndex: IndexEntry[] = [
  ...projects.map((p) => ({ title: p.title, category: p.category, tagline: p.tagline, description: p.description, contribution: p.contribution, image: p.image, imageAspect: p.imageWidth / p.imageHeight, shot: p.shots[0] ?? p.image, shots: p.shots, tech: p.tech, link: p.link })),
];
