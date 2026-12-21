import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap, isFinePointer, prefersReduced, scrollToTarget } from '../lib/gsapSetup.js';
import SkImg from './SkImg.jsx';

const REEL = [
  { src: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200&auto=format&fit=crop', seed: 'reel-arena', t: 'NEON VANGUARD', s: 'Arena shooter — rebrand + launch site' },
  { src: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=1200&auto=format&fit=crop', seed: 'reel-space', t: 'STARFALL', s: 'Space opera — reveal trailer' },
  { src: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop', seed: 'reel-rogue', t: 'VOIDRUNNER', s: 'Roguelike — key art system' },
  { src: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200&auto=format&fit=crop', seed: 'reel-fantasy', t: 'ASHBORNE', s: 'Dark fantasy — identity' },
  { src: 'https://images.unsplash.com/photo-1560253023-3ec5d502959f?q=80&w=1200&auto=format&fit=crop', seed: 'reel-liveops', t: 'SEASON 07', s: 'Live-ops — campaign' },
];

function Showreel({ open, onClose }) {
  const [idx, setIdx] = useState(0);
  const closeRef = useRef(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (!open) return;
    setIdx(0);
    closeRef.current?.focus();
    window.__lenis?.stop();
    document.body.style.overflow = 'hidden';
    wasOpen.current = true;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      window.__lenis?.start();
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open || prefersReduced()) return undefined;
    const t = setInterval(() => setIdx((i) => (i + 1) % REEL.length), 2600);
    return () => clearInterval(t);
  }, [open]);

  if (!open) return null;
  const cur = REEL[idx];
  return (
    <div className="reel open" role="dialog" aria-modal="true" aria-label="Showreel">
      <button type="button" className="reel-scrim" aria-label="Close showreel" onClick={onClose} />
      <div className="reel-box">
        <SkImg key={idx} wrapClassName="skel-wrap reel-skel" fbSeed={cur.seed}
          src={cur.src} alt={`${cur.t} — ${cur.s}`} width="1200" height="675" />
        <div className="reel-dots" role="tablist" aria-label="Showreel slides">
          {REEL.map((r, i) => (
            <button key={r.t} type="button" role="tab" aria-selected={i === idx} aria-label={r.t}
              className={i === idx ? 'on' : ''} onClick={() => setIdx(i)} />
          ))}
        </div>
        <div className="reel-cap">
          <div><b>{cur.t}</b><span>{cur.s}</span></div>
          <button type="button" className="reel-x" ref={closeRef} onClick={onClose} aria-label="Close showreel">✕</button>
        </div>
      </div>
    </div>
  );
}

export default function Hero({ ready }) {
  const root = useRef(null);
  const playRef = useRef(null);
  const [reelOpen, setReelOpen] = useState(false);

  useLayoutEffect(() => {
    if (!ready || prefersReduced()) return undefined;
    let removeMouse = null;
    const ctx = gsap.context(() => {
      // entrance
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.from('.rx-l1', { yPercent: 112, duration: 1 }, 0)
        .from('.rx-l2', { yPercent: 112, duration: 1 }, 0.12)
        .from('.rx-figure', { y: 60, autoAlpha: 0, scale: 1.06, duration: 1.4, ease: 'power3.out' }, 0.1)
        .from('.rx-eyebrow,.rx-bar,.rx-copy .split-flap,.rx-ctas', { y: 18, autoAlpha: 0, duration: 0.7, stagger: 0.1 }, 0.3)
        .from('.rx-rail .rx-item', { y: 34, autoAlpha: 0, duration: 0.8, stagger: 0.12 }, 0.45)
        .from('.rx-foot', { y: 20, autoAlpha: 0, duration: 0.8 }, 0.7)
        .from('.burst-go', { scale: 0, rotation: -30, autoAlpha: 0, duration: 0.9, ease: 'elastic.out(1,0.55)' }, 0.8)
        // masks only clip during the rise; afterwards the title may overlap
        // the figure (the intended messy overlap) instead of clipping at
        // the column edge on narrower viewports
        .set('.rx-mask', { overflow: 'visible' });

      // scroll scrub parallax — xPercent only to avoid fighting entrance yPercent
      gsap.to('.rx-figure', {
        yPercent: 12, ease: 'none',
        scrollTrigger: { trigger: '#top', start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.rx-l1', {
        xPercent: -8, ease: 'none',
        scrollTrigger: { trigger: '#top', start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.rx-l2', {
        xPercent: 10, ease: 'none',
        scrollTrigger: { trigger: '#top', start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.rx-beam', {
        opacity: 0.2, ease: 'none',
        scrollTrigger: { trigger: '#top', start: 'top top', end: '70% top', scrub: true },
      });
      gsap.to('.speedlines', {
        rotation: 12, scale: 1.15, ease: 'none',
        scrollTrigger: { trigger: '#top', start: 'top top', end: 'bottom top', scrub: true },
      });
      // hero content fades as you leave
      gsap.to('.rx-copy', {
        y: -70, autoAlpha: 0.25, ease: 'none',
        scrollTrigger: { trigger: '#top', start: 'top top', end: '70% top', scrub: true },
      });

      // mouse depth
      if (isFinePointer()) {
        const fig = '.rx-figure';
        const xTo = gsap.quickTo(fig, 'x', { duration: 0.7, ease: 'power3' });
        const yTo = gsap.quickTo(fig, 'y', { duration: 0.7, ease: 'power3' });
        const move = (e) => {
          if (window.scrollY > window.innerHeight * 1.2) return;
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          xTo(nx * 22); yTo(ny * 16);
          gsap.to('.rx-l1', { x: nx * -16, duration: 0.8, overwrite: 'auto' });
          gsap.to('.rx-l2', { x: nx * -26, duration: 0.8, overwrite: 'auto' });
          gsap.to('.rx-beam', { x: nx * 30, duration: 0.8, overwrite: 'auto' });
        };
        window.addEventListener('mousemove', move, { passive: true });
        removeMouse = () => window.removeEventListener('mousemove', move);
      }
    }, root);
    return () => { removeMouse?.(); ctx.revert(); };
  }, [ready]);

  const closeReel = () => {
    setReelOpen(false);
    playRef.current?.focus();
  };

  return (
    <div className="stage rx" id="top" ref={root}>
      <div className="pix-bg" aria-hidden="true">
        <svg viewBox="0 0 1440 900" preserveAspectRatio="none">
          <g fill="#2e0a63" opacity="0.5">
            <rect x="460" y="60" width="280" height="80" />
            <rect x="480" y="140" width="240" height="40" />
            <rect x="0" y="340" width="700" height="60" />
            <rect x="150" y="400" width="700" height="50" />
            <rect x="300" y="450" width="600" height="40" />
            <rect x="380" y="490" width="500" height="50" />
            <rect x="460" y="540" width="400" height="60" />
            <rect x="500" y="600" width="320" height="50" />
          </g>
        </svg>
      </div>
      <div className="rx-beam" aria-hidden="true" />
      <div className="speedlines" aria-hidden="true" />
      <figure className="rx-figure">
        <SkImg wrapClassName="skel-wrap hero-skel" fbSeed="hero-character"
          src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=800&auto=format&fit=crop"
          alt="Stylised game hero character portrait in teal neon" loading="eager" fetchPriority="high"
          width="800" height="1000" />
      </figure>
      <div className="rx-copy">
        <p className="rx-eyebrow">Award-winning creative agency for video games.</p>
        <h1 className="rx-title" aria-label="Distinct Always">
          <span className="rx-mask"><span className="rx-l1">DISTINCT</span></span>
          <span className="rx-mask"><span className="rx-l2">ALWAYS</span></span>
        </h1>
        <div className="rx-bar" aria-hidden="true"><i /></div>
        <button type="button" className="split-flap split-flap-btn" onClick={() => scrollToTarget('#contact')}
          aria-label="Status: now booking Q4 — start a project">
          <span className="split-flap-label">STATUS // </span><span className="split-flap-live">NOW BOOKING Q4</span>
        </button>
        <div className="rx-ctas">
          <button type="button" className="btn btn-primary" onClick={() => scrollToTarget('#contact')}>START A PROJECT</button>
          <button type="button" className="btn btn-ghost" onClick={() => scrollToTarget('#work')}>SEE THE WORK</button>
        </div>
      </div>
      <aside className="rx-rail" aria-label="What we do">
        <div className="rx-item"><b>BRAND</b><p>Identities and key art that survive the thumbnail.</p></div>
        <div className="rx-item"><b>MARKETING</b><p>Trailers and campaigns that convert wishlists.</p></div>
        <div className="rx-item"><b>WEB</b><p>Launch sites built to survive patch day.</p></div>
      </aside>
      <div className="burst burst-go" aria-hidden="true">GO!</div>
      <button type="button" className="scroll-cue" onClick={() => scrollToTarget('#origin')}>
        SCROLL <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 4v16m0 0l-6-6m6 6l6-6" /></svg>
      </button>
      <div className="rx-foot">
        <nav className="rx-socials" aria-label="Socials"><a href="https://x.com/" target="_blank" rel="noreferrer">X</a><a href="https://discord.com/" target="_blank" rel="noreferrer">DISCORD</a><a href="https://www.artstation.com/" target="_blank" rel="noreferrer">ARTSTATION</a></nav>
        <button type="button" className="rx-play" ref={playRef} aria-label="Play showreel" onClick={() => setReelOpen(true)}><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg></button>
      </div>
      <Showreel open={reelOpen} onClose={closeReel} />
    </div>
  );
}
