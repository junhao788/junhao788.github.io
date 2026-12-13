import type Lenis from 'lenis';

// The page's Lenis instance, when smooth scrolling is on. Kept here so overlays can pause the page behind them.
let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

/** Stops the page behind an overlay from scrolling. */
export function lockScroll() {
  lenis?.stop();
}

export function unlockScroll() {
  lenis?.start();
}

/** Glides the page to a scroll position, through Lenis when it is running. */
export function scrollToY(y: number) {
  if (lenis) lenis.scrollTo(y, { duration: 1.2 });
  else window.scrollTo({ top: y, behavior: 'smooth' });
}
