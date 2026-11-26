// Shared look for the poster series that starts with the tunnel hero.

/** Extra-wide uppercase lettering for small poster labels. */
export const label =
  "[font-family:var(--font-archivo)] [font-stretch:125%] [font-variation-settings:'wdth'_125] font-extrabold uppercase leading-[1.15] tracking-[0.02em]";

/** Tall, heavy display face used for walls and headlines. */
export const anton = { fontFamily: 'var(--font-anton), Impact, sans-serif' };

/** Big poster headline: Anton, uppercase, tight. Pair with `style={anton}`. */
export const posterHeadline = 'uppercase leading-[0.88] tracking-[-0.01em]';

export const ease = [0.16, 1, 0.3, 1] as const;

/** Black pill button with wide lettering. */
export const pillDark = `${label} inline-flex h-12 items-center gap-2 rounded-full bg-black px-6 text-[0.72rem] text-[#ececec] transition-transform hover:-translate-y-0.5`;

/** Outlined pill button for use on paper. */
export const pillLine = `${label} inline-flex h-12 items-center gap-2 rounded-full border-2 border-black px-6 text-[0.72rem] text-black transition-colors hover:bg-black hover:text-[#ececec]`;
