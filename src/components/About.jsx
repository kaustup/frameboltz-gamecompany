import { useLayoutEffect, useRef } from 'react';
import { gsap, isFinePointer, prefersReduced } from '../lib/gsapSetup.js';
import SkImg from './SkImg.jsx';

const STATS = [
  ['12', 'INTL. DESIGN AWARDS', false],
  ['80+', 'GAMES SHIPPED', true],
  ['40M', 'PLAYERS REACHED', false],
  ['9', 'YEARS IN THE GAME', false],
];

const RULES = [
  ['01', 'PLAY THE BUILD', 'We finish your game before we open Figma.'],
  ['02', 'RESPECT THE LOBBY', 'Communities can smell fake. We credit, we listen, we show up.'],
  ['03', 'SHIP LOUD', 'Thumbnails, trailers, launch sites — built to survive patch day.'],
];

export default function About({ ready }) {
  const root = useRef(null);

  useLayoutEffect(() => {
    if (!ready || prefersReduced()) return undefined;
    let removeTilt = null;
    const ctx = gsap.context(() => {
      gsap.fromTo('.messy-h', { xPercent: 2 }, {
        xPercent: -3, ease: 'none',
        scrollTrigger: { trigger: '#about', start: 'top bottom', end: 'top 20%', scrub: true },
      });
      gsap.fromTo('.polaroid', { y: 80, autoAlpha: 0, rotation: -8 }, {
        y: 0, autoAlpha: 1, rotation: -2.5, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.polaroid', start: 'top 85%', once: true },
      });
      gsap.to('.polaroid', {
        rotation: -1, ease: 'none',
        scrollTrigger: { trigger: '#about', start: 'top bottom', end: 'bottom top', scrub: true },
      });
      gsap.fromTo('.mess-rule', { x: -50, autoAlpha: 0 }, {
        x: 0, autoAlpha: 1, duration: 0.7, ease: 'power3.out', stagger: 0.12,
        scrollTrigger: { trigger: '.mess-rules', start: 'top 85%', once: true },
        onComplete: () => gsap.set('.mess-rule', { clearProps: 'transform,opacity,visibility' }),
      });
      gsap.utils.toArray('.mess-stat').forEach((s, i) => {
        gsap.fromTo(s, { y: 70, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.7, ease: 'back.out(1.4)', delay: (i % 4) * 0.07,
          scrollTrigger: { trigger: '.mess-stats', start: 'top 88%', once: true },
          onComplete: () => gsap.set(s, { clearProps: 'transform,opacity,visibility' }),
        });
      });
      gsap.utils.toArray('.mess-stat b').forEach((b) => {
        const raw = b.textContent;
        const target = parseInt(raw, 10);
        if (!Number.isFinite(target)) return;
        const suffix = raw.replace(/[0-9]/g, '');
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target, duration: 1.4, ease: 'power2.out',
          scrollTrigger: { trigger: b, start: 'top 90%', once: true },
          onUpdate: () => { b.textContent = Math.floor(obj.v) + suffix; },
          onComplete: () => { b.textContent = raw; },
        });
      });
      gsap.fromTo('.mess-chip', { scale: 0, rotation: -20 }, {
        scale: 1, duration: 0.7, ease: 'back.out(1.8)', stagger: 0.1,
        scrollTrigger: { trigger: '.mess-chips', start: 'top 90%', once: true },
        onComplete: () => gsap.set('.mess-chip', { clearProps: 'transform' }),
      });
      gsap.fromTo('.about-img-live .sk-img, .about-img-live img:not(.sk-img)', { yPercent: -10, scale: 1.2 }, {
        yPercent: 6, scale: 1.2, ease: 'none',
        scrollTrigger: { trigger: '.polaroid', start: 'top bottom', end: 'bottom top', scrub: true },
      });
      if (isFinePointer()) {
        const fig = document.querySelector('.polaroid');
        const move = (e) => {
          const r = fig.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          gsap.to(fig, { rotationY: px * 10, rotationX: py * -8, transformPerspective: 900, duration: 0.5, overwrite: 'auto' });
        };
        const leave = () => gsap.to(fig, { rotationY: 0, rotationX: 0, duration: 0.9, ease: 'elastic.out(1,0.5)', overwrite: 'auto' });
        fig?.addEventListener('mousemove', move);
        fig?.addEventListener('mouseleave', leave);
        removeTilt = () => { fig?.removeEventListener('mousemove', move); fig?.removeEventListener('mouseleave', leave); };
      }
    }, root);
    return () => { removeTilt?.(); ctx.revert(); };
  }, [ready]);

  return (
    <section id="about" ref={root}>
      <div className="wrap">
        <div className="reveal" data-reveal="reveal-right"><div className="eyebrow">05 — WHY US</div></div>
        <h2 className="pixel messy-h">PLAYERS <em>FIRST.</em> <span className="outline">ALWAYS.</span></h2>
        <div className="mess-grid">
          <figure className="polaroid">
            <span className="tape t1" aria-hidden="true" />
            <span className="tape t2" aria-hidden="true" />
            <div className="about-img-live"><SkImg fbSeed="about-team" src="https://images.unsplash.com/photo-1511882150382-421056c89033?q=80&w=1200&auto=format&fit=crop" alt="Studio team playing games together" loading="lazy" /></div>
            <figcaption>friday playtest — no mercy</figcaption>
            <span className="burst burst-mess" aria-hidden="true">GG!</span>
          </figure>
          <div className="mess-copy">
            <p className="big-quote">We&apos;re a 24-person crew of ex-devs, artists and speedrunners. We don&apos;t do generic SaaS polish — we do <strong>loud, precise, playable brands</strong> that respect the community.</p>
            <ul className="mess-rules">
              {RULES.map(([n, h, p]) => (
                <li className="mess-rule" key={n}><i>{n}</i><div><b>{h}</b><span>{p}</span></div></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mess-stats">
          {STATS.map(([n, l, lime]) => (
            <div className={`mess-stat${lime ? ' lime' : ''}`} key={l}><b>{n}</b><span>{l}</span></div>
          ))}
        </div>
        <div className="mess-chips" aria-hidden="true">
          <span className="mess-chip">24 HUMANS</span>
          <span className="mess-chip">0 CRUNCH</span>
          <span className="mess-chip">EST. 2017</span>
          <span className="mess-chip">SHIPPED LOUD ★</span>
        </div>
      </div>
    </section>
  );
}
