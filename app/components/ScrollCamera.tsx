'use client';

import { useEffect } from 'react';

/* Drives the homepage hero's scroll-camera: it writes one CSS custom
   property (--cam, 0 → 1 over the first ~85% of the hero's height) onto the
   [data-cam] stage, and the transforms in globals.css read it — the terminal
   pushes in, the giant type lifts away, the foreground bokeh drifts faster
   than the subject.

   The value goes straight to the style attribute (same trick as
   SiteHeader's progress bar) so scrolling never waits on a React render.
   Under prefers-reduced-motion nothing is written, --cam keeps its CSS
   fallback of 0, and the hero stays perfectly still. */
export default function ScrollCamera() {
  useEffect(() => {
    const stage = document.querySelector<HTMLElement>('[data-cam]');
    if (!stage) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let ticking = false;
    const read = () => {
      ticking = false;
      const h = stage.offsetHeight || 1;
      const p = Math.min(1, Math.max(0, window.scrollY / (h * 0.85)));
      stage.style.setProperty('--cam', p.toFixed(4));
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(read);
    };

    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return null;
}
