import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, isFinePointer, prefersReduced, scrollToTarget } from '../lib/gsapSetup.js';
import SkImg from './SkImg.jsx';

const ROWS = [
  { id: 'neon-vanguard', cat: 'brand', title: <>Neon Vanguard <em>Rebrand</em></>, plain: 'Neon Vanguard', flag: 'HOT', result: '+212% wishlists', meta: <>BRAND IDENTITY<br />2025</>, img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop' },
  { id: 'starfall-site', cat: 'web', title: <>Starfall <em>Launch Site</em></>, plain: 'Starfall', flag: null, result: '98 Lighthouse', meta: <>WEBSITE<br />2025</>, img: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=600&auto=format&fit=crop' },
  { id: 'voidrunner-r', cat: 'trailer', title: <>Voidrunner <em>Reveal</em></>, plain: 'Voidrunner', flag: 'NEW', result: '1.4M trailer views', meta: <>TRAILER<br />2026</>, img: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=600&auto=format&fit=crop' },
  { id: 'ashborne-df', cat: 'brand', title: <>Ashborne <em>Key Art</em></>, plain: 'Ashborne', flag: null, result: 'Steam featured', meta: <>KEY ART<br />2024</>, img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=600&auto=format&fit=crop' },
  { id: 'season-seven', cat: 'web', title: <>Season 07 <em>Live-Ops</em></>, plain: 'Season 07', flag: null, result: '+64% returning players', meta: <>LIVE-OPS<br />2026</>, img: 'https://images.unsplash.com/photo-1560253023-3ec5d502959f?q=80&w=600&auto=format&fit=crop' },
  { id: 'pixel-raiders', cat: 'trailer', title: <>Pixel Raiders <em>Campaign</em></>, plain: 'Pixel Raiders', flag: null, result: '×2 wishlist conversion', meta: <>MARKETING<br />2024</>, img: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=600&auto=format&fit=crop' },
];

const FILTERS = [
  { id: 'all', label: 'ALL' },
  { id: 'brand', label: 'BRAND' },
  { id: 'web', label: 'WEB' },
  { id: 'trailer', label: 'TRAILER' },
];

export default function Work({ ready }) {
  const root = useRef(null);
  const prev = useRef(null);
  const [filter, setFilter] = useState('all');
  const visible = ROWS.filter((r) => filter === 'all' || r.cat === filter);

  // header scrub — created once
  useLayoutEffect(() => {
    if (!ready || prefersReduced()) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo('.work-giant', { xPercent: -4 }, {
        xPercent: 4, ease: 'none',
        scrollTrigger: { trigger: '#work', start: 'top bottom', end: 'top 20%', scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, [ready]);

  // rows + cursor preview — rebinds whenever the filter changes the DOM
  useLayoutEffect(() => {
    if (!ready || prefersReduced()) return undefined;
    let removePointer = null;
    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray('.wk-row');
      rows.forEach((row, i) => {
        // rows already in view (e.g. right after a filter change) animate
        // immediately — a ScrollTrigger measured mid-layout can strand them
        // at opacity 0. Below-fold rows keep the scroll entrance.
        const base = { y: 48, autoAlpha: 0 };
        const end = { y: 0, autoAlpha: 1, duration: 0.65, ease: 'power3.out', delay: i * 0.06, clearProps: 'transform' };
        if (row.getBoundingClientRect().top < window.innerHeight * 0.94) {
          gsap.fromTo(row, base, end);
        } else {
          gsap.fromTo(row, base, {
            ...end,
            scrollTrigger: { trigger: row, start: 'top 94%', once: true },
          });
        }
        const title = row.querySelector('.wk-title');
        if (title) gsap.fromTo(title, { x: -24 }, {
          x: 24, ease: 'none',
          scrollTrigger: { trigger: row, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });

      if (isFinePointer() && prev.current) {
        const img = prev.current.querySelector('img');
        rows.forEach((r) => { const p = new Image(); p.src = r.dataset.img; });
        gsap.set(prev.current, { x: window.innerWidth / 2, y: window.innerHeight / 2, scale: 0.85, autoAlpha: 0, rotation: -4 });
        const xTo = gsap.quickTo(prev.current, 'x', { duration: 0.5, ease: 'power3' });
        const yTo = gsap.quickTo(prev.current, 'y', { duration: 0.5, ease: 'power3' });
        const move = (e) => { xTo(e.clientX + 28); yTo(e.clientY - 190); };
        window.addEventListener('mousemove', move, { passive: true });
        const bound = rows.map((r) => {
          const enter = () => {
            if (img && img.dataset.cur !== r.dataset.img) { img.dataset.cur = r.dataset.img; img.src = r.dataset.img; }
            gsap.to(prev.current, { autoAlpha: 1, scale: 1, duration: 0.35, overwrite: 'auto' });
          };
          const leave = () => gsap.to(prev.current, { autoAlpha: 0, scale: 0.85, duration: 0.3, overwrite: 'auto' });
          r.addEventListener('mouseenter', enter);
          r.addEventListener('mouseleave', leave);
          return [r, enter, leave];
        });
        removePointer = () => {
          window.removeEventListener('mousemove', move);
          bound.forEach(([r, a, b]) => { r.removeEventListener('mouseenter', a); r.removeEventListener('mouseleave', b); });
        };
      }
    }, root);
    const t = setTimeout(() => ScrollTrigger.refresh(), 60);
    return () => { clearTimeout(t); removePointer?.(); ctx.revert(); };
  }, [ready, filter]);

  const openRow = (r) => (e) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('fb:prefill', {
      detail: {
        subject: `Project like ${r.plain}`,
        message: `Hi frameboltz — saw ${r.plain} (${r.result}). We want something like that for our game. `,
      },
    }));
    scrollToTarget('#contact');
  };

  return (
    <section id="work" ref={root}>
      <div className="wrap">
        <div className="reveal" data-reveal="reveal-left"><div className="eyebrow">02 — SELECTED WORK</div></div>
        <div className="grid-head">
          <div className="reveal">
            <h2 className="pixel work-giant scrub-x">WORK THAT <em>SHIPS GAMES</em></h2>
            <p className="sub">Key art, trailers, websites and live-ops. Hover a row — the shot chases your cursor. Click one to start yours.</p>
          </div>
          <div className="filters" role="group" aria-label="Filter work">
            {FILTERS.map((f) => (
              <button key={f.id} type="button" className={`chip ${filter === f.id ? 'on' : ''}`}
                aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>{f.label}</button>
            ))}
          </div>
        </div>
        <p className="wk-count" aria-live="polite">Showing {visible.length} of {ROWS.length} projects</p>
        <div className="wk-list">
          {visible.map((r, i) => (
            <a key={r.id} className="wk-row" data-cat={r.cat} data-img={r.img} href="#contact"
              onClick={openRow(r)} aria-label={`${r.plain} — start a similar project`}>
              <span className="wk-idx">/0{i + 1}</span>
              <span className="wk-thumb" aria-hidden="true"><SkImg src={r.img} fbSeed={r.id} alt="" loading="lazy" /></span>
              <span className="wk-title">{r.title} {r.flag && <span className="wk-flag">{r.flag}</span>}</span>
              <span className="wk-meta">{r.meta}<span className="wk-result">{r.result}</span></span>
              <span className="wk-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M7 17L17 7M7 7h10v10" /></svg></span>
            </a>
          ))}
        </div>
        <div className="wk-preview" ref={prev} aria-hidden="true"><SkImg src={ROWS[0].img} fbSeed={ROWS[0].id} alt="" /></div>
      </div>
    </section>
  );
}
