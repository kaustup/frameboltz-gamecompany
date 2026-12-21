import { useLayoutEffect, useRef } from 'react';
import { gsap, prefersReduced } from '../lib/gsapSetup.js';

const STEPS = [
  ['LVL 01', 'Deep Dive', 'Play the build, interview devs, audit community. Find the sharp edge.', 'Week 1–2'],
  ['LVL 02', 'Art Direction', 'Moodboards to key art. Pixel tests, type tests, motion tests.', 'Week 3–6'],
  ['LVL 03', 'Build & Hype', 'Site, trailer and campaign ship together. Wishlist push.', 'Week 7–10'],
  ['LVL 04', 'Live & Scale', 'Seasons, events, store updates. We stay for live-ops.', 'Launch + onward'],
];

export default function Process({ ready }) {
  const root = useRef(null);

  useLayoutEffect(() => {
    if (!ready || prefersReduced()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.step', { y: 70, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 0.8, ease: 'power3.out', stagger: 0.12, clearProps: 'transform',
        scrollTrigger: { trigger: '.steps', start: 'top 82%', once: true },
      });
      // scrub progress line across steps
      gsap.fromTo('.steps-line i', { scaleX: 0 }, {
        scaleX: 1, ease: 'none',
        scrollTrigger: { trigger: '.steps', start: 'top 75%', end: 'bottom 45%', scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, [ready]);

  return (
    <section id="process" ref={root}>
      <div className="wrap">
        <div className="reveal" data-reveal="reveal-left"><div className="eyebrow">06 — HOW WE ROLL</div>
          <h2 className="pixel">FROM PITCH <em>TO PATCH DAY</em></h2></div>
        <div className="steps-line" aria-hidden="true" style={{ height: 3, background: 'rgba(217,210,233,.14)', borderRadius: 99, marginTop: 28, overflow: 'hidden' }}>
          <i style={{ display: 'block', height: '100%', background: '#c8ff3e', transformOrigin: '0 50%' }} />
        </div>
        <div className="steps">
          {STEPS.map(([lvl, h, p, when]) => <div className="step" key={lvl}><i>{lvl}</i><h4>{h}</h4><p>{p}</p><span className="step-when">{when}</span></div>)}
        </div>
      </div>
    </section>
  );
}
