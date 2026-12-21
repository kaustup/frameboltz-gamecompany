import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap, scrollToTarget } from '../lib/gsapSetup.js';

const PILL = [
  { id: 'work', label: 'WORK', target: '#work' },
  { id: 'services', label: 'SERVICES', target: '#services' },
  { id: 'about', label: 'ABOUT', target: '#about' },
  { id: 'contact', label: 'CONTACT', target: '#contact' },
];

const DOTS = [
  { id: 'top', label: 'Hero' },
  { id: 'origin', label: 'Origin story' },
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

// every banded section, in page order — active chapter is derived from these
const SECTIONS = ['top', 'origin', 'work', 'wall', 'services', 'about', 'process', 'voices', 'index', 'contact'];
const DOT_FOR = { top: 'top', origin: 'origin', work: 'work', wall: 'work', services: 'services', about: 'services', process: 'services', voices: 'services', index: 'services', contact: 'contact' };
const PILL_FOR = { top: null, origin: null, work: 'work', wall: 'work', services: 'services', about: 'about', process: 'about', voices: 'about', index: 'about', contact: 'contact' };

const MENU = [
  { label: 'Work', target: '#work', hint: 'Selected projects' },
  { label: 'Origin', target: '#origin', hint: 'How we think' },
  { label: 'Wall of Play', target: '#wall', hint: '10 shipped worlds' },
  { label: 'Services', target: '#services', hint: 'Web, brand, marketing' },
  { label: 'About', target: '#about', hint: 'The crew and the numbers' },
  { label: 'Process', target: '#process', hint: 'Pitch to patch day' },
  { label: 'Voices', target: '#voices', hint: 'Studios talk' },
  { label: 'Contact', target: '#contact', hint: 'Start a project' },
];

export default function Nav({ ready }) {
  const bar = useRef(null);
  const nav = useRef(null);
  const pillRef = useRef(null);
  const indRef = useRef(null);
  const [active, setActive] = useState('top');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let raf = 0;
    let lastY = window.scrollY;
    let settleTimer = null;
    const measure = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 48);
      // hide on scroll-down past the hero, re-show on scroll-up.
      // A settle timer guarantees the bar never parks half-hidden.
      setHidden((prev) => {
        if (menuOpen) return false;
        if (y > window.innerHeight * 0.9 && y > lastY + 6) return true;
        if (y < lastY - 4 || y < window.innerHeight * 0.5) return false;
        return prev;
      });
      lastY = y;
      if (settleTimer) clearTimeout(settleTimer);
      settleTimer = setTimeout(() => setHidden(false), 1400);
      // Active chapter from live rects, not ScrollTrigger starts: triggers
      // created before the Wall pin-spacer lands measure ~a pin-height
      // early for everything below it, which stranded the dots/pill.
      const center = window.innerHeight / 2;
      let current = 'top';
      SECTIONS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= center) current = id;
      });
      setActive((prev) => (prev === current ? prev : current));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(measure); };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
      if (settleTimer) clearTimeout(settleTimer);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useLayoutEffect(() => {
    if (!ready) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(bar.current, { scaleX: 0 }, {
        scaleX: 1, ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
      });
      gsap.from(nav.current, { y: -30, autoAlpha: 0, duration: 0.8, ease: 'power3.out', delay: 0.2 });
    });
    return () => ctx.revert();
  }, [ready]);

  // sliding active indicator — GSAP tween, no React state in the hot path
  useLayoutEffect(() => {
    const pill = pillRef.current;
    const ind = indRef.current;
    if (!pill || !ind) return undefined;
    const id = PILL_FOR[active];
    const link = id ? pill.querySelector(`a[data-id="${id}"]`) : null;
    if (!link) {
      gsap.to(ind, { autoAlpha: 0, scale: 0.8, duration: 0.25, ease: 'power2.out' });
      return undefined;
    }
    const place = () => {
      const pr = pill.getBoundingClientRect();
      const lr = link.getBoundingClientRect();
      gsap.to(ind, {
        x: lr.left - pr.left, y: lr.top - pr.top,
        width: lr.width, height: lr.height,
        autoAlpha: 1, scale: 1, duration: 0.45, ease: 'power3.out', overwrite: 'auto',
      });
    };
    place();
    const t = setTimeout(place, 60);
    window.addEventListener('resize', place);
    return () => { clearTimeout(t); window.removeEventListener('resize', place); };
  }, [active, ready]);

  const go = (target) => (e) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollToTarget(target);
  };

  return (
    <>
      <div className="progress-track" aria-hidden="true"><div className="progress-bar" ref={bar} /></div>
      <nav className="chapter-dots" aria-label="Story chapters">
        {DOTS.map((d) => (
          <a key={d.id} href={`#${d.id}`} aria-label={d.label} aria-current={DOT_FOR[active] === d.id ? 'true' : undefined}
            className={DOT_FOR[active] === d.id ? 'on' : ''} onClick={go(`#${d.id}`)} />
        ))}
      </nav>
      <div className={`nav-float${scrolled ? ' is-scrolled' : ''}${hidden ? ' is-hidden' : ''}`} ref={nav}>
        <div className="nav-shell">
          <a className="logo" href="#top" onClick={go('#top')} aria-label="frameboltz — back to top">
            <span className="logo-mark" aria-hidden="true">↯</span>frameboltz
          </a>
          <nav className="nav-pill" aria-label="Primary" ref={pillRef}>
            <span className="pill-ind" ref={indRef} aria-hidden="true" />
            {PILL.map((p) => {
              const isOn = PILL_FOR[active] === p.id;
              return (
                <a key={p.id} href={p.target} data-id={p.id} onClick={go(p.target)}
                  className={isOn ? 'active' : undefined}
                  aria-current={isOn ? 'true' : undefined}>{p.label}</a>
              );
            })}
            <button type="button" className="menu-btn" aria-expanded={menuOpen} aria-controls="mobile-menu"
              onClick={() => setMenuOpen((o) => !o)}>MENU</button>
          </nav>
          <a className="nav-cta" href="mailto:framebolt50@gmail.com">framebolt50@gmail.com</a>
        </div>
        {menuOpen && (
          <div className="mobile-menu" id="mobile-menu">
            {MENU.map((m, i) => {
              const secId = m.target.replace('#', '');
              const isOn = active === secId;
              return (
                <a key={m.target} href={m.target} onClick={go(m.target)}
                  className={isOn ? 'is-on' : undefined} aria-current={isOn ? 'true' : undefined}
                  style={{ animationDelay: `${i * 40}ms` }}>
                  <b>{m.label}</b><span>{m.hint}</span>
                </a>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
