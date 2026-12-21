import { useLayoutEffect, useRef } from 'react';
import { gsap, isFinePointer, prefersReduced } from '../lib/gsapSetup.js';

/**
 * Magnetic buttons + a soft trailing halo (desktop fine-pointer only).
 * No cursor:none — the native cursor stays visible; the halo is an
 * accent trail. Spotlight mode: cards get a cursor-following radial
 * highlight via --mx/--my custom properties.
 */
export default function Cursor({ ready }) {
  const haloRef = useRef(null);

  useLayoutEffect(() => {
    if (!ready || prefersReduced() || !isFinePointer()) return undefined;

    // magnetic buttons
    const els = [...document.querySelectorAll('.btn,.btn-card,.rx-play,.chip,.to-top,.menu-btn')];
    const cleanups = els.map((el) => {
      const m = (e) => {
        const r = el.getBoundingClientRect();
        gsap.to(el, {
          x: (e.clientX - r.left - r.width / 2) * 0.28,
          y: (e.clientY - r.top - r.height / 2) * 0.28,
          duration: 0.4, ease: 'power3.out', overwrite: 'auto',
        });
      };
      const l = () => gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1,0.4)', overwrite: 'auto' });
      el.addEventListener('mousemove', m);
      el.addEventListener('mouseleave', l);
      return () => { el.removeEventListener('mousemove', m); el.removeEventListener('mouseleave', l); };
    });

    // spotlight hover on cards
    const spot = [...document.querySelectorAll('.mess-stat,.step,.wall-card,.card,.wk-row,.flow-item')];
    const spotClean = spot.map((el) => {
      const m = (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      };
      el.addEventListener('mousemove', m);
      return () => el.removeEventListener('mousemove', m);
    });

    // halo trail
    const halo = haloRef.current;
    const xTo = halo ? gsap.quickTo(halo, 'x', { duration: 0.45, ease: 'power3' }) : null;
    const yTo = halo ? gsap.quickTo(halo, 'y', { duration: 0.45, ease: 'power3' }) : null;
    const move = (e) => {
      xTo?.(e.clientX);
      yTo?.(e.clientY);
      if (halo && !halo.dataset.on) {
        halo.dataset.on = '1';
        gsap.to(halo, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'power2.out' });
      }
    };
    if (halo) window.addEventListener('mousemove', move, { passive: true });

    return () => {
      cleanups.forEach((c) => c());
      spotClean.forEach((c) => c());
      if (halo) window.removeEventListener('mousemove', move);
    };
  }, [ready]);

  return <div ref={haloRef} className="cursor-halo" aria-hidden="true" />;
}
