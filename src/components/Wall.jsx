import { useLayoutEffect, useRef } from 'react';
import { gsap, prefersReduced, scrollToTarget } from '../lib/gsapSetup.js';
import SkImg from './SkImg.jsx';

const U = (id) => `https://images.unsplash.com/${id}?q=80&w=400&auto=format&fit=crop`;
const CARDS = [
  [U('photo-1542751371-adc38448a05e'), 'neon-vanguard', 'NEON VANGUARD', 'ARENA SHOOTER'],
  [U('photo-1552820728-8b83bb6b773f'), 'starfall-ops', 'STARFALL', 'SPACE OPERA'],
  [U('photo-1511512578047-dfb367046420'), 'voidrunner-r', 'VOIDRUNNER', 'ROGUELIKE'],
  [U('photo-1550745165-9bc0b252726f'), 'ashborne-df', 'ASHBORNE', 'DARK FANTASY'],
  [U('photo-1560253023-3ec5d502959f'), 'season-seven', 'SEASON 07', 'LIVE OPS'],
  [U('photo-1493711662062-fa541adb3fc8'), 'pixel-raiders', 'PIXEL RAIDERS', 'ARCADE'],
  [U('photo-1592155931584-901ac15763e3'), 'night-market', 'NIGHT MARKET', 'COZY SIM'],
  [U('photo-1605899435973-ca2d1a8861cf'), 'boss-rush', 'BOSS RUSH', 'BOSS BATTLER'],
  [U('photo-1616588589676-62b3bd4ff6d2'), 'save-point', 'SAVE POINT', 'STORY RPG'],
  [U('photo-1622297845775-5ff3fef71d13'), 'continue-run', 'CONTINUE?', 'ENDLESS RUNNER'],
];

export default function Wall({ ready }) {
  const root = useRef(null);

  useLayoutEffect(() => {
    if (!ready || prefersReduced()) return;
    const ctx = gsap.context(() => {
      const track = '.htrack';
      const getX = () => {
        const el = root.current?.querySelector(track);
        return el ? -(el.scrollWidth - window.innerWidth + 40) : 0;
      };
      // desktop: pinned horizontal scroll. mobile: native wrap
      const mm = gsap.matchMedia();
      mm.add('(min-width: 761px)', () => {
        gsap.to(track, {
          x: getX,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hwrap',
            start: 'top top',
            end: '+=180%',
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              gsap.set('.hprogress i', { scaleX: self.progress });
            },
          },
        });
      });
      gsap.utils.toArray('.htrack .wall-card').forEach((card, i) => {
        gsap.fromTo(card, { y: 50, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.7, ease: 'power3.out', clearProps: 'transform',
          scrollTrigger: { trigger: card, start: 'top 95%', once: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, [ready]);

  return (
    <section id="wall" ref={root}>
      <div className="wrap">
        <div className="reveal" data-reveal="reveal-scale"><div className="eyebrow">03 — WALL OF PLAY</div>
          <h2 className="pixel">10 WORLDS <em>WE SHIPPED</em></h2>
          <p className="sub">Scroll — the wall slides sideways. Every spine is a launch we lived through. Click one to start yours.</p></div>
      </div>
      <div className="hwrap">
        <div className="htrack" id="coverWall">
          {CARDS.map(([src, seed, b, s]) => (
            <figure className="wall-card" key={seed} tabIndex={0} role="button"
              aria-label={`${b} — start a project like this`}
              onClick={() => scrollToTarget('#contact')}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); scrollToTarget('#contact'); } }}>
              <SkImg src={src} fbSeed={seed} alt={`${b} key art`} loading="lazy" width="400" height="530" />
              <figcaption><b>{b}</b><span>{s}</span></figcaption>
            </figure>
          ))}
        </div>
        <div className="hprogress" aria-hidden="true"><i /></div>
      </div>
    </section>
  );
}
