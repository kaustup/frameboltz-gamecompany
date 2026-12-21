import { useLayoutEffect, useRef } from 'react';
import { gsap, isFinePointer, prefersReduced, scrollToTarget } from '../lib/gsapSetup.js';
import SkImg from './SkImg.jsx';

const CLIENTS = [
  { name: 'Team17', text: 'TEAM17', genre: 'INDIE PUBLISHER', img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=400&auto=format&fit=crop' },
  { name: 'TTK Games', text: 'TTK GAMES', genre: 'AAA STUDIO', img: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=400&auto=format&fit=crop' },
  { name: 'Crema', text: 'CREMA', genre: 'CREATURE RPG', img: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=400&auto=format&fit=crop' },
  { name: 'Turn 10', text: 'TURN 10', genre: 'RACING', img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=400&auto=format&fit=crop' },
  { name: 'Invoke Studios', text: 'INVOKE', genre: 'STORY RPG', img: 'https://images.unsplash.com/photo-1560253023-3ec5d502959f?q=80&w=400&auto=format&fit=crop' },
];

function FlowRow({ c, i }) {
  const onEnter = (e) => {
    const item = e.currentTarget;
    if (isFinePointer() && !prefersReduced()) {
      const r = item.getBoundingClientRect();
      const dx = e.clientX - r.left - r.width / 2;
      const fromTop = dx * dx + Math.pow(e.clientY - r.top, 2) < dx * dx + Math.pow(e.clientY - r.top - r.height, 2);
      item.classList.toggle('peek-top', fromTop);
      item.classList.toggle('peek-bottom', !fromTop);
      void item.offsetWidth;
      gsap.to(item.querySelector('.flow-shot'), { scale: 1.18, rotation: 0, duration: 0.45, ease: 'back.out(2.2)', overwrite: 'auto' });
      gsap.to(item.querySelector('.flow-link h3'), { x: 14, duration: 0.4, ease: 'power3.out', overwrite: 'auto' });
    }
    item.classList.add('live');
  };
  const onLeave = (e) => {
    const item = e.currentTarget;
    if (isFinePointer() && !prefersReduced()) {
      const r = item.getBoundingClientRect();
      const dx = e.clientX - r.left - r.width / 2;
      const toTop = dx * dx + Math.pow(e.clientY - r.top, 2) < dx * dx + Math.pow(e.clientY - r.top - r.height, 2);
      gsap.to(item.querySelector('.flow-shot'), { scale: 1, rotation: i % 2 ? 3 : -3, duration: 0.6, ease: 'elastic.out(1,0.5)', overwrite: 'auto' });
      gsap.to(item.querySelector('.flow-link h3'), { x: 0, duration: 0.5, ease: 'power3.out', overwrite: 'auto' });
      item.classList.remove('live');
      item.classList.toggle('peek-top', toTop);
      item.classList.toggle('peek-bottom', !toTop);
    } else {
      item.classList.remove('live');
    }
  };
  const parts = Array.from({ length: 6 }, (_, k) => (
    <div className="flow-part" key={k}><span>{c.text}</span><img src={c.img} alt="" loading="lazy" /></div>
  ));
  return (
    <div className="flow-item" onMouseEnter={onEnter} onMouseLeave={onLeave}>
      <a className="flow-link" href="#contact" onClick={(e) => { e.preventDefault(); scrollToTarget('#contact'); }}
        aria-label={`${c.name} — start a project with us`}>
        <small>0{i + 1}</small>
        <span className="flow-shot"><SkImg fbSeed={c.name} src={c.img} alt={`${c.name} work`} loading="lazy" /></span>
        <h3>{c.name}<em className="flow-tag">{c.genre}</em></h3>
        <img className="flow-thumb" src={c.img} alt="" loading="lazy" />
      </a>
      <div className="flow-marquee" aria-hidden="true"><div className="flow-track">{parts}{parts}</div></div>
    </div>
  );
}

export default function Voices({ ready }) {
  const root = useRef(null);

  useLayoutEffect(() => {
    if (!ready || prefersReduced()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.quotes blockquote').forEach((q) => {
        gsap.fromTo(q, { y: 90, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: q, start: 'top 88%', once: true },
          onComplete: () => gsap.set(q, { clearProps: 'transform,opacity,visibility' }),
        });
      });
      gsap.utils.toArray('.flow-item').forEach((item, i) => {
        gsap.fromTo(item, { x: -40, autoAlpha: 0, rotation: i % 2 ? 1.5 : -1.5 }, {
          x: 0, autoAlpha: 1, rotation: 0, duration: 0.7, ease: 'power3.out',
          scrollTrigger: { trigger: item, start: 'top 92%', once: true },
          onComplete: () => gsap.set(item, { clearProps: 'transform,opacity,visibility' }),
        });
        const shot = item.querySelector('.flow-shot');
        if (shot) gsap.fromTo(shot, { scale: 0, rotation: -14 }, {
          scale: 1, rotation: i % 2 ? 3 : -3, duration: 0.8, ease: 'back.out(1.7)',
          scrollTrigger: { trigger: item, start: 'top 92%', once: true },
        });
      });
      gsap.fromTo('.roster-ghost', { xPercent: 5 }, {
        xPercent: -10, ease: 'none',
        scrollTrigger: { trigger: '#index', start: 'top bottom', end: 'bottom top', scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, [ready]);

  return (
    <>
      <section id="voices" ref={root}>
        <div className="wrap">
          <div className="reveal" data-reveal="reveal-blur"><div className="eyebrow">07 — SOCIAL PROOF</div>
            <h2 className="pixel">STUDIOS <em>TALK</em></h2></div>
          <div className="quotes">
            <blockquote className="voice-card v1">
              <span className="tape t1" aria-hidden="true" /><span className="tape t2" aria-hidden="true" />
              <div className="stars" role="img" aria-label="Rated 5 out of 5 stars">★★★★★</div>
              <p>&ldquo;frameboltz gave us an identity as sharp as our gunplay. Wishlist conversion doubled in a month.&rdquo;</p>
              <footer><SkImg wrapClassName="avatar-wrap" className="avatar" fbSeed="mara-chen" src="https://images.unsplash.com/photo-1494790108377-be9c9ba547ee?q=80&w=100&auto=format&fit=crop" alt="Portrait of Mara Chen" width="40" height="40" /><span>MARA CHEN<i>CREATIVE DIRECTOR, VOIDRUNNER</i></span></footer>
              <span className="burst burst-voice" aria-hidden="true">WOW!</span>
            </blockquote>
            <blockquote className="voice-card v2">
              <span className="tape t1" aria-hidden="true" />
              <div className="stars" role="img" aria-label="Rated 5 out of 5 stars">★★★★★</div>
              <p>&ldquo;Fastest agency site build we&apos;ve had. 98 Lighthouse, zero crunch, patch-day held perfectly.&rdquo;</p>
              <footer><SkImg wrapClassName="avatar-wrap" className="avatar" fbSeed="jonas-weber" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop" alt="Portrait of Jonas Weber" width="40" height="40" /><span>JONAS WEBER<i>PRODUCER, STARFALL</i></span></footer>
            </blockquote>
          </div>
          <div className="love-wall" aria-hidden="true">
            <div className="stick-row">
              <span className="solid">WISHLISTS ×2</span><span className="pale">★</span><span>98 LIGHTHOUSE</span><span className="pale">★</span><span className="solid">ZERO CRUNCH</span><span className="pale">★</span><span>PATCH-DAY HELD</span><span className="pale">★</span><span className="solid">SHIPPED LOUD</span><span className="pale">★</span>
              <span className="solid">WISHLISTS ×2</span><span className="pale">★</span><span>98 LIGHTHOUSE</span><span className="pale">★</span><span className="solid">ZERO CRUNCH</span><span className="pale">★</span><span>PATCH-DAY HELD</span><span className="pale">★</span><span className="solid">SHIPPED LOUD</span><span className="pale">★</span>
            </div>
          </div>
        </div>
      </section>
      <section id="index">
        <div className="roster-ghost" aria-hidden="true">ROSTER ★ ROSTER</div>
        <div className="wrap">
          <div className="reveal"><div className="eyebrow">CLIENT INDEX</div>
            <h2 className="pixel">HOVER THE <em>ROSTER</em></h2>
            <p className="sub">Indie breakouts to AAA platforms. Hover a row — shots pop, the work rolls past.</p></div>
          <div className="flow-menu" id="flowMenu">
            {CLIENTS.map((c, i) => <FlowRow key={c.name} c={c} i={i} />)}
          </div>
        </div>
      </section>
    </>
  );
}
