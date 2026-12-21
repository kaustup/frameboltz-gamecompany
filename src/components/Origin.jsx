import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, prefersReduced } from '../lib/gsapSetup.js';
import SkImg from './SkImg.jsx';

const STEPS = [
  { k: 'LEVEL 01', h: 'PLAY IT FIRST', p: "We speedrun your build, lurk your Discord, read every review. If players don't feel it, we haven't found it yet.", img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=900&auto=format&fit=crop', t: '01 / PLAY', s: 'We finish your build before we touch a pixel.' },
  { k: 'LEVEL 02', h: 'SHAPE THE WORLD', p: 'Key art, type, motion — one sharp edge that survives a Steam thumbnail and a Times Square billboard.', img: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=900&auto=format&fit=crop', t: '02 / SHAPE', s: 'One sharp edge from thumbnail to billboard.' },
  { k: 'LEVEL 03', h: 'SHIP & SCALE', p: 'Trailer, site, campaign drop together. Then live-ops: seasons, events, wishlist to day-one.', img: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=900&auto=format&fit=crop', t: '03 / SHIP', s: 'Trailer + site + campaign. Then live-ops.' },
];

export default function Origin({ ready }) {
  const root = useRef(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  useLayoutEffect(() => {
    if (!ready || prefersReduced()) return undefined;
    const ctx = gsap.context(() => {
      const steps = gsap.utils.toArray('.s-step');
      const imgs = gsap.utils.toArray('.sticky-frame img');
      // CSS .show class owns opacity — GSAP only does scale to avoid fighting React
      gsap.set(imgs, { scale: 1.08 });
      gsap.set('.sticky-frame', { transformOrigin: '50% 50%' });

      const activate = (i) => {
        if (activeRef.current === i) return;
        activeRef.current = i;
        setActive(i);
        const img = imgs[i];
        if (img) gsap.fromTo(img, { scale: 1.12 }, { scale: 1.08, duration: 1.1, ease: 'power2.out', overwrite: 'auto' });
        const cap = root.current?.querySelector('.frame-caption');
        if (cap) gsap.fromTo(cap, { y: 12, autoAlpha: 0.4 }, { y: 0, autoAlpha: 1, duration: 0.45, ease: 'power2.out', overwrite: 'auto' });
      };
      // single driver: progress across the steps column picks the active frame —
      // immune to overlapping per-step zones and trigger duplication
      ScrollTrigger.create({
        trigger: '.scrolly-steps',
        start: 'top 62%',
        end: 'bottom 45%',
        onUpdate: (self) => {
          const i = Math.max(0, Math.min(2, Math.floor(self.progress * 3)));
          activate(i);
        },
      });

      const mm = gsap.matchMedia();
      // desktop: sticky visual (pure CSS sticky — no pin), steps drive the story
      mm.add('(min-width: 901px)', () => {
        gsap.fromTo('.sticky-frame', { scale: 0.985 }, {
          scale: 1, ease: 'none',
          scrollTrigger: { trigger: '#origin', start: 'top bottom', end: 'bottom top', scrub: true },
        });
        gsap.fromTo('.frame-caption', { y: 16 }, {
          y: -16, ease: 'none',
          scrollTrigger: { trigger: '#origin', start: 'top bottom', end: 'bottom top', scrub: true },
        });
        steps.forEach((s) => {
          gsap.fromTo(s, { y: 50, autoAlpha: 0.3 }, {
            y: 0, autoAlpha: 1, duration: 0.6, ease: 'power3.out',
            scrollTrigger: { trigger: s, start: 'top 85%', once: true },
            onComplete: () => gsap.set(s, { clearProps: 'transform,opacity,visibility' }),
          });
        });
      });
      // mobile: single column, steps reveal (activation shared above)
      mm.add('(max-width: 900px)', () => {
        steps.forEach((s) => {
          gsap.fromTo(s, { y: 40, autoAlpha: 0 }, {
            y: 0, autoAlpha: 1, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: s, start: 'top 85%', once: true },
          });
        });
      });
    }, root);
    return () => ctx.revert();
  }, [ready]);

  return (
    <section id="origin" ref={root} aria-labelledby="origin-title">
      <div className="scrolly-pin">
        <div className="scrolly">
          <div className="scrolly-visual">
            <div className="sticky-frame" id="stickyFrame">
              <div className="frame-progress" aria-hidden="true">
                {[0, 1, 2].map((k) => <i key={k} className={k <= active ? 'fill' : ''} />)}
              </div>
              {STEPS.map((s, i) => (
                <SkImg key={i} fade={false} fbSeed={`origin-${i}`} wrapClassName="sticky-frame-img"
                  src={s.img} alt="" className={i === active ? 'show' : ''} />
              ))}
              <div className="frame-caption"><b>{STEPS[active].t}</b><span>{STEPS[active].s}</span></div>
            </div>
          </div>
          <div className="scrolly-steps">
            <div><div className="eyebrow">01 — STORY · ORIGIN QUEST</div>
              <h2 className="pixel" id="origin-title">THREE LEVELS TO <em>DISTINCT</em></h2>
              <p className="sub">Scroll. The visual stays pinned while the story plays.</p></div>
            {STEPS.map((s, i) => (
              <div key={i} className={`s-step ${i === active ? 'on' : ''}`} data-i={i}>
                <div className="s-step-inner"><kbd>{s.k}</kbd><h3>{s.h}</h3><p>{s.p}</p>
                  <div className="m-inline"><SkImg src={s.img} fbSeed={`origin-m-${i}`} alt="" loading="lazy" /></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
