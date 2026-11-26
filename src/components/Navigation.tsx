import { label } from '@/lib/poster';

const links = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'CV', href: '#cv' },
  { label: 'Contact', href: '#contact' },
];

export default function Navigation({ cvUrl }: { cvUrl: string }) {
  return (
    <header className="sticky top-0 z-50 bg-black">
      <div className="flex h-13 items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className={`${label} text-[0.72rem] text-[#ececec]`}>
          Lim Jun Hao
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className={`${label} text-[0.65rem] text-[#ececec]/60 transition-colors hover:text-[#ececec]`}>
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href={cvUrl}
          download="Lim-Jun-Hao-Resume.pdf"
          className={`${label} inline-flex h-8 items-center rounded-full bg-[#ececec] px-4 text-[0.62rem] text-black transition-colors hover:bg-white`}
        >
          Download CV
        </a>
      </div>
    </header>
  );
}
