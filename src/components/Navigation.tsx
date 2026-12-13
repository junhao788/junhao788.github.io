const links = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'CV', href: '#cv' },
  { label: 'Contact', href: '#contact' },
];

/** My signature in Klein blue, written in on load, and mono links on the right. */
export default function Navigation() {
  return (
    // Two fixed pieces rather than one bar: the links invert over dark scenes, the signature keeps its colour (white over the dark work section).
    <header>
      <a href="#top" aria-label="Jun Hao Lim, back to the start" className="fixed left-6 top-4 z-[200] block text-klein transition-colors duration-300 sm:left-10 lg:left-12">
        <span className="sign-in block font-signature text-[2.6rem] leading-none sm:text-[3rem]">Jun Hao Lim</span>
        <svg aria-hidden="true" viewBox="0 0 160 12" style={{ animationDelay: "1.4s" }} className="sign-in -mt-2 ml-6 block h-2.5 w-36">
          <path d="M2 9 C 40 2, 90 2, 158 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </a>
      <nav aria-label="Primary" className="fixed right-6 top-8 z-[200] flex items-center sm:right-10 lg:right-12 gap-5 font-mono text-xs uppercase tracking-[0.14em] text-white mix-blend-difference sm:gap-7">
        {links.map((link) => (
          <a key={link.href} href={link.href} className={`opacity-75 transition-opacity hover:opacity-100 ${link.label === 'Contact' ? '' : 'hidden md:inline'}`}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
