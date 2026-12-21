import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
if (typeof window !== 'undefined') window.ScrollTrigger = ScrollTrigger;

export { gsap, ScrollTrigger, ScrollToPlugin };

export const prefersReduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const isFinePointer = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover:hover) and (pointer:fine)').matches;

/** Lenis smooth scroll wired to ScrollTrigger. Returns cleanup. */
export function initSmoothScroll() {
  if (prefersReduced()) return () => {};
  ScrollTrigger.config({ ignoreMobileResize: true });
  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  if (typeof window !== 'undefined') window.__lenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  const raf = (time) => lenis.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  // keep pin measurements honest as images/fonts settle
  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener('load', refresh);
  const t1 = setTimeout(refresh, 1200);
  const t2 = setTimeout(refresh, 3000);
  const onImg = (e) => { if (e.target.tagName === 'IMG') refresh(); };
  document.addEventListener('load', onImg, true);
  return () => {
    gsap.ticker.remove(raf);
    lenis.destroy();
    if (typeof window !== 'undefined' && window.__lenis === lenis) delete window.__lenis;
    window.removeEventListener('load', refresh);
    clearTimeout(t1);
    clearTimeout(t2);
    document.removeEventListener('load', onImg, true);
  };
}

export function scrollToTarget(sel) {
  const el = typeof sel === 'string' ? document.querySelector(sel) : sel;
  if (!el) return;
  if (prefersReduced()) {
    el.scrollIntoView();
    return;
  }
  // Lenis owns scrolling — go through it so tweens never fight the smoother
  if (window.__lenis) {
    window.__lenis.scrollTo(el, { offset: sel === '#top' ? 0 : -72, duration: 1.4 });
    return;
  }
  gsap.to(window, {
    duration: 1.1,
    ease: 'power3.inOut',
    scrollTo: { y: el, offsetY: sel === '#top' ? 0 : -72 },
  });
}
