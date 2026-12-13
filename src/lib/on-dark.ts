'use client';
import { useEffect, type RefObject } from 'react';

// Every dark section currently under the signature. The attribute stays on while any of them is, so handing over
// from one dark section to the next never flickers the signature back to blue.
const under = new Set<Element>();

/**
 * Marks a dark section: while it sits under the nav, `html[data-on-dark]` is set and the Klein-blue signature
 * turns white (see globals.css), since blue would vanish against it. Pass `enabled` false while the section is
 * not dark yet (one that fades to dark as you scroll, say).
 */
export function useOnDark(ref: RefObject<Element | null>, enabled = true) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    const root = document.documentElement;
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) under.add(el);
        else under.delete(el);
        root.toggleAttribute('data-on-dark', under.size > 0);
      },
      // A thin band where the signature sits.
      { rootMargin: '-40px 0px -92% 0px' },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      under.delete(el);
      root.toggleAttribute('data-on-dark', under.size > 0);
    };
  }, [ref, enabled]);
}
