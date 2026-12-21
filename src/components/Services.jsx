import { useLayoutEffect, useRef } from 'react';
import { gsap, prefersReduced, scrollToTarget } from '../lib/gsapSetup.js';

export default function Services({ ready }) {
  const root = useRef(null);

  useLayoutEffect(() => {
    if (!ready || prefersReduced()) return;
    const ctx = gsap.context(() => {
      // giant header scrub
      gsap.fromTo('.svc-giant', { xPercent: -6 }, {
        xPercent: 3, ease: 'none',
        scrollTrigger: { trigger: '.svc-head', start: 'top bottom', end: 'bottom top', scrub: true },
      });
      // stacked bands: previous card settles back with depth (no transparency — avoids ghost smear)
      gsap.utils.toArray('.stack .band').forEach((band, i, arr) => {
        if (i === arr.length - 1) return;
        gsap.fromTo(band, { filter: 'brightness(1)' }, {
          scale: 0.95, filter: 'brightness(.55)', transformOrigin: 'center top', ease: 'none',
          scrollTrigger: { trigger: arr[i + 1], start: 'top bottom', end: 'top top', scrub: true },
        });
      });
      gsap.utils.toArray('.band-num').forEach((el) => {
        gsap.fromTo(el, { y: 90 }, {
          y: -90, ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
      gsap.utils.toArray('.band-grid').forEach((g) => {
        gsap.fromTo(g, { y: 80, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: g, start: 'top 82%', once: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, [ready]);

  return (
    <section id="services" ref={root}>
      <div className="svc-head">
        <div className="svc-head-top">
          <span className="svc-logo">frameboltz</span>
          <span className="svc-kicker">04 — WHAT WE<br />OFFER</span>
        </div>
        <div className="svc-giant scrub-x" aria-hidden="true">SERVICES</div>
      </div>
      <div className="stack">
        <article className="band band-lime">
          <div className="band-num" aria-hidden="true">1</div>
          <div className="band-grid">
            <h3>WEBSITES &amp;<br />PLATFORMS</h3>
            <div className="band-copy">
              <ul className="band-pills"><li>UI/UX</li><li>GAME WEBSITES</li><li>STUDIO WEBSITES</li><li>PLATFORMS</li><li>MAINTENANCE</li></ul>
              <p className="lede">We build distinct websites and web platforms for the video games industry. Our work stands out.</p>
              <p className="small">Award-winning sites and platforms used by millions of players. A decade as a specialist games web agency.</p>
              <button type="button" className="band-cta band-cta-dark" onClick={() => scrollToTarget('#contact')}>Start a web project →</button>
            </div>
          </div>
        </article>
        <article className="band band-dark">
          <div className="band-num" aria-hidden="true">2</div>
          <div className="band-grid">
            <h3>BRANDING &amp;<br />CREATIVE</h3>
            <div className="band-copy">
              <ul className="band-pills"><li>STRATEGY</li><li>IDENTITY</li><li>LOGO DESIGN</li><li>GUIDELINES</li></ul>
              <p className="lede">Choose your character: Bold. Unforgettable. A winner.</p>
              <p className="small">Studio identities to game IPs — brands that stand out in the games industry.</p>
              <button type="button" className="band-cta band-cta-lime" onClick={() => scrollToTarget('#contact')}>Start a brand project →</button>
            </div>
          </div>
        </article>
        <article className="band band-lime band-last">
          <div className="band-num" aria-hidden="true">3</div>
          <div className="band-grid">
            <h3>MARKETING &amp;<br />CAMPAIGNS</h3>
            <div className="band-copy">
              <ul className="band-pills"><li>STRATEGY</li><li>POSITIONING</li><li>CAMPAIGNS</li><li>PERFORMANCE</li><li>CONTENT CREATION</li></ul>
              <p className="lede">Tailored campaign activations designed to make a real impact.</p>
              <p className="small">Indie to AAA — marketing strategy and execution with maximum impact.</p>
              <button type="button" className="band-cta band-cta-dark" onClick={() => scrollToTarget('#contact')}>Plan a campaign →</button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
