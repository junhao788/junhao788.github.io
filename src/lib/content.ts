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
  /** Natural pixel size of the screenshot, so it is shown whole rather than cropped. */
  imageWidth: number;
  imageHeight: number;
  link: string;
  /** Paper or ink poster; the four alternate so they read as one series. */
  stage: 'dark' | 'light';
};

export const projects: Project[] = [
  {
    title: 'Higgspay',
    category: 'Web3 payment gateway',
    tagline: 'Payments for people and AI agents.',
    description:
      'A dual-engine Web3 payment experience for multi-chain customer payments and autonomous AI agent payments, with non-custodial USDC settlement.',
    contribution: 'I built the website experience and worked on the x402 payment flows during my internship at Bitechain Technology.',
    tech: ['React', 'Vite', 'x402', 'Vercel'],
    image: '/higgspay.png',
    imageWidth: 1708,
    imageHeight: 820,
    link: 'https://higgs-website-orpin.vercel.app/',
    stage: 'light',
  },
  {
    title: 'WarrenText',
    category: 'Digital warranty system',
    tagline: 'Warranties, issued in seconds.',
    description:
      'Warranty management for retail shops: issue a warranty in seconds, track claims, and keep customers informed.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Render'],
    image: '/warrentext.png',
    imageWidth: 1899,
    imageHeight: 823,
    link: 'https://www.warrentext.com/',
    stage: 'dark',
  },
  {
    title: 'CardLink',
    category: 'Digital business card',
    tagline: 'A first impression that fits in a link.',
    description:
      'A shareable digital business card with quick-action buttons for calling, messaging and saving a contact, plus Stripe-powered plans.',
    tech: ['Vite', 'JavaScript', 'Tailwind CSS', 'MongoDB', 'Stripe'],
    image: '/cardlink.png',
    imageWidth: 1893,
    imageHeight: 816,
    link: 'https://www.cardlink.asia/',
    stage: 'light',
  },
  {
    title: 'Filpal Directory System',
    category: 'Final year project',
    tagline: 'A community, all in one directory.',
    description:
      'A directory system for the Filipino community with a real-time database and a simple interface for sharing information.',
    tech: ['PHP', 'MySQL', 'JavaScript'],
    image: '/filpal.png',
    imageWidth: 1903,
    imageHeight: 825,
    link: 'https://filpal.gamer.gd/index.php',
    stage: 'dark',
  },
];

export const journey = [
  {
    when: '2026',
    role: 'Degree Intern',
    org: 'Bitechain Technology',
    meta: '12 weeks, supervised by Sky Yap',
    body: 'Developed web experiences and worked on x402 payment flows.',
  },
  {
    when: '2024–26',
    role: 'Bachelor of Computer Science',
    org: 'Swinburne University of Technology',
    meta: 'Major in Software Development, CGPA 1.9',
  },
  {
    when: '2022',
    role: 'Part-time Developer',
    org: 'Bitechain Technology',
    meta: 'March to October',
    body: 'Stayed on after my internship to build and deploy foundational smart contracts for the company’s Web3 work.',
  },
  {
    when: '2022',
    role: 'Diploma Intern',
    org: 'Bitechain Technology',
    meta: '8 weeks, supervised by Sky Yap',
    body: 'Built the corporate website in WordPress and learned Solidity and smart contract fundamentals.',
  },
  {
    when: '2021–23',
    role: 'Diploma in Computer Science',
    org: 'INTI International College Subang',
    meta: 'CGPA 2.7',
  },
];
